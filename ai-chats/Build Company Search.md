---
title: "Build Company Search\n"
source: "https://chatgpt.com/c/6b2cf19e-6670-83ec-8dc2-bd48f9375c3b"
model: "auto"
model_slug: "auto"
create_time: "2026-12-24T10:19:10.884Z"
update_time: "2026-12-26T06:38:51.625Z"
exported_at: "2026-12-27T08:12:59.771Z"
author: "ChatGPT"
word_count: 5411
line_count: 1212
message_count: 47
---
# Build Company Search


---

## User

FileSure
Careers
1
The project
2
Send your work
Send it by
Sunday, 27 December at 11:59 pm India time
3 days left
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Sunday, 27 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
Download the company list (CSV)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a file in a folder named ai-chats in your repository. The easiest way is a chat-export browser extension, which saves the whole chat as Markdown or PDF in one click. Or open the chat, press Ctrl+P (Cmd+P on a Mac) and choose “Save as PDF”. Check the file shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video, 10 minutes or less, with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.
Without the AI chats and the video, the project is not reviewed.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?

---

## ChatGPT

Janvi!! ❤️ This is a really good opportunity. This is a **real take-home project for your FileSure internship/job application**, and we should take it seriously.

I've read the complete assignment. Don't worry if you don't know how to build everything yet. We'll build it step by step, and I'll guide you from the beginning.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **FileSure - Company Search**
    <badge color="success">Let's build it</badge>
  </row>
  <title size="2xl" color="success" tabularNums>3 days</title>
  <text color="secondary" size="xs">Submission deadline: 27 December 2026, 11:59 PM IST</text>
  <divider color="subtle"/>
  **What we must deliver**
  - [ ] Working company search website
  - [ ] Fuzzy search (spelling mistakes)
  - [ ] Search by current name, old name and CIN/company number
  - [ ] State and company status filters
  - [ ] Similar-company comparison details
  - [ ] Helpful empty and no-results states
  - [ ] Download CSV
  - [ ] Responsive mobile design
  - [ ] Live website
  - [ ] Public GitHub repository
  - [ ] Complete AI conversation exports
  - [ ] Screen + face + voice demo video (under 10 minutes)
</box>

## 1. Technology we'll use

I recommend:

| Technology | Purpose |
|---|---|
| React.js + Vite | Frontend |
| CSS | Professional UI design |
| JavaScript | Search and filtering |
| Fuse.js | Typo-tolerant fuzzy search |
| PapaParse | CSV processing/export |
| GitHub | Code repository |
| Vercel | Free website hosting |

No paid API is required.

## 2. How I want the website to look

<AsyncImageGroup query={["premium modern corporate company search dashboard white navy blue interface SaaS","minimal professional business registry search results dashboard UI","modern responsive company directory search interface web design"]} aspectRatio="5:4" layout="bento-four"/>

We'll create a professional FileSure-inspired interface:

- Clean white background.
- Navy blue typography.
- Blue search button.
- Company cards with CIN, state, status and incorporation date.
- Filters in a clean sidebar on desktop.
- Easy-to-use layout on mobile.
- Professional loading, empty and error states.

It should look like a product that could genuinely go live on FileSure.in.

## 3. Our development plan

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Phase 1 - Project setup**

    Create React project, install packages and prepare folders.
  </list-item>
  <list-item>
    **Phase 2 - Company dataset**

    Handle all 600 companies and validate the data.
  </list-item>
  <list-item>
    **Phase 3 - Search functionality**

    Fuzzy search, old names, CIN and similar company names.
  </list-item>
  <list-item>
    **Phase 4 - Design**

    Build the complete responsive interface.
  </list-item>
  <list-item>
    **Phase 5 - Features**

    Filters, CSV download, empty states and error handling.
  </list-item>
  <list-item>
    **Phase 6 - Deployment**

    Push everything to GitHub and publish through Vercel.
  </list-item>
  <list-item>
    **Phase 7 - Submission**

    Export actual AI chats, record demo video and submit.
  </list-item>
</list>

## 4. One important thing

FileSure specifically wants to see where AI made a mistake and how you caught it.

We'll genuinely test our code, document any mistakes we discover, and keep the actual conversation history. We won't invent AI mistakes or create fake chat exports.

## 5. Let's start!

I need one thing before writing the code.

**Did FileSure provide you with a CSV or JSON file containing the 600 companies?**

If yes, upload that file here.

If not, tell me, and we'll create a realistic dataset of 600 fictional Indian companies ourselves, with clearly fictional company records.

We'll work step by step. I'll provide complete updated code files whenever we make changes, and you can tell me **DONE** after each step. ❤️

---

## User

You will give same to same know

---

## ChatGPT

Yes, Janvi! ❤️ I'll guide you through the entire FileSure assignment, following the requirements exactly.

We'll make sure:

1. All features mentioned in the assignment work.
2. The design looks professional and production-ready.
3. Search handles spelling mistakes, old names and CIN.
4. All 600 company records are searchable.
5. Filters and CSV downloads work correctly.
6. The website works on mobile and laptop.
7. GitHub and live deployment are ready.
8. AI chat exports and demo video are included.

**One promise:** I'll follow the assignment requirements closely, but I won't claim something is complete until we've tested it.

We'll use complete code files, step-by-step instructions and your **DONE** checkpoints.

Let's aim to make this submission genuinely impressive! ❤️

---

## User

Can I start afterwards

---

## ChatGPT

Of course, Janvi! ❤️ You can start whenever you're ready.

Just keep in mind the deadline is **27 December 2026, 11:59 PM IST**.

When you're ready, message me **"Let's start FileSure"**.

We'll begin from zero and complete it step by step. 😊

---

## User

in the mail what exactly written

---

## ChatGPT

Janvi, the FileSure message is a **take-home assignment for your job/internship application**.

Here's exactly what they are asking you to do, in simple language.

## 1. What is the task?

You have to build a **Company Search Website**.

FileSure has provided (or refers to) a list of 600 fictional companies. Your website should allow users to find a company easily, even if they type its name incorrectly.

## 2. Features you must build

1. **Company search:** Search using company name, previous name or company number.
2. **Spelling mistakes:** Find the correct company even when the user misspells its name.
3. **Company details:** Show enough information to distinguish similar companies.
4. **Filters:** Filter companies by state and company status.
5. **No results:** Show a helpful message when no company matches and suggest what to try.
6. **CSV download:** Allow users to download the company list.

## 3. What must you submit?

They require four things:

| Deliverable | What it means |
|---|---|
| Live website link | Your website must be online and accessible to everyone. |
| GitHub repository | Public repository containing your complete source code. |
| AI conversations | Full, unedited conversations with ChatGPT or other AI tools, saved in an `ai-chats` folder in GitHub. |
| Demo video | Maximum 10 minutes, showing your screen, face and voice. |

## 4. What should your video show?

- Demonstrate your website working.
- Explain one design decision you are proud of.
- Walk through your code.
- Show at least one mistake made by AI and explain how you identified and corrected it.

## 5. How will they judge you?

They will check:

- Whether search works with spelling mistakes.
- Whether old company names work.
- Whether similar companies can be distinguished.
- Whether the design looks professional.
- Whether the website works on mobile and laptop.
- Whether you understand your own code.
- How effectively you use AI.

## 6. What happens after submission?

If they shortlist you, you'll have a **30-minute live video interview**.

During that interview:
- You'll share your screen.
- They'll ask you to make a change to your website.
- You can use ChatGPT or other AI tools.
- You'll explain what you're doing.

<box border radius="lg" padding={3} gap={2}>
  **Important deadline**
  <title size="xl" color="success">27 December 2026</title>
  Sunday, 11:59 PM Indian time.

  You have to submit everything through the **Send your work** tab.
</box>

**My advice:** Don't treat this as just a coding assignment. They're testing your coding, design sense, problem-solving and ability to work with AI.

Even as a beginner, you can attempt it. The important thing is that you understand what you build. ❤️

---

## User

in hinglish can you tell me

---

## ChatGPT

Haan Janvi! ❤️ Main tumhe poora FileSure assignment simple Hinglish mein samjhati hoon.

## 1. Company ne tumhe kya task diya hai?

Tumhe ek **Company Search Website** banani hai.

FileSure ke paas 600 fictional (imaginary) Indian companies ki list hai. Tumhe aisi website banani hai jahan koi bhi user company ka naam search karke uski details find kar sake.

Example:

Agar company ka naam hai **Sunrise Technologies Private Limited**, aur user galti se `Sunrise Tecnologies` type karta hai, toh bhi website ko correct company find karke dikhani chahiye.

## 2. Website mein kya-kya features hone chahiye?

**1. Search functionality**

- Company name se search.
- Old company name se search.
- Company number se search.
- Spelling mistake hone par bhi result milna chahiye.

**2. Company details**

Search result mein ye details dikhani hain:
- Company name
- CIN / Company number
- State
- Company status
- Incorporation date
- Previous company name

**3. Filters**

User companies ko filter kar sake:
- State ke according.
- Company status ke according.

**4. No results message**

Agar company nahi milti toh website par message aana chahiye:

"Sorry, no companies found. Try checking the spelling or searching by CIN."

**5. CSV Download**

Ek download button hona chahiye jisse user poori 600 companies ki list CSV file mein download kar sake.

## 3. Company ko kya-kya submit karna hai?

Tumhe 4 cheezein submit karni hain.

<box border radius="lg" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="globe" color="success" size="xl"/>
    **1. Live Website Link**
  </row>
  Website online honi chahiye. Koi bhi person link open kar sake.

  Example: Vercel par deploy kar sakte hain.
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="github" size="xl"/>
    **2. GitHub Repository**
  </row>
  Tumhara complete code GitHub par public hona chahiye.
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="message-square" size="xl"/>
    **3. AI Chats**
  </row>
  ChatGPT ke saath jo bhi conversation hui hai, uska complete unedited export save karna hai.

  GitHub repository mein `ai-chats` naam ka folder banana hai.
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="video" size="xl"/>
    **4. Demo Video**
  </row>
  Maximum 10 minutes ki video banani hai.

  Video mein:
  - Tumhara face, screen aur voice honi chahiye.
  - Website ka demo dikhana hai.
  - Ek design decision explain karna hai.
  - Code explain karna hai.
  - AI ki ek mistake aur tumne use kaise identify aur correct kiya, ye dikhana hai.
</box>

## 4. Interview mein kya hoga?

Agar tum shortlist hoti ho toh next round mein 30-minute ka live video interview hoga.

- Screen share karna padega.
- Woh tumhare project mein koi change karne ko bolenge.
- Tum ChatGPT ya kisi bhi AI tool ka use kar sakti ho.
- Tumhe explain karna hoga ki tum kya change kar rahi ho aur kaise.

## 5. Woh tumhe kis basis par judge karenge?

| Criteria | Meaning |
|---|---|
| Functionality | Website properly work karti hai ya nahi |
| Search | Spelling mistakes aur old names find hote hain ya nahi |
| Design | Website professional dikhti hai ya nahi |
| Mobile | Phone par properly work karti hai ya nahi |
| AI skills | Tum AI ko kitna effectively use karti ho |
| Understanding | Tumhe apne code ki understanding hai ya nahi |

## 6. Deadline

<box border radius="lg" padding={3} gap={1}>
  <badge color="danger">Final submission</badge>
  <title size="2xl">27 December 2026</title>
  **Sunday – 11:59 PM IST**
  <text color="secondary" size="xs">Saara work Send your work tab se submit karna hai.</text>
</box>

## Meri taraf se ek important baat ❤️

Janvi, company ne clearly bola hai ki **AI use karna allowed hai, balki woh expect karte hain.**

Matlab tumhe bina AI ke coding karne ki zarurat nahi hai. Lekin tumhe ye samajhna hoga ki AI ne jo code diya hai woh kaise work karta hai.

Hum project ko zero se banayenge. Main tumhe complete code files, installation commands, GitHub upload, deployment aur video preparation sab step-by-step sikhaungi.

**Goal sirf project complete karna nahi hai, balki interview mein confidently explain kar pana bhi hai.** ❤️

---

## User

ok chalo strat krte he

---

## ChatGPT

Chalo Janvi!! ❤️🔥 Let's start building your **FileSure Company Search Project**.

Hum ekdum zero se start karenge. Main tumhe har step explain karungi. Tum commands run karna, aur jab complete ho jaaye toh **DONE** bolna.

## Step 1: Create project

Hum React + Vite use karenge.

**1. Open VS Code**

**2. Open Terminal**

Shortcut: `Ctrl + Shift + ~`

**3. Run this command:**


Agar confirmation aaye toh `Yes` select karna.

**4. Project folder open karo:**


**5. Install dependencies:**


**6. Install search and CSV packages:**


**7. Start the project:**


Terminal mein ek local URL aayega, usually:

`http://localhost:5173/`

Us link ko browser mein open karna.

<box border radius="lg" padding={3} gap={2}>
  **Step 1 checklist**
  - [ ] Vite project created
  - [ ] Dependencies installed
  - [ ] Fuse.js installed
  - [ ] PapaParse installed
  - [ ] Website browser mein open hui
</box>

**Ek important question:** Kya FileSure ne tumhe 600 companies ki CSV/JSON dataset download karne ke liye di hai, ya sirf assignment instructions mile hain?

Pehle Step 1 complete karo. Phir hum actual company search website banana start karenge. ❤️

---

## User

PS C:\Users\Lenovo\Desktop\AI_Product_Studio>

---

## ChatGPT

Janvi, abhi tumhara terminal **AI_Product_Studio** folder ke andar hai. Humein FileSure ka separate folder banana hai. Existing project ko touch nahi karenge. ❤️

### Step 1: Run this command


### Step 2: Create FileSure project


Agar confirmation aaye toh `Yes` select karna.

Uske baad mujhe terminal ka output bhejna.

**Abhi next command mat chalana.** Pehle ye step complete karte hain. 😊

---

## User

PS C:\Users\Lenovo\Desktop\FileSure> cd ..
PS C:\Users\Lenovo\Desktop> npm create vite@latest filesure-company-search -- --template react
Need to install the following packages:
create-vite@9.4.2
Ok to proceed? (y) y

> npx
> cva filesure-company-search --template react


create-vite v9.4.2

│
◇  Which linter to use?
│  Oxlint
│
◆  Add Vite DevTools?
│  ● No
│  ○ Yes
│  ↑/↓ to navigate • Enter: confirm
└

---

## ChatGPT

Perfect Janvi! ❤️ Project creation successfully start ho gaya hai.

Abhi screen par ye option hai:

**Add Vite DevTools?**

- No
- Yes

👉 **No** selected rehne do aur `Enter` press karo.

Agar next options aaye toh screenshot ya terminal output bhejna.

Abhi hum step-by-step hi chalenge. 😊

---

## User

done

---

## ChatGPT

Great Janvi! ❤️

### Step 2: Open project folder

Terminal mein ye command run karo:


Then install dependencies:


Wait until installation completes.

Uske baad mujhe **DONE** bolna. 😊

---

## User

FileSure> cd filesure-company-search
cd : Cannot find path 'C:\Users\Lenovo\Desktop\FileSure\filesure-company-search' because it does 
not exist.
At line:1 char:1
+ cd filesure-company-search
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (C:\Users\Lenovo...-company-search:String) [Set-Locat 
   ion], ItemNotFoundException
    + FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.SetLocationCommand
 
PS C:\Users\Lenovo\Desktop\FileSure>

---

## ChatGPT

Koi problem nahi Janvi! ❤️ Error isliye aaya kyunki tum abhi `FileSure` folder ke andar ho, jabki project Desktop par create hua hai.

Ab ye command run karo:


Phir:


Installation complete hone ke baad **DONE** bolna.

Agar error aaye toh terminal output bhejna. 😊

---

## User

done

---

## ChatGPT

Excellent, Janvi! ❤️ Project successfully set up.

### Step 3: Install required packages

Terminal mein ye command copy-paste karo:


Ye packages use honge:

- **Fuse.js:** Spelling mistakes ke saath company search.
- **PapaParse:** CSV file read aur download.
- **Lucide React:** Professional icons.

Installation complete hone ke baad **DONE** bolna.

Next we'll create the project structure and start designing the FileSure website. 🚀

---

## User

und 0 vulnerabilities
PS C:\Users\Lenovo\Desktop\filesure-company-search> npm install fuse.js papaparse lucide-react

added 3 packages, and audited 29 packages in 14s

10 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS C:\Users\Lenovo\Desktop\fil

---

## ChatGPT

Perfect Janvi! ❤️ <badge color="success">0 vulnerabilities</badge>

All three packages successfully installed.

### Step 4: Open project in VS Code

Run this command:


VS Code mein `filesure-company-search` project open ho jayega.

Ab mujhe **DONE** bolo.

Next step mein hum complete folder structure create karenge aur professional FileSure UI banana start karenge. 🚀

---

## User

done

---

## ChatGPT

Amazing, Janvi! ❤️ Ab actual website development start karte hain.

### Step 5: Create project folders

VS Code terminal mein ye commands ek-ek karke run karo:


### Step 6: Check your folder structure

Tumhara project approximately aisa hona chahiye:


### One important question

FileSure ke assignment portal mein 600 companies ki CSV/JSON dataset di hui hai kya?

**Dataset humein zaroor check karni hai.** Bina original data check kiye apni taraf se 600 companies create nahi karenge.

Folders create ho jaayein toh **DONE** bolo. 🚀

---

## User

yess done

---

## ChatGPT

Excellent, Janvi! ❤️ Folder structure ready!

### Step 6: Check the company dataset

Ek important cheez confirm karni hai.

**FileSure ne jo 600 companies ki list di hai, kya tumhe CSV/JSON file mili hai?**

- Agar mili hai → file upload kar do.
- Agar nahi mili → assignment portal mein check karke batao.

Original dataset use karna important hai, kyunki company tumhare search results isi list se test karegi.

Uske baad hum website ka professional UI design karenge. 🚀

---

## User

Ha mili he

---

## ChatGPT

Great Janvi! ❤️ That's important.

Ab mujhe woh **600 companies wali original CSV/JSON file yahan upload kar do.**

Hum:
- Original dataset hi use karenge.
- Saare 600 records verify karenge.
- Company names, old names, CIN aur status check karenge.
- Fuzzy search implement karenge.

**Apni taraf se dummy companies create nahi karenge.**

File upload kar do, phir next step start karte hain! 🚀

---

## User

company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000
U91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000
U77625KA1992PTC100548,Parvatiya Trading Private Limited,,Karnataka,1992-08-08,Active,46700000
U16488TG1997PTC100685,Manthan Logistics Private Limited,Harbourly Electricals Private Limited,Telangana,1997-10-23,Active,42900000
U17981RJ2009PTC100822,Sahyadriya Healthcare Private Limited,,Rajasthan,2009-04-28,Amalgamated,34000000
U20696TG2013PTC100959,Sahyadriya Logistics India Private Limited,,Telangana,2013-04-03,Strike Off,41500000
U15116WB1993PTC101096,Bluepeak Trading Private Limited,,West Bengal,1993-10-15,Amalgamated,8300000
U61825MH1991PTC101233,Bluepeak Chemicals Private Limited,,Maharashtra,1991-09-28,Active,38800000
U34950MH2019PTC101370,Kaveriya Trading Private Limited,,Maharashtra,2019-05-11,Strike Off,8500000
U33447KL1989PTC101507,Bluepeak Software India Private Limited,,Kerala,1989-04-20,Active,44600000
U43191KA2020PTC101644,Zephyrus Logistics Private Limited,,Karnataka,2020-02-09,Strike Off,14600000
U39395MH1999PTC101781,Chandika Textiles India Private Limited,,Maharashtra,1999-12-16,Active,10700000
U87474KA2021PLC101918,Manthan Steels India Limited,,Karnataka,2021-12-24,Under Liquidation,33700000
U80156RJ2000PTC102055,Yashodeep Agro Private Limited,,Rajasthan,2000-10-02,Active,4900000
U55876TG1990PTC102192,Kaveriya Chemicals Private Limited,,Telangana,1990-05-19,Amalgamated,12500000
U95885KL2008PTC102329,Yashodeep Chemicals Private Limited,,Kerala,2008-12-21,Amalgamated,42300000
U85618WB2013PLC102466,Nilgirica Foods Limited,,West Bengal,2013-08-01,Amalgamated,35700000
U53217MH1991PTC102603,Harbourly Agro India Private Limited,,Maharashtra,1991-02-26,Active,11400000
U86586MH2014PLC102740,Vasundhra Packaging Limited,Udayan Healthcare Limited,Maharashtra,2014-05-09,Under Liquidation,19400000
U98362GJ2011PTC102877,Zephyrus Electricals Private Limited,,Gujarat,2011-11-11,Active,47000000
U53131KA2023PTC103014,Falconry Healthcare India Private Limited,,Karnataka,2023-02-20,Active,29300000
U34882MH2008PTC103151,Harbourly Software India Private Limited,,Maharashtra,2008-01-09,Active,33500000
U29657RJ2015PTC103288,Everline Electricals India Private Limited,,Rajasthan,2015-10-24,Under Liquidation,44200000
U21546KA2008PLC103425,Westbrooke Steels Limited,,Karnataka,2008-10-10,Amalgamated,1700000
U75355DL2019PLC103562,Girnar Infra (India) Limited,,Delhi,2019-04-01,Active,34200000
U99973WB1988PLC103699,Rangoliya Trading Limited,Udayan Electricals Limited,West Bengal,1988-10-25,Under Liquidation,19600000
U45965TN1987PTC103836,Rangoliya Healthcare Private Limited,,Tamil Nadu,1987-02-27,Active,45600000
U64631GJ2023PTC103973,Rangoliya Steels India Private Limited,,Gujarat,2023-03-07,Amalgamated,22800000
U41667KA1994PTC104110,Manthan Logistics Private Limited,,Karnataka,1994-04-25,Active,600000
U78103KL2005PLC104247,Tarangini Chemicals Limited,,Kerala,2005-07-06,Active,41800000
U42279DL2015PLC104384,Udayan Healthcare Limited,,Delhi,2015-01-12,Active,27200000
U64183RJ1994PLC104521,Udayan Infra Limited,,Rajasthan,1994-04-05,Active,7800000
U62755UP2012PTC104658,Kaveriya Foods Private Limited,,Uttar Pradesh,2012-09-16,Active,15000000
U77214RJ2016PTC104795,Sahyadriya Foods Private Limited,,Rajasthan,2016-11-23,Active,11200000
U43490MH1995PTC104932,Falconry Software Private Limited,,Maharashtra,1995-07-21,Active,14600000
U37014TN1989PTC105069,Vasundhra Steels India Private Limited,,Tamil Nadu,1989-04-06,Active,37800000
U33655GJ1999PTC105206,Lotusfield Textiles India Private Limited,,Gujarat,1999-06-18,Active,39700000
U16099UP1985PTC105343,Sahyadriya Trading Private Limited,,Uttar Pradesh,1985-11-24,Active,17800000
U19841WB2015PTC105480,Devgiri Packaging India Private Limited,,West Bengal,2015-07-27,Active,38200000
U53599GJ2003PTC105617,Devgiri Chemicals Private Limited,,Gujarat,2003-04-02,Amalgamated,3500000
U24696KA2011PTC105754,Zephyrus Healthcare India Private Limited,,Karnataka,2011-06-24,Amalgamated,19600000
U41292RJ1989PTC105891,Lotusfield Chemicals Private Limited,,Rajasthan,1989-12-27,Active,48100000
U13715WB2013PLC106028,Nilgirica Textiles Limited,,West Bengal,2013-08-21,Under Liquidation,12000000
U93910KA2020PTC106165,Kaveriya Foods Private Limited,,Karnataka,2020-09-28,Active,7600000
U89691DL2001PTC106302,Indrayani Packaging (India) Private Limited,,Delhi,2001-11-06,Active,45500000
U35223KL2024PLC106439,Orchidale Electricals India Limited,,Kerala,2024-02-21,Amalgamated,18400000
U86288KA2010PTC106576,Rangoliya Textiles India Private Limited,,Karnataka,2010-02-13,Strike Off,4100000
U94768MH1999PTC106713,Orchidale Trading (India) Private Limited,,Maharashtra,1999-10-08,Strike Off,21800000
U74772KA2005PTC106850,Vasundhra Agro Private Limited,,Karnataka,2005-12-16,Active,18100000
U32382KA2017PLC106987,Vasundhra Agro India Limited,,Karnataka,2017-01-26,Active,33000000
U80811WB2021PLC107124,Indrayani Steels Limited,,West Bengal,2021-06-25,Active,15800000
U84444MH1986PTC107261,Udayan Textiles Private Limited,,Maharashtra,1986-07-27,Strike Off,41400000
U76948MH1992PTC107398,Indrayani Healthcare Private Limited,,Maharashtra,1992-03-08,Active,34200000
U45844DL2005PTC107535,Quillon Textiles India Private Limited,,Delhi,2005-04-21,Under Liquidation,18200000
U49858GJ1988PTC107672,Rangoliya Trading India Private Limited,,Gujarat,1988-05-02,Strike Off,31500000
U72573WB2013PTC107809,Bluepeak Textiles India Private Limited,,West Bengal,2013-03-19,Active,40000000
U42326GJ1987PTC107946,Parvatiya Trading Private Limited,,Gujarat,1987-11-17,Active,42600000
U10977TN1991PTC108083,Manthan Trading Private Limited,,Tamil Nadu,1991-10-25,Active,26000000
U38445UP2012PTC108220,Harbourly Steels India Private Limited,,Uttar Pradesh,2012-10-24,Amalgamated,15800000
U50097TN2012PTC108357,Bluepeak Software Private Limited,,Tamil Nadu,2012-05-17,Amalgamated,16300000
U78052DL2020PTC108494,Bluepeak Electricals Private Limited,,Delhi,2020-03-23,Active,18400000
U62464DL2024PLC108631,Nilgirica Agro India Limited,,Delhi,2024-10-16,Strike Off,23200000
U57420DL2017PLC108768,Nilgirica Healthcare India Limited,,Delhi,2017-08-19,Active,23500000
U84305KL1999PLC108905,Aarohan Packaging India Limited,,Kerala,1999-08-08,Active,18500000
U85803TG1991PTC109042,Nilgirica Packaging Private Limited,,Telangana,1991-05-18,Strike Off,39200000
U68991MH2022PTC109179,Tarangini Infra Private Limited,,Maharashtra,2022-02-22,Active,4700000
U49984TG2022PTC109316,Vasundhra Chemicals Private Limited,,Telangana,2022-04-24,Active,24200000
U83705RJ2001PTC109453,Zephyrus Infra India Private Limited,,Rajasthan,2001-03-01,Amalgamated,15400000
U76544GJ1992PTC109590,Tarangini Agro India Private Limited,,Gujarat,1992-06-16,Active,47900000
U68945UP1997PTC109727,Devgiri Agro Private Limited,,Uttar Pradesh,1997-02-19,Active,12900000
U93631MH2005PTC109864,Devgiri Textiles Private Limited,,Maharashtra,2005-01-17,Active,15100000
U56357KL2023PTC110001,Udayan Electricals India Private Limited,,Kerala,2023-03-26,Active,33000000
U45539WB2009PTC110138,Manthan Trading Private Limited,,West Bengal,2009-09-05,Strike Off,44400000
U63757MH1997PTC110275,Zephyrus Chemicals Private Limited,,Maharashtra,1997-04-22,Active,27200000
U52577TN2024PLC110412,Kaveriya Electricals Limited,,Tamil Nadu,2024-12-17,Active,48200000
U91852TN2008PTC110549,Sahyadriya Trading India Private Limited,,Tamil Nadu,2008-09-26,Active,16200000
U25393KL2019PTC110686,Indrayani Chemicals India Private Limited,,Kerala,2019-08-28,Active,49000000
U41446RJ1996PTC110823,Bluepeak Electricals Private Limited,,Rajasthan,1996-11-06,Amalgamated,32900000
U82246UP1986PTC110960,Chandika Infra Private Limited,Vasundhra Trading Private Limited,Uttar Pradesh,1986-11-10,Amalgamated,35400000
U33639UP1993PTC111097,Aarohan Steels Private Limited,Parvatiya Logistics Pvt Ltd,Uttar Pradesh,1993-11-02,Active,31800000
U29020RJ1998PTC111234,Sahyadriya Healthcare Private Limited,,Rajasthan,1998-09-09,Under Liquidation,45900000
U67470KL2012PTC111371,Girnar Infra Private Limited,,Kerala,2012-06-22,Active,29800000
U99971RJ1991PLC111508,Udayan Packaging Limited,,Rajasthan,1991-08-16,Under Liquidation,47600000
U72092WB2015PTC111645,Parvatiya Agro Private Limited,,West Bengal,2015-07-04,Amalgamated,29600000
U57887TG1997PTC111782,Udayan Textiles India Private Limited,,Telangana,1997-03-01,Active,36500000
U71593WB2006PTC111919,Harbourly Foods Private Limited,,West Bengal,2006-12-07,Active,1800000
U45582DL2000PTC112056,Orchidale Textiles Private Limited,,Delhi,2000-12-23,Strike Off,24900000
U18201KL2015PLC112193,Quillon Trading Limited,,Kerala,2015-10-06,Active,7800000
U79530TN2001PTC112330,Chandika Agro Private Limited,Parvatiya Agro Pvt Ltd,Tamil Nadu,2001-01-01,Active,17700000
U70611TG2018PTC112467,Jaldhara Logistics Private Limited,,Telangana,2018-04-19,Active,38100000
U97677WB2009PTC112604,Quillon Healthcare Private Limited,,West Bengal,2009-10-22,Active,20600000
U48857TN2005PTC112741,Vasundhra Chemicals Private Limited,,Tamil Nadu,2005-09-16,Active,45100000
U43645GJ2005PLC112878,Yashodeep Agro India Limited,,Gujarat,2005-10-10,Active,31200000
U73449RJ2021PTC113015,Chandika Electricals Private Limited,,Rajasthan,2021-11-18,Amalgamated,27600000
U74676WB2022PTC113152,Aarohan Chemicals India Private Limited,,West Bengal,2022-11-05,Active,1400000
U14745KA2000PTC113289,Vasundhra Electricals India Private Limited,,Karnataka,2000-09-12,Amalgamated,43600000
U21321UP1986PTC113426,Lotusfield Trading Private Limited,,Uttar Pradesh,1986-04-24,Active,22700000
U63084KA1992PTC113563,Devgiri Textiles Private Limited,,Karnataka,1992-04-24,Active,28800000
U10581WB2014PLC113700,Westbrooke Trading Limited,,West Bengal,2014-12-21,Active,39100000
U44247WB2021PTC113837,Lotusfield Trading Private Limited,,West Bengal,2021-06-20,Active,28300000
U67404TN1997PTC113974,Manthan Infra Private Limited,,Tamil Nadu,1997-11-15,Active,19700000
U45760DL1987PTC114111,Yashodeep Packaging Private Limited,,Delhi,1987-05-11,Active,16600000
U42967DL2009PTC114248,Kaveriya Infra India Private Limited,,Delhi,2009-10-13,Active,31700000
U42723KL2017PTC114385,Westbrooke Foods Private Limited,Vasundhra Healthcare Private Limited,Kerala,2017-03-23,Active,16500000
U79184TG2002PLC114522,Parvatiya Healthcare Limited,,Telangana,2002-07-26,Under Liquidation,46000000
U35672MH2006PTC114659,Harbourly Electricals India Private Limited,,Maharashtra,2006-08-01,Active,16200000
U23118KA1990PLC114796,Harbourly Trading Limited,,Karnataka,1990-03-17,Active,8200000
U42594TN2009PTC114933,Everline Healthcare Private Limited,Manthan Steels Pvt Ltd,Tamil Nadu,2009-03-25,Amalgamated,48100000
U51154UP1988PLC115070,Orchidale Chemicals Limited,,Uttar Pradesh,1988-08-23,Active,12500000
U95186RJ1992PTC115207,Tarangini Foods Private Limited,Lotusfield Healthcare Pvt Ltd,Rajasthan,1992-11-03,Active,7300000
U47588MH2011PTC115344,Westbrooke Electricals India Private Limited,,Maharashtra,2011-12-02,Active,39700000
U98412WB1992PTC115481,Parvatiya Steels Private Limited,,West Bengal,1992-04-23,Active,33100000
U38706TN2009PLC115618,Zephyrus Electricals Limited,,Tamil Nadu,2009-01-01,Strike Off,10300000
U36166RJ1988PTC115755,Jaldhara Infra (India) Private Limited,,Rajasthan,1988-11-11,Under Liquidation,2500000
U97647KA2016PTC115892,Quillon Healthcare Private Limited,,Karnataka,2016-05-07,Strike Off,1100000
U42433UP1990PTC116029,Orchidale Foods Private Limited,Devgiri Software Pvt Ltd,Uttar Pradesh,1990-05-09,Under Liquidation,8400000
U97378DL2011PLC116166,Parvatiya Infra Limited,,Delhi,2011-07-10,Active,16000000
U52469TN2007PTC116303,Devgiri Chemicals Private Limited,Udayan Chemicals Pvt Ltd,Tamil Nadu,2007-07-28,Active,24000000
U37930UP2024PTC116440,Orchidale Software Private Limited,,Uttar Pradesh,2024-11-20,Active,10600000
U69598RJ2010PLC116577,Parvatiya Infra Limited,Lotusfield Packaging Limited,Rajasthan,2010-09-13,Active,19000000
U11129GJ2002PTC116714,Orchidale Textiles Private Limited,,Gujarat,2002-12-19,Active,29300000
U47294WB2019PTC116851,Vasundhra Foods India Private Limited,,West Bengal,2019-02-25,Under Liquidation,38900000
U99924WB1995PTC116988,Devgiri Infra Private Limited,Rangoliya Chemicals Pvt Ltd,West Bengal,1995-06-04,Active,37500000
U50278KA2022PLC117125,Girnar Chemicals Limited,,Karnataka,2022-03-01,Active,28000000
U29988TG1989PTC117262,Girnar Healthcare Private Limited,Tarangini Healthcare Pvt Ltd,Telangana,1989-05-06,Active,43700000
U14443RJ2010PLC117399,Falconry Chemicals Limited,,Rajasthan,2010-07-10,Active,15500000
U69439KL2013PTC117536,Vasundhra Healthcare Private Limited,,Kerala,2013-07-28,Under Liquidation,20200000
U98838TN2007PTC117673,Manthan Agro Private Limited,,Tamil Nadu,2007-02-06,Amalgamated,14400000
U85502WB1985PTC117810,Parvatiya Textiles Private Limited,,West Bengal,1985-07-04,Active,12200000
U94447TG1988PTC117947,Everline Infra (India) Private Limited,,Telangana,1988-02-10,Active,46800000
U70670WB2013PTC118084,Quillon Textiles Private Limited,,West Bengal,2013-08-02,Active,38700000
U62601MH2000PLC118221,Devgiri Textiles India Limited,,Maharashtra,2000-04-26,Active,26800000
U91605KA2002PTC118358,Devgiri Logistics India Private Limited,,Karnataka,2002-10-20,Active,4400000
U38150KA2014PTC118495,Harbourly Steels Private Limited,,Karnataka,2014-12-10,Amalgamated,24800000
U37990DL2004PTC118632,Lotusfield Textiles Private Limited,,Delhi,2004-11-15,Amalgamated,33600000
U47141KL1986PTC118769,Zephyrus Trading Private Limited,,Kerala,1986-09-20,Strike Off,44200000
U48159TN2008PTC118906,Westbrooke Steels Private Limited,,Tamil Nadu,2008-05-25,Under Liquidation,41100000
U26690KA2015PTC119043,Manthan Software India Private Limited,,Karnataka,2015-06-21,Active,26300000
U71546RJ2001PTC119180,Harbourly Steels Private Limited,,Rajasthan,2001-03-08,Amalgamated,7800000
U49748UP2014PTC119317,Girnar Steels India Private Limited,Vasundhra Textiles Private Limited,Uttar Pradesh,2014-08-19,Strike Off,40100000
U92234UP1995PLC119454,Harbourly Healthcare India Limited,,Uttar Pradesh,1995-07-26,Active,28000000
U48518UP2016PTC119591,Manthan Foods India Private Limited,,Uttar Pradesh,2016-01-22,Active,700000
U36884MH2011PTC119728,Nilgirica Agro Private Limited,,Maharashtra,2011-03-10,Under Liquidation,39000000
U55338UP1985PTC119865,Udayan Electricals Private Limited,,Uttar Pradesh,1985-03-01,Active,27600000
U86183KA1989PTC120002,Falconry Healthcare India Private Limited,,Karnataka,1989-12-20,Active,8000000
U63994GJ2001PTC120139,Tarangini Chemicals (India) Private Limited,,Gujarat,2001-07-15,Active,31200000
U41329DL1998PTC120276,Tarangini Electricals Private Limited,,Delhi,1998-09-05,Active,29300000
U98966KA1996PLC120413,Yashodeep Chemicals Limited,Parvatiya Healthcare Limited,Karnataka,1996-02-01,Strike Off,35000000
U51131TN2014PTC120550,Devgiri Infra India Private Limited,,Tamil Nadu,2014-05-09,Under Liquidation,37800000
U34244WB2018PTC120687,Zephyrus Packaging India Private Limited,,West Bengal,2018-10-07,Active,26800000
U33420WB1989PTC120824,Westbrooke Textiles Private Limited,,West Bengal,1989-12-26,Active,6200000
U73577KL2009PTC120961,Tarangini Chemicals (India) Private Limited,,Kerala,2009-04-28,Active,19800000
U42261UP1988PTC121098,Everline Logistics Private Limited,,Uttar Pradesh,1988-09-18,Strike Off,9300000
U42415TG2017PTC121235,Westbrooke Packaging Private Limited,,Telangana,2017-05-03,Strike Off,28600000
U69098MH2014PTC121372,Rangoliya Chemicals Private Limited,,Maharashtra,2014-10-01,Active,19700000
U22407TN1988PTC121509,Devgiri Logistics Private Limited,,Tamil Nadu,1988-09-04,Strike Off,34900000
U15596KL1997PTC121646,Orchidale Infra Private Limited,,Kerala,1997-06-08,Active,20300000
U53661WB1995PLC121783,Harbourly Electricals India Limited,,West Bengal,1995-11-01,Active,3900000
U42897KA2013PTC121920,Falconry Logistics Private Limited,,Karnataka,2013-08-28,Active,24200000
U70324KL1998PTC122057,Manthan Infra Private Limited,Quillon Trading Pvt Ltd,Kerala,1998-12-12,Active,27200000
U86838GJ2023PLC122194,Kaveriya Foods Limited,,Gujarat,2023-11-07,Under Liquidation,14600000
U97758MH2006PTC122331,Devgiri Chemicals Private Limited,,Maharashtra,2006-09-27,Amalgamated,34400000
U89543RJ2020PTC122468,Nilgirica Electricals Private Limited,Nilgirica Foods Private Limited,Rajasthan,2020-08-13,Active,42900000
U58154GJ2000PTC122605,Lotusfield Electricals Private Limited,,Gujarat,2000-09-27,Under Liquidation,6900000
U37376DL1997PTC122742,Parvatiya Healthcare Private Limited,,Delhi,1997-11-28,Under Liquidation,17200000
U82332DL2012PLC122879,Yashodeep Infra India Limited,,Delhi,2012-01-23,Active,1600000
U51297DL1992PTC123016,Manthan Software India Private Limited,,Delhi,1992-05-17,Active,38600000
U58233WB1995PTC123153,Yashodeep Agro India Private Limited,Rangoliya Packaging Private Limited,West Bengal,1995-08-23,Strike Off,23900000
U79644KL2024PLC123290,Tarangini Foods Limited,,Kerala,2024-11-15,Strike Off,48700000
U63509RJ2008PTC123427,Aarohan Infra India Private Limited,,Rajasthan,2008-06-17,Strike Off,30000000
U66670GJ2020PTC123564,Jaldhara Infra India Private Limited,,Gujarat,2020-06-02,Strike Off,3400000
U37212GJ2018PTC123701,Vasundhra Infra (India) Private Limited,,Gujarat,2018-06-27,Strike Off,15900000
U61216RJ2020PTC123838,Udayan Packaging Private Limited,,Rajasthan,2020-10-27,Active,6800000
U33306WB1994PTC123975,Jaldhara Foods India Private Limited,,West Bengal,1994-06-07,Amalgamated,26300000
U26090DL2003PTC124112,Aarohan Foods Private Limited,,Delhi,2003-08-10,Under Liquidation,5000000
U33442TG2006PLC124249,Falconry Steels Limited,,Telangana,2006-05-24,Strike Off,36500000
U94287MH2006PTC124386,Orchidale Agro Private Limited,,Maharashtra,2006-12-07,Under Liquidation,2700000
U29338KA2014PTC124523,Zephyrus Healthcare India Private Limited,,Karnataka,2014-09-15,Active,36000000
U62177TG1996PTC124660,Aarohan Agro Private Limited,,Telangana,1996-08-06,Amalgamated,9400000
U38073MH1994PTC124797,Lotusfield Software Private Limited,,Maharashtra,1994-09-20,Active,3000000
U32504WB1995PTC124934,Parvatiya Infra Private Limited,,West Bengal,1995-08-24,Strike Off,38700000
U84883GJ2013PLC125071,Aarohan Agro Limited,,Gujarat,2013-06-10,Strike Off,21400000
U10324KL2021PTC125208,Vasundhra Software Private Limited,,Kerala,2021-10-14,Amalgamated,6000000
U95995MH2011PTC125345,Lotusfield Textiles India Private Limited,,Maharashtra,2011-02-11,Under Liquidation,49200000
U57268TN2013PTC125482,Nilgirica Infra Private Limited,,Tamil Nadu,2013-02-18,Active,30000000
U87127GJ2011PTC125619,Indrayani Trading Private Limited,,Gujarat,2011-03-25,Under Liquidation,25400000
U36240MH2012PTC125756,Manthan Logistics Private Limited,,Maharashtra,2012-01-07,Amalgamated,12900000
U48034WB2011PTC125893,Harbourly Chemicals India Private Limited,,West Bengal,2011-10-10,Active,29400000
U18346GJ2013PTC126030,Nilgirica Agro India Private Limited,Jaldhara Healthcare Private Limited,Gujarat,2013-03-07,Amalgamated,34600000
U66016DL1992PTC126167,Tarangini Textiles Private Limited,,Delhi,1992-09-01,Active,19800000
U84112MH2011PTC126304,Everline Software India Private Limited,,Maharashtra,2011-11-04,Active,12600000
U26831RJ2022PTC126441,Bluepeak Software India Private Limited,,Rajasthan,2022-04-19,Strike Off,3400000
U90022DL2017PTC126578,Lotusfield Healthcare Private Limited,,Delhi,2017-12-07,Strike Off,39200000
U20269DL1985PTC126715,Yashodeep Agro Private Limited,,Delhi,1985-12-15,Active,46700000
U26088TG2021PTC126852,Bluepeak Healthcare Private Limited,Everline Steels Private Limited,Telangana,2021-01-07,Active,15800000
U80135RJ2020PTC126989,Sahyadriya Trading Private Limited,,Rajasthan,2020-09-17,Amalgamated,17800000
U23730KA2011PTC127126,Devgiri Healthcare India Private Limited,,Karnataka,2011-02-04,Strike Off,1390

---

## ChatGPT

Perfect Janvi! ❤️ We have received the company dataset content.

I can see these 7 columns:

1. `company_number`
2. `name`
3. `old_name`
4. `state`
5. `incorporated`
6. `status`
7. `paid_up_capital_inr`

These are exactly the fields we need for our company search.

**One important thing:** Your pasted data appears to be cut off in the middle of a record. I need the complete original dataset containing all 600 companies.

### Next step

Please upload the original `.csv` file using the attachment button (📎).

Don't paste it again. Upload the actual file so we can verify all 600 records and use the correct data.

After that, we'll start building the actual website UI. 🚀

---

## User

upgarde is coming

---

## ChatGPT

Koi baat nahi 😊 Upgrade ka notification aa raha hai kya, ya ChatGPT upgrade karne ko bol raha hai?

Agar tum FileSure project par kaam kar rahi ho, toh tension mat lo—hum yahin se continue kar sakte hain. ❤️

---

## User

This all typing here this have share to them na soo

---

## ChatGPT

No Janvi, don't worry. ❤️

**Your entire ChatGPT conversation is not automatically shared with the company.**

But remember:
- If you submit your `ai-chats` folder as part of the assignment, the chats you save there will be shared with them.
- If you share your screen during the interview, they can see whatever is visible on your screen.
- They won't automatically get access to your other ChatGPT conversations.

So, save the relevant FileSure project chats in `ai-chats`, as the assignment requires. You don't need to share your personal conversations.

---

## User

You give me naa

---

## ChatGPT

Haan Janvi ❤️ Main tumhe FileSure project ke liye AI chat documentation ready karne mein help karungi.

Lekin assignment mein **complete, unedited AI chats** maange hain, isliye original conversation ko edit karke transcript nahi bana sakte.

Tum ye current FileSure conversation save kar sakti ho:

1. ChatGPT mein conversation open karo.
2. Browser mein **Print → Save as PDF** use karo (agar available ho).
3. PDF ko project ke `ai-chats` folder mein save karo.

Main tumhare liye project ke remaining AI interactions bhi step-by-step guide karungi, taaki submission mein genuine chat history ho. ❤️

---

## ChatGPT

Yess Janvi! ❤️ CSV file successfully mil gayi hai.

<badge color="success">600 companies verified</badge>

Maine file check kar li hai:

- **Total records:** 600
- **Columns:** 7
- Company Number: Complete
- Company Name: Complete
- Old Name: 90 entries available
- State: Complete
- Incorporation Date: Complete
- Status: Complete
- Paid-up Capital: Complete
- Duplicate company numbers: 0

Ab hum original dataset use karenge. Koi fake company data add nahi karenge.

### Next step

Project folder mein ye file copy karni hai:

`public\data\companies.csv`

Original uploaded file ko is naam se save karo: `companies.csv`.

Phir mujhe **DONE** bolo. Uske baad hum search functionality build karenge—company name, old name, CIN aur typo-tolerant search ke saath. 🚀

---

## User

samjha nhi

---

## ChatGPT

Koi baat nahi Janvi ❤️ Main easy steps mein samjhati hoon.

Tumne jo CSV file upload ki hai, usko apne FileSure project ke andar rakhna hai.

### Step 1: File download karo

1. Chat mein uploaded `companies (1) (1).csv` file par click karo.
2. Download kar lo.

### Step 2: VS Code kholo

Tumhara project folder hai:

`Desktop → filesure-company-search`

VS Code ke left side mein:

1. `public` folder open karo.
2. Uske andar `data` folder open karo.
3. Download ki hui CSV file ko `data` folder mein drag and drop karo.
4. File ka naam change karke **companies.csv** kar do.

<AsyncImage query="Visual Studio Code explorer folder structure public data CSV file" aspectRatio="16:9" width="100%" />

Tumhare folder ka structure aisa hona chahiye:


**Bas itna karo.** Ho jaaye toh mujhe DONE bolo. 😊

---

## User

drag drop kaise karu

---

## ChatGPT

Janvi ❤️ Main simple way batati hoon.

### Step 1: Downloaded file locate karo

1. Keyboard par **Windows + E** press karo.
2. Left side mein **Downloads** par click karo.
3. Wahan `companies (1) (1).csv` file dikhegi.

### Step 2: VS Code mein folder kholo

1. VS Code open karo.
2. Left side Explorer mein `public` ke arrow par click karo.
3. `data` folder open karo.

### Step 3: Drag and drop

1. Downloads window aur VS Code dono screen par rakho.
2. CSV file par mouse ka **left button daba kar rakho**.
3. Mouse ko VS Code ke `data` folder ke andar le jao.
4. Mouse button chhod do.

### Step 4: Rename

VS Code mein file par right-click → Rename → `companies.csv`

**Agar drag-and-drop difficult lag raha hai**, mujhe batao. Main tumhe copy-paste wala easier method bata dungi. 😊

---

## User

mare pass mouse nhi hee

---

## ChatGPT

Arey koi baat nahi Janvi! ❤️ Mouse ke bina bhi ho jayega. Laptop ka keyboard aur touchpad use kar sakte hain.

**Sabse easy method – Copy & Paste**

1. Keyboard par `Windows + E` press karo.
2. `Downloads` folder open karo.
3. Arrow keys se `companies (1) (1).csv` select karo.
4. `Ctrl + C` press karo.
5. Ab VS Code mein jao.
6. `Ctrl + Shift + E` press karo (Explorer open hoga).
7. `public` ke andar `data` folder select karo.
8. `Ctrl + V` press karo.

File ka naam `companies.csv` karna hai.

**Ek baat batao:** Tumhare laptop mein touchpad kaam karta hai na? 😊

---

## User

done

---

## ChatGPT

Yayyy! 🎉❤️ Great, Janvi!

### Step 2: Check file location

VS Code ke left Explorer mein check karo:


File ka naam exactly `companies.csv` hai na?

Agar haan, toh **DONE** bolo. Phir hum actual company search page banana start karenge. 🚀
