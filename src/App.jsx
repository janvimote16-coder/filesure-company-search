
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import AIAssistant from "./AIAssistant";

const FAVORITES_KEY = "filesure-favorite-companies";

function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      row.push(value.trim());
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(value.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value.trim());
  if (row.some(Boolean)) rows.push(row);

  if (rows.length < 2) return [];

  const headers = rows[0].map((item) =>
    item.replace(/^\uFEFF/, "").trim()
  );

  return rows.slice(1).map((values) =>
    Object.fromEntries(
      headers.map((header, index) => [header, values[index] || ""])
    )
  );
}

function editDistance(a, b) {
  const dp = Array.from(
    { length: a.length + 1 },
    () => Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return dp[a.length][b.length];
}

function smartMatch(query, company) {
  const normalized = query.toLowerCase().trim();

  const searchableText = [
    company.name,
    company.old_name,
    company.company_number,
    company.state,
    company.status,
    company.incorporated,
    company.paid_up_capital_inr
  ].join(" ").toLowerCase();

  if (searchableText.includes(normalized)) return true;

  const queryWords = normalized.split(/\s+/).filter(Boolean);
  const companyWords = searchableText.split(/[\s,.-]+/).filter(Boolean);

  return queryWords.every((queryWord) => {
    if (companyWords.some((word) => word.includes(queryWord))) {
      return true;
    }

    if (queryWord.length < 5) return false;

    const errors = queryWord.length >= 8 ? 2 : 1;

    return companyWords.some(
      (word) =>
        Math.abs(word.length - queryWord.length) <= errors &&
        editDistance(queryWord, word) <= errors
    );
  });
}

function getCapitalValue(company) {
  return Number(
    String(company.paid_up_capital_inr || "").replace(/[^0-9.]/g, "")
  ) || 0;
}

function normalizeCompanyName(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b(private limited|private ltd|pvt limited|pvt ltd|limited|ltd|llp|opc|one person company)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findDuplicateCompanies(companies) {
  const groups = new Map();

  function addGroup(type, records) {
    if (records.length < 2) return;

    const ids = records
      .map((company) => company.company_number || company.name)
      .sort();

    const groupKey = `${type}:${ids.join("|")}`;

    if (!groups.has(groupKey)) {
      groups.set(groupKey, { type, companies: records });
    }
  }

  const cinMap = new Map();

  companies.forEach((company) => {
    const cin = String(company.company_number || "").trim().toUpperCase();
    if (!cin) return;

    if (!cinMap.has(cin)) cinMap.set(cin, []);
    cinMap.get(cin).push(company);
  });

  cinMap.forEach((records) => {
    addGroup("Same CIN number", records);
  });

  const nameMap = new Map();

  companies.forEach((company) => {
    const normalized = normalizeCompanyName(company.name);
    if (!normalized) return;

    if (!nameMap.has(normalized)) nameMap.set(normalized, []);
    nameMap.get(normalized).push(company);
  });

  nameMap.forEach((records) => {
    addGroup("Matching company names", records);
  });

  const namedCompanies = companies
    .map((company) => ({
      company,
      normalized: normalizeCompanyName(company.name)
    }))
    .filter((item) => item.normalized.length >= 6);

  for (let i = 0; i < namedCompanies.length; i++) {
    for (let j = i + 1; j < namedCompanies.length; j++) {
      const first = namedCompanies[i];
      const second = namedCompanies[j];

      if (
        first.company.company_number &&
        first.company.company_number === second.company.company_number
      ) {
        continue;
      }

      if (first.normalized === second.normalized) continue;
      if (first.normalized[0] !== second.normalized[0]) continue;

      const maxLength = Math.max(
        first.normalized.length,
        second.normalized.length
      );

      const distance = editDistance(
        first.normalized,
        second.normalized
      );

      const similarity = 1 - distance / maxLength;

      if (similarity >= 0.88 && distance <= 2) {
        addGroup("Possible name match", [
          first.company,
          second.company
        ]);
      }
    }
  }

  return [...groups.values()];
}

function getCompanyId(company) {
  return String(
    company.company_number ||
    company.name ||
    ""
  ).trim().toUpperCase();
}

function exportCompaniesToCSV(companies) {
  if (!companies.length) return;

  const headers = Object.keys(companies[0]);

  const escapeCSV = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const rows = [
    headers.map(escapeCSV).join(","),
    ...companies.map((company) =>
      headers.map((header) => escapeCSV(company[header])).join(",")
    )
  ];

  const blob = new Blob(["\uFEFF" + rows.join("\r\n")], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "FileSure_Search_Results.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);

  const [selectedState, setSelectedState] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedCapital, setSelectedCapital] = useState("All");
  const [sortOrder, setSortOrder] = useState("az");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [compareList, setCompareList] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showDuplicates, setShowDuplicates] = useState(false);

  const [showAIStudio, setShowAIStudio] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/data/companies.csv")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Company data could not be loaded.");
        }
        return response.text();
      })
      .then((text) => {
        setCompanies(parseCSV(text));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      console.error("Could not save favourite companies.");
    }
  }, [favorites]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    selectedState,
    selectedStatus,
    selectedYear,
    selectedCapital,
    sortOrder,
    pageSize
  ]);

  const states = useMemo(
    () => [...new Set(companies.map((c) => c.state).filter(Boolean))].sort(),
    [companies]
  );

  const statuses = useMemo(
    () => [...new Set(companies.map((c) => c.status).filter(Boolean))].sort(),
    [companies]
  );

  const years = useMemo(
    () =>
      [...new Set(
        companies
          .map((c) => c.incorporated?.slice(0, 4))
          .filter((year) => /^\d{4}$/.test(year || ""))
      )].sort((a, b) => b.localeCompare(a)),
    [companies]
  );

  const stats = useMemo(() => {
    const active = companies.filter((company) => {
      const status = (company.status || "").toLowerCase().trim();
      return status === "active" || status.startsWith("active ");
    }).length;

    return {
      total: companies.length,
      active,
      other: companies.length - active,
      states: states.length
    };
  }, [companies, states]);

  const duplicateGroups = useMemo(
    () => findDuplicateCompanies(companies),
    [companies]
  );

  const duplicateCompanyCount = useMemo(() => {
    const uniqueCompanies = new Set();

    duplicateGroups.forEach((group) => {
      group.companies.forEach((company) => {
        uniqueCompanies.add(getCompanyId(company));
      });
    });

    return uniqueCompanies.size;
  }, [duplicateGroups]);

  const suggestions = useMemo(() => {
    if (!search.trim()) return [];

    return companies
      .filter((company) => smartMatch(search, company))
      .slice(0, 6);
  }, [companies, search]);

  const filteredCompanies = useMemo(() => {
    if (!search.trim()) return [];

    return companies
      .filter((company) => {
        const matchesSearch = smartMatch(search, company);
        const matchesState =
          selectedState === "All" || company.state === selectedState;
        const matchesStatus =
          selectedStatus === "All" || company.status === selectedStatus;

        const year = company.incorporated?.slice(0, 4);
        const matchesYear = selectedYear === "All" || year === selectedYear;

        const capital = getCapitalValue(company);

        const matchesCapital =
          selectedCapital === "All" ||
          (selectedCapital === "under1L" && capital < 100000) ||
          (selectedCapital === "1L10L" && capital >= 100000 && capital < 1000000) ||
          (selectedCapital === "10L1Cr" && capital >= 1000000 && capital < 10000000) ||
          (selectedCapital === "above1Cr" && capital >= 10000000);

        return (
          matchesSearch &&
          matchesState &&
          matchesStatus &&
          matchesYear &&
          matchesCapital
        );
      })
      .sort((a, b) => {
        const comparison = (a.name || "").localeCompare(b.name || "");
        return sortOrder === "az" ? comparison : -comparison;
      });
  }, [
    companies,
    search,
    selectedState,
    selectedStatus,
    selectedYear,
    selectedCapital,
    sortOrder
  ]);

  const totalResults = filteredCompanies.length;
  const totalPages = Math.ceil(totalResults / pageSize);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));

  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalResults);
  const pageCompanies = filteredCompanies.slice(startIndex, endIndex);

  const pageNumbers = useMemo(() => {
    const start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, start + 4);
    const adjustedStart = Math.max(1, end - 4);

    return Array.from(
      { length: Math.max(0, end - adjustedStart + 1) },
      (_, index) => adjustedStart + index
    );
  }, [safePage, totalPages]);

  function toggleFavorite(company) {
    const companyId = getCompanyId(company);

    setFavorites((previous) => {
      const alreadySaved = previous.some(
        (item) => getCompanyId(item) === companyId
      );

      if (alreadySaved) {
        return previous.filter(
          (item) => getCompanyId(item) !== companyId
        );
      }

      return [...previous, company];
    });
  }

  function isFavorite(company) {
    return favorites.some(
      (item) => getCompanyId(item) === getCompanyId(company)
    );
  }

  function clearFilters() {
    setSearch("");
    setSelectedState("All");
    setSelectedStatus("All");
    setSelectedYear("All");
    setSelectedCapital("All");
    setSortOrder("az");
    setSelectedCompany(null);
    setCurrentPage(1);
    setShowSuggestions(false);
    setCompareList([]);
    setShowComparison(false);
    setShowDuplicates(false);
    setShowFavorites(false);
  }

  function selectSuggestion(company) {
    setSearch(company.name || "");
    setShowSuggestions(false);
    setSelectedCompany(null);
    setShowFavorites(false);
  }

  function toggleCompare(company) {
    const companyId = getCompanyId(company);

    setCompareList((previous) => {
      const alreadySelected = previous.some(
        (item) => getCompanyId(item) === companyId
      );

      if (alreadySelected) {
        return previous.filter(
          (item) => getCompanyId(item) !== companyId
        );
      }

      if (previous.length >= 3) {
        window.alert("You can compare up to 3 companies at a time.");
        return previous;
      }

      return [...previous, company];
    });
  }

  const comparisonFields = [
    { key: "name", label: "Company name" },
    { key: "company_number", label: "CIN" },
    { key: "old_name", label: "Previous name" },
    { key: "state", label: "State" },
    { key: "status", label: "Company status" },
    { key: "incorporated", label: "Incorporation date" },
    { key: "paid_up_capital_inr", label: "Paid-up capital (₹)" }
  ];

  const compareButtonStyle = {
    border: "1px solid #dce6f5",
    background: "#f1f5ff",
    color: "#315da9",
    borderRadius: "9px",
    padding: "10px 13px",
    fontSize: "10px",
    fontWeight: 700,
    cursor: "pointer"
  };

  function renderCompanyCard(company, index, favoriteView = false) {
    const isCompared = compareList.some(
      (item) => getCompanyId(item) === getCompanyId(company)
    );

    const saved = isFavorite(company);

    return (
      <article
        className="company-card"
        key={`${getCompanyId(company)}-${index}`}
      >
        <div className="company-avatar">
          {(company.name || "C").charAt(0).toUpperCase()}
        </div>

        <div className="company-main">
          <div className="company-name-row">
            <h3>{company.name}</h3>
            <span className="status-pill">
              {company.status || "Unknown"}
            </span>
          </div>

          {company.old_name && (
            <p className="old-name">Formerly: {company.old_name}</p>
          )}

          <p className="company-cin">
            CIN: {company.company_number || "Not available"}
          </p>

          <div className="company-meta">
            <span>⌖ {company.state || "N/A"}</span>
            <span>◷ {company.incorporated || "N/A"}</span>
          </div>
        </div>

        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "7px",
          flexShrink: 0
        }}>
          <button
            type="button"
            onClick={() => toggleFavorite(company)}
            title={saved ? "Remove from favourites" : "Add to favourites"}
            aria-label={saved ? "Remove from favourites" : "Add to favourites"}
            style={{
              ...compareButtonStyle,
              background: saved ? "#fff0f3" : "#fff",
              color: saved ? "#d43b65" : "#64738a",
              borderColor: saved ? "#f4c9d5" : "#dce6f5"
            }}
          >
            {saved ? "★ Saved" : "☆ Favourite"}
          </button>

          {!favoriteView && (
            <button
              type="button"
              style={{
                ...compareButtonStyle,
                background: isCompared ? "#244d9d" : "#f1f5ff",
                color: isCompared ? "#fff" : "#315da9"
              }}
              onClick={() => toggleCompare(company)}
            >
              {isCompared ? "✓ Selected" : "＋ Compare"}
            </button>
          )}

          <button
            className="details-button"
            onClick={() => setSelectedCompany(company)}
          >
            View details <span>→</span>
          </button>
        </div>
      </article>
    );
  }

  // Open the separate AI Studio page.
  if (showAIStudio) {
    return (
      <AIAssistant
        companies={companies}
        onBack={() => setShowAIStudio(false)}
      />
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">F</div>
          <div>
            <div className="brand-name">FileSure<span>.</span></div>
            <div className="brand-caption">COMPANY INTELLIGENCE</div>
          </div>
        </div>

        <div className="topbar-right">
          <span className="online-dot"></span>
          Database connected
        </div>
      </header>

      <main className="workspace">
        <aside className="sidebar">
          <div className="sidebar-intro">
            <span className="eyebrow">WORKSPACE</span>
            <h2>Dashboard</h2>
            <p>Your company information overview.</p>
          </div>

          <div className="sidebar-section-title">DATABASE OVERVIEW</div>

          <div className="side-stat primary-side-stat">
            <div className="side-stat-icon blue-icon">▦</div>
            <div>
              <span>Total companies</span>
              <strong>{stats.total.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="side-stat">
            <div className="side-stat-icon green-icon">✓</div>
            <div>
              <span>Active companies</span>
              <strong>{stats.active.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="side-stat">
            <div className="side-stat-icon orange-icon">◷</div>
            <div>
              <span>Other / inactive</span>
              <strong>{stats.other.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="side-stat">
            <div className="side-stat-icon purple-icon">⌖</div>
            <div>
              <span>States represented</span>
              <strong>{stats.states}</strong>
            </div>
          </div>

          <div className="side-stat">
            <div className="side-stat-icon blue-icon">⧉</div>
            <div>
              <span>Duplicate groups</span>
              <strong>{duplicateGroups.length}</strong>
            </div>
          </div>

          <div className="sidebar-divider"></div>

          <button
            type="button"
            onClick={() => setShowAIStudio(true)}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "13px",
              border: "1px solid #dcd5ff",
              borderRadius: "10px",
              background: "linear-gradient(110deg, #f1edff, #edf3ff)",
              color: "#6042bd",
              fontWeight: 800,
              cursor: "pointer",
              marginBottom: "10px"
            }}
          >
            <span>✦ Open AI Studio</span>
            <span>→</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowFavorites(true);
              setSearch("");
              setShowSuggestions(false);
              setSelectedCompany(null);
            }}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "13px",
              border: showFavorites ? "1px solid #f1c6d2" : "1px solid #e3eaf3",
              borderRadius: "10px",
              background: showFavorites ? "#fff0f4" : "#fff",
              color: "#b83259",
              fontWeight: 800,
              cursor: "pointer",
              marginBottom: "18px"
            }}
          >
            <span>★ My Favourite Companies</span>
            <span>{favorites.length}</span>
          </button>

          <div className="filter-title-row">
            <div className="sidebar-section-title">REFINE SEARCH</div>
            <button className="reset-button" onClick={clearFilters}>
              Reset
            </button>
          </div>

          <div className="side-filter">
            <label htmlFor="state-filter">State</label>
            <select id="state-filter" value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
              <option value="All">All states</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <div className="side-filter">
            <label htmlFor="status-filter">Company status</label>
            <select id="status-filter" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
              <option value="All">All statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="side-filter">
            <label htmlFor="year-filter">Incorporation year</label>
            <select id="year-filter" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
              <option value="All">All years</option>
              {years.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="side-filter">
            <label htmlFor="capital-filter">Paid-up capital</label>
            <select id="capital-filter" value={selectedCapital} onChange={(e) => setSelectedCapital(e.target.value)}>
              <option value="All">All amounts</option>
              <option value="under1L">Under ₹1 Lakh</option>
              <option value="1L10L">₹1 Lakh – ₹10 Lakh</option>
              <option value="10L1Cr">₹10 Lakh – ₹1 Crore</option>
              <option value="above1Cr">Above ₹1 Crore</option>
            </select>
          </div>

          <div className="side-filter">
            <label htmlFor="sort-filter">Sort companies</label>
            <select id="sort-filter" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
          </div>

          <div className="sidebar-footer">
            <span className="online-dot"></span>
            FileSure system online
          </div>
        </aside>

        <section className="main-panel">
          <div className="welcome-heading">
            <div>
              <span className="eyebrow">COMPANY DISCOVERY PLATFORM</span>
              <h1>Discover. Verify. Explore.</h1>
              <p>Find company information with smarter, faster search.</p>
            </div>
            <div className="database-badge">
              <span className="online-dot"></span>
              Live database
            </div>
          </div>

          {!showFavorites && (
            <div className="search-area">
              <label htmlFor="company-search">Search company database</label>

              <div className="search-wrapper">
                <span className="search-icon">⌕</span>
                <input
                  id="company-search"
                  type="search"
                  placeholder="Enter company name, CIN, old name or state..."
                  value={search}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedCompany(null);
                    setShowSuggestions(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setShowSuggestions(false);
                    if (e.key === "Enter" && suggestions.length > 0) {
                      selectSuggestion(suggestions[0]);
                    }
                  }}
                />

                {search && (
                  <button
                    className="clear-search"
                    onClick={() => {
                      setSearch("");
                      setShowSuggestions(false);
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>

              {showSuggestions && search.trim() && (
                <div className="suggestion-panel">
                  <div className="suggestion-heading">MATCHING COMPANIES</div>

                  {suggestions.length > 0 ? (
                    suggestions.map((company, index) => (
                      <button
                        className="suggestion-item"
                        key={`${getCompanyId(company)}-${index}`}
                        onClick={() => selectSuggestion(company)}
                      >
                        <span className="suggestion-icon">C</span>
                        <span className="suggestion-text">
                          <strong>{company.name}</strong>
                          <small>{company.company_number}</small>
                        </span>
                        <span className="suggestion-arrow">↗</span>
                      </button>
                    ))
                  ) : (
                    <div className="suggestion-empty">
                      No matching company names yet.
                    </div>
                  )}
                </div>
              )}

              <div className="search-hint">
                <span>✦</span>
                Smart search supports small spelling mistakes and old company names.
              </div>
            </div>
          )}

          {loading && (
            <div className="message-card">Loading company database...</div>
          )}

          {error && (
            <div className="message-card error-message">{error}</div>
          )}

          {!loading && !error && showFavorites && (
            <section className="results-section">
              <div className="results-heading">
                <div>
                  <span className="eyebrow">YOUR SAVED RECORDS</span>
                  <h2>★ Favourite Companies</h2>
                  <p>{favorites.length} saved companies</p>
                </div>

                <button
                  className="export-button"
                  onClick={() => exportCompaniesToCSV(favorites)}
                  disabled={favorites.length === 0}
                >
                  ↓ Export Favourites
                </button>
              </div>

              {favorites.length > 0 ? (
                <>
                  <div className="company-list">
                    {favorites.map((company, index) =>
                      renderCompanyCard(company, index, true)
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowFavorites(false)}
                    className="modal-done"
                  >
                    Back to company search
                  </button>
                </>
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">☆</div>
                  <h3>No favourite companies yet</h3>
                  <p>Search for a company and press ☆ Favourite to save it here.</p>
                  <button onClick={() => setShowFavorites(false)}>
                    Back to search
                  </button>
                </div>
              )}
            </section>
          )}

          {!loading && !error && !showFavorites && !search.trim() && (
            <div className="empty-welcome">
              <div className="welcome-icon">⌕</div>
              <h2>Start with a company search</h2>
              <p>
                Enter a company name, CIN or state above to discover
                matching company records.
              </p>
              <div className="quick-examples">
                <span>Try searching:</span>
                <button onClick={() => setSearch("Chandika Textiles")}>
                  Chandika Textiles
                </button>
                <button onClick={() => setSearch("Uttar Pradesh")}>
                  Uttar Pradesh
                </button>
              </div>
            </div>
          )}

          {!loading && !error && !showFavorites && search.trim() && (
            <section className="results-section">
              <div className="results-heading">
                <div>
                  <span className="eyebrow">DATABASE RESULTS</span>
                  <h2>Search results</h2>
                  <p>{totalResults.toLocaleString("en-IN")} matching companies found</p>
                </div>

                <div style={{
                  display: "flex",
                  gap: "9px",
                  flexWrap: "wrap"
                }}>
                  <button
                    style={{
                      ...compareButtonStyle,
                      background: compareList.length >= 2 ? "#244d9d" : "#f1f5ff",
                      color: compareList.length >= 2 ? "#fff" : "#315da9"
                    }}
                    onClick={() => setShowComparison(true)}
                    disabled={compareList.length < 2}
                  >
                    ⇄ Compare ({compareList.length})
                  </button>

                  <button
                    style={{
                      ...compareButtonStyle,
                      background: "#fff5e8",
                      color: "#a45b12",
                      borderColor: "#f2dfc5"
                    }}
                    onClick={() => setShowDuplicates(true)}
                  >
                    ⧉ Duplicate Check ({duplicateGroups.length})
                  </button>

                  <button
                    className="export-button"
                    onClick={() => exportCompaniesToCSV(filteredCompanies)}
                    disabled={totalResults === 0}
                  >
                    ↓ Export CSV
                  </button>
                </div>
              </div>

              {compareList.length > 0 && (
                <div style={{
                  background: "#edf3ff",
                  border: "1px solid #dce7fa",
                  color: "#315da9",
                  borderRadius: "10px",
                  padding: "11px 14px",
                  marginBottom: "13px",
                  fontSize: "11px"
                }}>
                  <strong>{compareList.length} company selected</strong>
                  {" "}— Select at least 2 companies to compare. You can select up to 3.
                  <button
                    onClick={() => setCompareList([])}
                    style={{
                      float: "right",
                      border: 0,
                      background: "transparent",
                      color: "#315da9",
                      fontWeight: 700,
                      cursor: "pointer"
                    }}
                  >
                    Clear selection
                  </button>
                </div>
              )}

              {totalResults > 0 ? (
                <>
                  <div className="company-list">
                    {pageCompanies.map((company, index) =>
                      renderCompanyCard(company, index)
                    )}
                  </div>

                  <div className="pagination">
                    <div className="pagination-info">
                      Showing <strong>{startIndex + 1}</strong>–<strong>{endIndex}</strong> of{" "}
                      <strong>{totalResults.toLocaleString("en-IN")}</strong>
                    </div>

                    <div className="pagination-controls">
                      <label htmlFor="page-size">Rows</label>
                      <select
                        id="page-size"
                        value={pageSize}
                        onChange={(e) => setPageSize(Number(e.target.value))}
                      >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                      </select>

                      <div className="page-buttons">
                        <button
                          className="page-button"
                          onClick={() => setCurrentPage((p) => p - 1)}
                          disabled={safePage === 1}
                          aria-label="Previous page"
                        >
                          ‹
                        </button>

                        {pageNumbers.map((page) => (
                          <button
                            key={page}
                            className={`page-button ${safePage === page ? "active-page" : ""}`}
                            onClick={() => setCurrentPage(page)}
                            aria-current={safePage === page ? "page" : undefined}
                          >
                            {page}
                          </button>
                        ))}

                        <button
                          className="page-button"
                          onClick={() => setCurrentPage((p) => p + 1)}
                          disabled={safePage >= totalPages}
                          aria-label="Next page"
                        >
                          ›
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">⌕</div>
                  <h3>No companies found</h3>
                  <p>Try another spelling or adjust the filters.</p>
                  <button onClick={clearFilters}>
                    Clear search and filters
                  </button>
                </div>
              )}
            </section>
          )}
        </section>
      </main>

      {selectedCompany && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedCompany(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow">COMPANY PROFILE</span>
                <h2>{selectedCompany.name}</h2>
              </div>
              <button
                className="modal-close"
                onClick={() => setSelectedCompany(null)}
              >
                ×
              </button>
            </div>

            <div className="detail-grid">
              {Object.entries(selectedCompany).map(([key, value]) => (
                <div className="detail-item" key={key}>
                  <span>{key.replace(/_/g, " ").toUpperCase()}</span>
                  <strong>{value || "Not available"}</strong>
                </div>
              ))}
            </div>

            <button
              className="modal-done"
              onClick={() => setSelectedCompany(null)}
            >
              Close details
            </button>
          </div>
        </div>
      )}

      {showComparison && (
        <div
          className="modal-overlay"
          onClick={() => setShowComparison(false)}
        >
          <div
            className="modal"
            style={{ width: "min(1000px, 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">FILESURE COMPARISON TOOL</span>
                <h2>Compare companies</h2>
                <p style={{ color: "#8794a7", fontSize: "12px" }}>
                  Side-by-side comparison of {compareList.length} selected companies.
                </p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowComparison(false)}
              >
                ×
              </button>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "550px",
                fontSize: "12px",
                textAlign: "left"
              }}>
                <thead>
                  <tr>
                    <th style={{
                      background: "#edf3ff",
                      color: "#315da9",
                      padding: "13px",
                      border: "1px solid #e1e8f2",
                      minWidth: "145px"
                    }}>
                      Company information
                    </th>

                    {compareList.map((company, index) => (
                      <th
                        key={`${getCompanyId(company)}-${index}`}
                        style={{
                          background: "#edf3ff",
                          color: "#315da9",
                          padding: "13px",
                          border: "1px solid #e1e8f2",
                          minWidth: "180px"
                        }}
                      >
                        {company.name}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {comparisonFields.map((field) => (
                    <tr key={field.key}>
                      <td style={{
                        padding: "13px",
                        border: "1px solid #e8edf4",
                        color: "#64738a",
                        fontWeight: 700,
                        background: "#f8faff"
                      }}>
                        {field.label}
                      </td>

                      {compareList.map((company, index) => (
                        <td
                          key={`${getCompanyId(company)}-${index}`}
                          style={{
                            padding: "13px",
                            border: "1px solid #e8edf4",
                            color: "#344762",
                            overflowWrap: "anywhere"
                          }}
                        >
                          {company[field.key] || "Not available"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "20px"
            }}>
              <button
                onClick={() => {
                  setCompareList([]);
                  setShowComparison(false);
                }}
                style={{
                  border: "1px solid #e1e7f0",
                  background: "#fff",
                  color: "#64738a",
                  padding: "11px 15px",
                  borderRadius: "9px",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                Clear comparison
              </button>

              <button
                className="modal-done"
                style={{
                  width: "auto",
                  marginTop: 0,
                  padding: "11px 22px"
                }}
                onClick={() => setShowComparison(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {showDuplicates && (
        <div
          className="modal-overlay"
          onClick={() => setShowDuplicates(false)}
        >
          <div
            className="modal"
            style={{ width: "min(950px, 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">FILESURE DATA QUALITY TOOL</span>
                <h2>Duplicate company detection</h2>
                <p style={{ color: "#8794a7", fontSize: "12px" }}>
                  Scanned {stats.total.toLocaleString("en-IN")} company records across the database.
                </p>
              </div>
              <button
                className="modal-close"
                onClick={() => setShowDuplicates(false)}
              >
                ×
              </button>
            </div>

            <div style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "18px"
            }}>
              <div style={{
                flex: 1,
                minWidth: "140px",
                background: "#fff5e8",
                border: "1px solid #f2dfc5",
                padding: "15px",
                borderRadius: "10px"
              }}>
                <div style={{ color: "#95601f", fontSize: "11px" }}>
                  Duplicate groups
                </div>
                <strong style={{
                  display: "block",
                  color: "#9a5910",
                  fontSize: "25px",
                  marginTop: "5px"
                }}>
                  {duplicateGroups.length}
                </strong>
              </div>

              <div style={{
                flex: 1,
                minWidth: "140px",
                background: "#edf3ff",
                border: "1px solid #dce7fa",
                padding: "15px",
                borderRadius: "10px"
              }}>
                <div style={{ color: "#315da9", fontSize: "11px" }}>
                  Companies involved
                </div>
                <strong style={{
                  display: "block",
                  color: "#244d9d",
                  fontSize: "25px",
                  marginTop: "5px"
                }}>
                  {duplicateCompanyCount}
                </strong>
              </div>
            </div>

            {duplicateGroups.length > 0 ? (
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                maxHeight: "440px",
                overflowY: "auto"
              }}>
                {duplicateGroups.map((group, groupIndex) => (
                  <div
                    key={`duplicate-group-${groupIndex}`}
                    style={{
                      border: "1px solid #e4eaf2",
                      borderRadius: "11px",
                      padding: "14px",
                      background: "#fff"
                    }}
                  >
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "10px",
                      alignItems: "center",
                      flexWrap: "wrap",
                      marginBottom: "12px"
                    }}>
                      <strong style={{
                        color: "#263b58",
                        fontSize: "13px"
                      }}>
                        Duplicate group {groupIndex + 1}
                      </strong>
                      <span style={{
                        background: group.type === "Possible name match" ? "#fff5e8" : "#edf3ff",
                        color: group.type === "Possible name match" ? "#9a5910" : "#315da9",
                        borderRadius: "20px",
                        padding: "5px 9px",
                        fontSize: "10px",
                        fontWeight: 700
                      }}>
                        {group.type}
                      </span>
                    </div>

                    {group.companies.map((company, index) => (
                      <div
                        key={`${getCompanyId(company)}-${index}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "12px",
                          flexWrap: "wrap",
                          padding: "10px 0",
                          borderTop: "1px solid #edf0f5"
                        }}
                      >
                        <div>
                          <strong style={{
                            display: "block",
                            color: "#263b58",
                            fontSize: "12px"
                          }}>
                            {company.name || "Unnamed company"}
                          </strong>
                          <span style={{
                            color: "#8491a3",
                            fontSize: "10px"
                          }}>
                            CIN: {company.company_number || "Not available"}
                          </span>
                        </div>
                        <div style={{
                          color: "#64738a",
                          fontSize: "11px"
                        }}>
                          {company.state || "State unavailable"} · {company.status || "Status unavailable"}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                textAlign: "center",
                padding: "35px 15px",
                background: "#f5fbf7",
                borderRadius: "12px",
                border: "1px solid #dceee2"
              }}>
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>✓</div>
                <h3 style={{
                  color: "#28734a",
                  margin: "0 0 7px"
                }}>
                  No duplicate candidates found
                </h3>
                <p style={{
                  color: "#748477",
                  fontSize: "12px",
                  margin: 0
                }}>
                  No matching CINs, normalized names or close name variations were detected in this database.
                </p>
              </div>
            )}

            <p style={{
              color: "#8794a7",
              fontSize: "10px",
              lineHeight: 1.6,
              marginTop: "15px"
            }}>
              Note: Similar names are only possible matches. They are not proof that two records belong to the same legal company. Verify official company records before making decisions.
            </p>

            <button
              className="modal-done"
              onClick={() => setShowDuplicates(false)}
            >
              Close report
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        © 2026 FileSure. Company Intelligence Platform.
      </footer>
    </div>
  );
}

export default App;
