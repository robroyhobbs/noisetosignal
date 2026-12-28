import type { NoiseWeek, Dilemma, BenchmarkStage, NoiseSource } from "./types";

export const weeks: NoiseWeek[] = [
  {
    weekOf: "2026-12-28",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "PitchBook's year-end charts treated AI's 71% share of deal value as the market. Founders needed Shoffr's frozen cap table and the customer keys PromptLayer told people to revoke.",
    signal: [
      {
        id: "s23-1",
        title: "What went wrong at Shoffr? Co-founder Vikas Bardia speaks out",
        url: "https://yourstory.com/2026/12/what-went-wrong-at-shoffr-co-founder-vikas-bardia-speaks-out",
        source: "YourStory",
        whyItMatters:
          "Shoffr closed Delhi on December 1 and Bengaluru on December 6. Co-founder Vikas Bardia said the company ran short of working capital and could not raise fresh equity. It had been trying to raise since July, including at a valuation below the roughly Rs 100 crore from its March 2024 customer round, which brought in $1.1 million from 115 customers. Third shareholder Pranath Sisodiya filed at the National Company Law Tribunal in Bengaluru. The tribunal ordered the existing shareholding pattern kept until further orders. Bardia said investors then declined to participate. By the end of November the company was running 40-50% of its fleet. If a shareholder case is open, put it in the first investor meeting and confirm whether a court order blocks a new share issue.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s23-2",
        title: "Plaud denies it has fully left China, days after revealing a $73M round",
        url: "https://thenextweb.com/news/plaud-china-exit-denial-73m-series-a-ai-recorder",
        source: "The Next Web",
        whyItMatters:
          "Nathan Xu told Inc. on December 21 that Plaud raised a $73 million Series A from investors including Vertex Ventures and Carbide Ventures, at a valuation above $1 billion. Chinese site Leiphone then reported that more than 40 staff on the China business were told in a five-minute meeting that the company would leave the market, and that layoff talks had begun. Plaud confirmed \"strategic adjustments\" and said official mainland stores remain open. Raymond Sun said news of a full exit \"does not match current facts.\" The company has not explained what the adjustments involve. If you cut a market after a round, say who is leaving and what customers still get.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s23-3",
        title: "PromptLayer is closing",
        url: "https://promptlayer.com",
        source: "PromptLayer",
        whyItMatters:
          "On December 22 PromptLayer said it is closing and that the dashboard and API will stay offline. Its incident report says an attacker got into production on December 18, most likely through a custom provider integration, and used an over-permissioned service account to reach database credentials and the encryption key for stored customer API keys. On December 19 a compromised GitHub token let the attacker copy the production database. PromptLayer confirmed decryption of OpenAI and Anthropic keys and treats all stored provider credentials as compromised. One recovered copy showed queries returning 50,000 user records, 50,000 workspace records, and 50,000 organization records. If customers store provider keys with you, keep the encryption key off the account that can read the database, and turn on object-level storage logs before you need them.",
        category: "product",
        position: 3,
      },
      {
        id: "s23-4",
        title:
          "Nano-X Announces Wind-Down of Core Business Operations, CEO Departure and Additional Cash Preservation Measures",
        url: "https://www.globenewswire.com/news-release/2026/12/23/3426698/0/en/nano-x-announces-wind-down-of-core-business-operations-ceo-departure-and-additional-cash-preservation-measures.html",
        source: "Nano-X Imaging",
        whyItMatters:
          "On December 23 Nano-X said its board approved winding down Nanox.ARC and OEM work and cutting corporate and headquarters functions. The plan includes terminating a substantial majority of employees tied to those activities, including the majority of the executive management team. CEO Erez Meltzer resigned on December 20 and stays until July 15, 2027, or until a successor is named. The board is exploring a sale of some or all of the core business. The company said the wind-down is not contingent on a deal. USARAD continues. If commercial adoption lags the cash plan, decide what to shut before the cash runs out, and who stays to run what remains.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s23-5",
        title: "Visualizing VC's historic, AI-fueled year—one deal at a time",
        url: "https://pitchbook.com/news/articles/visualizing-vcs-historic-ai-fueled-year-one-deal-at-a-time",
        source: "PitchBook",
        whyItMatters:
          "PitchBook counted 38,977 venture deals globally in 2026, through December 21. AI companies took 71.0% of disclosed deal value. Five deals, OpenAI, two Anthropic rounds, SpaceXAI, and Waymo, made up 28.3%. The top 99 deals, 0.25% of the count, took half of disclosed dollars. San Francisco AI companies raised $301.7 billion, 47.5% of disclosed AI deal value. This is the denominator. A year-end total is a poor comp for a live round. Price off deals at your stage that actually closed.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n23-1",
        title: "AI took 71% of venture dollars. Raise now.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Five deals made up 28.3% of disclosed value. The post treated the AI share as a market for every seed round.",
      },
      {
        id: "n23-2",
        title: "Plaud left China. Hardware is dead.",
        url: "#",
        source: "Twitter/X",
        offense:
          "Plaud said mainland stores remain open and denied a full exit. The post skipped the company's statement.",
      },
      {
        id: "n23-3",
        title: "PromptLayer closed. Never store API keys.",
        url: "#",
        source: "Substack",
        offense:
          "The incident was an over-permissioned service account and a stolen GitHub token. The post turned that failure into a ban on storing keys at all.",
      },
    ],
  },

  {
    weekOf: "2026-12-21",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "Ramp's $78 billion round and Deel's party-emoji launch filled the feed. Founders needed the Seed median next to the $100 million top decile, the severance on Vanta's cut after $400 million of ARR, and the Character.AI conversations a buyer cannot take.",
    signal: [
      {
        id: "s22-1",
        title:
          "Down Rounds Fell to Lowest Rate Since 2022, but Gains Not Shared Evenly – Venture Beacon Q3 2026",
        url: "https://www.fenwick.com/insights/publications/down-rounds-fell-lowest-rate-2022-gains-not-shared-evenly-venture-beacon-q3",
        source: "Fenwick",
        whyItMatters:
          "Fenwick's Q3 2026 Venture Beacon, built on Carta data, says down rounds were 11.5% of Seed and Series A priced rounds, down from 16.5% a year earlier, and 11.7% of Series B+ rounds, down from 19.6%. Median pre-money valuations reached $20 million at Seed and $64 million at Series A. On a post-money basis the Seed median was $25 million and the 90th percentile was $100 million. At Series A the post-money median was $80 million and the 90th percentile was $300 million. Median time from Seed to Series A was 707 days, about 23 months, still above the 582 days of 2020. Greater-than-1x liquidation preferences appeared in 4.3% of priced rounds, cumulative dividends in 4.8%, and participating preferred in 8.6%. AI companies took 54.6% of venture dollars. Price a live round off the median for your stage. Keep runway for the Seed-to-A gap. A $100 million Seed post-money is the 90th percentile.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s22-2",
        title: "Changes to Vanta's team",
        url: "https://www.vanta.com/resources/changes-to-vantas-team",
        source: "Vanta",
        whyItMatters:
          "Christina Cacioppo wrote that Vanta is reducing the team by about 16% after crossing $400mm in ARR, seven months after crossing $300mm. She said headcount doubled and the company ended up with overlapping teams and roles across GTM, G&A and EPD, and that more people stopped meaning more revenue. Departing employees get transition pay starting at 12 weeks of base pay plus one additional week for every year at Vanta, six months of healthcare costs, and a waived one-year vesting cliff for people who have been there less than a year. She wrote that she has \"chosen to cut past the point of comfort\" and that Vanta is not lowering its revenue goals. If headcount doubled and revenue per person fell, put the severance and the revenue goal in the note with the cut.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s22-3",
        title:
          "Judge Approves Character.AI Sale After Bonta, AGs Resolve Privacy Concerns",
        url: "https://www.kqed.org/news/12114814/judge-approves-character-ai-sale-after-bonta-ags-resolve-privacy-concerns",
        source: "KQED",
        whyItMatters:
          "A Delaware bankruptcy judge approved the sale of Character.AI's platform. California Attorney General Rob Bonta and 48 other attorneys general then reached an agreement with buyer Smirks and Pangs Acquisition LLC. The deal prohibits transferring data from users known to be under 18, requires each user to opt in before private conversations transfer, and bars transfer of conversations with chatbots that presented themselves as therapists, doctors, lawyers, or other licensed professionals. Character.AI said accounts and data of under-18 users will not transfer and the under-18 experience will wind down. Disney's separate transaction is a $20 million license of certain intellectual property. If the product stores private user conversations, write down which records a buyer can take and which ones stay behind.",
        category: "product",
        position: 3,
      },
      {
        id: "s22-4",
        title:
          "‘You’re fired as a service’: $17.3 billion HR company apologizes for party emoji as it rolls out layoffs as a service",
        url: "https://fortune.com/2026/12/17/deel-termination-service-layoffs-as-a-service-backlash-party-emoji/",
        source: "Fortune",
        whyItMatters:
          "Deel CEO Alex Bouaziz launched Deel Termination Service on X with \"Big day at Deel\" and a party emoji, then said the emoji was a mistake. The product is for employer-of-record customers. The employer still pays notice, statutory severance, and other government-mandated costs. Deel covers negotiated settlements, litigation costs, and legal fees up to $75,000 per employee, for an annual fee of 5% of each enrolled worker's gross salary. For workers already on the payroll, coverage starts three months after enrollment. Mass terminations are handled case by case. If you hire abroad through an employer of record, price a firing before you need one, and have someone other than the CEO read the launch post.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s22-5",
        title: "AI dating app Sitch is shutting down after raising millions",
        url: "https://www.businessinsider.com/ai-matchmaking-dating-app-sitch-shutting-down-a16z-2026-12",
        source: "Business Insider",
        whyItMatters:
          "Sitch told users it would shut down at the end of the year: \"After 2 years of helping people meet, we've made the hard decision to close Sitch.\" Business Insider previously reported that the startup raised $9 million. The site listed more than 35,000 members across New York, San Francisco, Los Angeles, Chicago, and Austin. Until it recently switched to a free model, the app cost users $90 for three matches. It now directs users to another matchmaking app, Juno. Cofounder Nandini Mullaji left in February, and the company trimmed staff earlier this year. Name the closing date and where members go before the last week.",
        category: "product",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n22-1",
        title: "Ramp hit $78 billion. Reprice your Series A this week.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Ramp expects to end 2026 above $2.5 billion in annualized revenue, on its third raise this year. The post used that valuation as a target for a company that has not closed a Series A.",
      },
      {
        id: "n22-2",
        title: "Down rounds fell to 11.5%. Seed is easy again.",
        url: "#",
        source: "Twitter/X",
        offense:
          "Fenwick put the Seed post-money median at $25 million and the 90th percentile at $100 million. The post quoted the down-round rate and left out the spread.",
      },
      {
        id: "n22-3",
        title: "Deel launched firing as a service. Five leadership lessons.",
        url: "#",
        source: "Substack",
        offense:
          "The launch post opened with a party emoji. The thread turned the apology into a carousel.",
      },
    ],
  },

  {
    weekOf: "2026-12-14",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "Exa's jump to $7 billion and Mecka's round two months after its last one filled the feed. Founders needed the new preferred veto on an acquihire, the severance on a cut taken while the business is growing, and a deck label for whether ARR is revenue under contract.",
    signal: [
      {
        id: "s21-1",
        title:
          "Resetting 'Market': Key Investor and Company Takeaways from the NVCA's Year-End 2026 Model Document Updates",
        url: "https://www.thompsoncoburn.com/insights/resetting-market-key-investor-and-company-takeaways-from-the-nvcas-year-end-2026-model-document-updates/",
        source: "Thompson Coburn",
        whyItMatters:
          "The NVCA's December 2026 models are the draft most priced rounds start from. An acquihire, a license or transfer of company IP or assets to a buyer that hires the senior executives at the same time, now requires preferred stockholder approval and cannot be approved by the board alone. The charter also adds consent, unless the Requisite Directors approve, for changing an executive's reporting relationship. The model term sheet, updated in December 2026, is largely consistent with these documents. Before you sign, mark which vetoes you will give, and check the new AI and privacy representations against your disclosure schedule.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s21-2",
        title: "An Update on December 2026 Organizational Changes",
        url: "https://newsroom.spotify.com/2026-12-09/an-update-on-december-2026-organizational-changes/",
        source: "Spotify",
        whyItMatters:
          "Co-CEOs Alex Norström and Gustav Söderström told employees the company is cutting approximately 5% of the workforce, around 400 people. They wrote that the business is strong, and that the strength is why they are acting now. Proposed changes in some countries, subject to workers council consultation, may affect around 250 roles in 2027. Those leaving keep regular pay through year-end, then severance averaging seven months. Teams will concentrate in Stockholm, London, São Paulo, New York, Singapore, and Los Angeles. Spotify is proposing to close the Netherlands office and reduce its engineering footprint in Germany, and it is updating Work From Anywhere. Ad-supported revenue rose 9% in the third quarter, three times the rate of each of the first two quarters of 2026. If you cut while revenue is still growing, put the percentage and the severance in the note, and say which offices close and which cuts are still a proposal.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s21-3",
        title:
          "A crypto wunderkind raised $35M from a16z, Thrive to solve AI's fundamental cybersecurity problem",
        url: "https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/",
        source: "TechCrunch",
        whyItMatters:
          "Formal raised a $35 million Series A led by Andreessen Horowitz, with Thrive Capital, Y Combinator, and Definition Capital. Founder Mokhtar Bacha says total funding is about $40 million. Customers install a client and a programmable proxy between agents and the systems they can reach. The proxy sets which systems an agent can open, what it can do, and where it can send data, even when the app behind it allows more. Bacha: \"a process, a system, an identity should only have access to what it needs to perform its job.\" He says agents inherit broad permissions and \"can perform thousands of actions at a speed.\" The company says customers include Cursor, Notion, Decagon, Lovable, Granola, Asana, and Mercury. Formal has 23 employees and will use the round to hire and open an office in New York. If you let an agent into a customer's systems, write that policy before the integration ships.",
        category: "product",
        position: 3,
      },
      {
        id: "s21-4",
        title:
          "Blaize Launches Blaize Shift, a Company-Wide Program to Strengthen Operations and Build the Foundation for Sustainable Growth in Edge AI",
        url: "https://www.blaize.com/press/blaize-launches-blaize-shift-a-company-wide-program-to-strengthen-operations-and-build-the-foundation-for-sustainable-growth-in-edge-ai/",
        source: "Blaize",
        whyItMatters:
          "The board approved Blaize Shift under interim CEO and CFO Martin Costas. The company says fourth-quarter orders from customers outside China total more than $4 million, and that recent cuts have already produced about $18 million in annualized personnel-cost savings, a reduction of more than 50% from the personnel-cost run rate before the third quarter of 2026. Headcount \"has been reduced by more than approximately 60%.\" Specifications for the next chip are final. Production timing depends on financing the company says it is still evaluating, on acceptable terms. If you step in as interim CEO, publish the orders and the cut in the same note as the financing you do not have yet.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s21-5",
        title:
          "AI fintech Rogo hits $3.75B valuation 8 months after its last mega-raise",
        url: "https://techcrunch.com/2026/12/10/ai-fintech-rogo-hits-3-75b-valuation-8-months-after-its-last-mega-raise/",
        source: "TechCrunch",
        whyItMatters:
          "Rogo raised a $400 million Series E at a $3.75 billion valuation, co-led by Bessemer Venture Partners and General Catalyst, after a $160 million Series C announced in April that reportedly valued it at $2 billion. The company says ARR has passed $100 million, up nearly 6x since January, across more than 500 firms. Keith Rabois posted: \"29/30 of the world's top banks are customers. And this is real ARR:).\" TechCrunch says he means revenue under contract. A run rate annualizes a month, a quarter, or sometimes a single day, and calls the result ARR. This is the denominator. In the deck, say which figure you are using.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n21-1",
        title: "Exa hit $7B. Your seed round should clear a billion by spring.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Exa raised $500 million at $7 billion after Menlo said it had passed $100 million of ARR. The post's lesson was to copy the price.",
      },
      {
        id: "n21-2",
        title: "Mecka is on track for $300M ARR. Book it.",
        url: "#",
        source: "Twitter/X",
        offense:
          "Mecka said it had passed $100 million in annualized run-rate revenue and was \"on track to hit $300M by year-end\" in terms of ARR. The post treated the year-end line as cash already in.",
      },
      {
        id: "n21-3",
        title: "Spotify cut 400 people. Here are 8 lessons from my Wrapped.",
        url: "#",
        source: "Substack",
        offense:
          "The co-CEOs published the percentage, seven months of average severance, and the offices they propose to close. The post had a listening persona.",
      },
    ],
  },

  {
    weekOf: "2026-12-07",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "Cognition's $78 billion round, Jeff Dean's $1.2 billion seed, and Jensen Huang's Senate hearing filled the feed. Founders needed to know how a two-price round works, what customers are owed when a product shuts down, and how to state what their product can't do.",
    signal: [
      {
        id: "s20-1",
        title: "Tiger Global in talks to back India's BharatPe at a steep valuation cut",
        url: "https://techcrunch.com/2026/12/02/tiger-global-in-talks-to-back-indias-bharatpe-at-a-steep-valuation-cut/",
        source: "TechCrunch",
        whyItMatters:
          "BharatPe is discussing a round of around $100 million that would value it at over $900 million for existing investors, including Tiger Global, and around $1.5 billion for new ones. Its 2021 peak was $2.85 billion. The company spent three years rebuilding after a co-founder dispute: it cleaned up its merchant base, and operating revenue grew 11% to about $200 million with adjusted EBITDA of about $15.7 million. A two-price round lets new money in at a headline number while insiders take the markdown. If your next round comes in below the last one, ask how each price affects your option pool, anti-dilution terms, and employee morale before you sign.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s20-2",
        title: "Vibe-coding startup Anything shuts down its AI app builder a year after reaching $100M valuation",
        url: "https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/",
        source: "TechCrunch",
        whyItMatters:
          "Anything raised $11 million at a $100 million valuation, spent $2 million on the Anything.com domain, and had its app pulled from the App Store twice by Apple. It now disables its editor December 11, stops hosting January 4, and deletes customer code and databases after March 4, pointing users to Replit. Its agent product, Skydive, is winding down on the same January date. If customers run production apps on you, write the shutdown terms now: notice period, export format, and who you will send them to.",
        category: "product",
        position: 2,
      },
      {
        id: "s20-3",
        title: "Vibe-coding startups look to advertising for growth, but spam risks loom",
        url: "https://techcrunch.com/2026/12/03/vibe-coding-startups-look-to-advertising-for-growth-but-spam-risks-loom/",
        source: "TechCrunch",
        whyItMatters:
          "Emergent launched an agent that creates and runs Google Ads campaigns, weeks after Replit added the same feature. Emergent plans to charge for campaigns and for the AI tokens its agents use, but is still burning cash. Its February figure of a $100 million run rate drew scrutiny because it annualized recent usage-based spending; CEO Mukund Jha says it reflects cash collected. Ad fraud researcher Augustine Fou: \"When you automate the buying with no new or improved signals, you're simply automating the waste of money.\" Before adding a second revenue line, check that it improves retention, and label usage revenue as usage when you report ARR.",
        category: "product",
        position: 3,
      },
      {
        id: "s20-4",
        title: "Pangram CEO says we should 'not pretend' its AI detector is 'infallible'",
        url: "https://techcrunch.com/2026/12/06/pangram-ceo-says-we-should-not-pretend-its-ai-detector-is-infallible/",
        source: "TechCrunch",
        whyItMatters:
          "After Eric S. Raymond called Pangram \"a scam\" on X, CEO Max Spero replied in public: the company is confident that fully human text scores 100% human, but fully AI text may not score 100% AI, and mixed text has \"a lot of room to improve.\" He asked people to send cases they think Pangram got wrong. Pangram had just announced a $50 million round led by Andreessen Horowitz, and Substack integrated it this summer. When customers use your product for high-stakes calls, publish where it fails before a critic does it for you.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s20-5",
        title: "Cognition reaches $78B valuation just 3 months after hitting $48B",
        url: "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/",
        source: "TechCrunch",
        whyItMatters:
          "Cognition, maker of the coding agent Devin, raised over $3 billion at $78 billion, three months after raising $2 billion at $48 billion. In May it raised $1 billion at $26 billion. It says annualized run rate grew from nearly $900 million in September to more than $1.4 billion. This is the denominator. Investors are pricing revenue growth measured in months, and most companies will be compared against outliers like this one. Show your own growth by quarter and keep the comparison to companies at your stage.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n20-1",
        title: "Cognition went from $26B to $78B since May. Here's how to 3x your valuation.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Step one was reaching $1.4 billion in run rate. The post skipped step one.",
      },
      {
        id: "n20-2",
        title: "A $1.2B seed round means seed is dead",
        url: "#",
        source: "Twitter/X",
        offense:
          "One round, for Jeff Dean's new startup, was used to declare a stage of financing over.",
      },
      {
        id: "n20-3",
        title: "What Jensen Huang's Senate hearing teaches founders about composure",
        url: "#",
        source: "Substack",
        offense:
          "The headline was \"Jensen Huang does not recall.\" The lesson drawn was poise.",
      },
    ],
  },

  {
    weekOf: "2026-11-30",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "Anthropic's stock slide, Jensen Huang's code-of-conduct speech, and Thanksgiving gratitude posts filled the feed. Founders needed to know what happens to a round when the CEO can't finish diligence, who handles a harassment complaint, and what one stolen engineer login exposes.",
    signal: [
      {
        id: "s19-1",
        title: "Rocket, an Indian rival to Lovable and Replit, is shutting down",
        url: "https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/",
        source: "TechCrunch",
        whyItMatters:
          "Rocket raised a $15 million seed led by Salesforce Ventures and was seeking $40 million to $50 million at around a $500 million valuation. Investors canceled the round after co-founder and CEO Vishal Virani suffered a near-fatal medical event in late September, with EY's financial due diligence unfinished. The company says it had \"only a couple of months of runway left.\" Moneycontrol reported that diligence put Rocket's presented ARR of about $60 million in the single-digit millions; Rocket disputes that. It shuts down December 31. Before you raise, make sure the revenue you present matches the bank and the books, that someone besides the CEO can run diligence, and that your runway outlasts the round.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s19-2",
        title: "Figma employee sues, alleging company forced her to confront harassers",
        url: "https://techcrunch.com/2026/11/23/figma-employee-sues-alleging-company-forced-her-to-confront-harassers/",
        source: "TechCrunch",
        whyItMatters:
          "Engineer Serry Park alleges that managers and HR repeatedly told her to confront the people she accused of harassment, and ties that to the \"direct feedback\" culture she says CEO Dylan Field set. She alleges one HR investigation closed without interviewing witnesses, and asks the court to bar Figma from requiring that step. Figma says the claims \"have no merit.\" Write down who investigates a harassment report, how fast, and how confidentially, and make sure no manager tells the person reporting it to sort it out alone.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s19-3",
        title: "Todoist confirms 6% of customers' details were stolen in data breach",
        url: "https://techcrunch.com/2026/11/25/todoist-confirms-6-of-customers-details-were-stolen-in-data-breach/",
        source: "TechCrunch",
        whyItMatters:
          "An attacker used stolen credentials to get into Todoist's version control and source code, changed employee access controls, and reached its cloud infrastructure through an employee's work account. They took email addresses, password hashes, and account creation dates for about 6% of customers, plus API and Slack integration tokens. The same week, 1Password said an attacker got in through an employee's GitHub account. Check who can change access controls from a code-host login, retire old password hashing, and list which customer tokens you would have to rotate tonight.",
        category: "product",
        position: 3,
      },
      {
        id: "s19-4",
        title: "Jensen Huang broke Nvidia's code of conduct, and his employees may not forget it",
        url: "https://techcrunch.com/2026/11/25/jensen-huang-broke-nvidias-code-of-conduct-and-his-employees-may-not-forget-it/",
        source: "TechCrunch",
        whyItMatters:
          "At his first all-hands since returning as CEO, Huang admitted violating Nvidia's code of conduct, then said a violation does not mean \"we walk you out the door.\" Matt Plass of LRN, who surveyed more than 2,000 workers, says the main risk when an infraction goes unpunished is cultural: employees end up embarrassed or angry. His example is a company that banned travel to cut costs before its CEO turned up in a VIP box at the Olympics; staff cited \"the Olympics\" for over a decade. Any rule you set for the team applies to you first. If you break it, say so and say what changes.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s19-5",
        title: "Anthropic shares fall below IPO price, a worrying sign for AI startups",
        url: "https://techcrunch.com/2026/11/24/anthropic-shares-fall-below-ipo-price-a-worrying-sign-for-ai-startups/",
        source: "TechCrunch",
        whyItMatters:
          "Anthropic priced its IPO at $83 and debuted on Nasdaq at $111.50. Less than a week later it traded as low as $76, down nearly 12% in a day, and Nvidia fell more than 7%. VCs treat Anthropic's stock as a barometer for how public investors value AI, and a sustained slide could pressure private valuations. This is the denominator. If you plan to raise in the next two quarters on an AI multiple, model the round at a lower price and set your floor before a term sheet arrives.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n19-1",
        title: "Anthropic broke its IPO price. The AI bubble just popped.",
        url: "#",
        source: "Twitter/X",
        offense:
          "It traded at $76 against an $83 IPO price, one day into a slide. The thread called the top of an industry from a single afternoon.",
      },
      {
        id: "n19-2",
        title: "12 things my startup taught me about gratitude",
        url: "#",
        source: "LinkedIn",
        offense:
          "None of the twelve included a number, a customer, or a decision.",
      },
      {
        id: "n19-3",
        title: "Jensen is back: the leadership lesson every founder needs",
        url: "#",
        source: "Substack",
        offense:
          "The lesson was to make yourself irreplaceable. S&P called that key-man risk and is weighing a downgrade.",
      },
    ],
  },

  {
    weekOf: "2026-11-23",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "Anthropic's $81.3 billion IPO, Nvidia rehiring Jensen Huang, and jokes about who gets honey-trapped next filled the feed. Founders needed to know what to do when a fund on the cap table stops investing, when to move off frontier models, and who outside the company wants the roadmap.",
    signal: [
      {
        id: "s18-1",
        title: "Serena Williams winds down her VC firm, launches new fund, seeks $200M",
        url: "https://techcrunch.com/2026/11/16/serena-williams-winds-down-her-vc-firm-launches-new-fund-targets-200m/",
        source: "TechCrunch",
        whyItMatters:
          "Serena Williams and Beth Ferreira launched Starfire Ventures, an early-stage firm seeking $200 million for AI-native companies. Serena Ventures, which backed more than 100 companies and raised over $100 million, has cut its last check. A team stays on to support the portfolio, and the fund has capital reserved for follow-ons. If a fund on your cap table stops making new investments, ask how much it has reserved for your company, who your contact will be, and whether it plans to take its pro rata. Then plan your next round as if it won't.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s18-2",
        title: "Microsoft CEO Satya Nadella explains why he asked 60K employees to quit",
        url: "https://techcrunch.com/2026/11/18/microsoft-ceo-satya-nadella-explains-why-he-asked-60k-employees-to-quit/",
        source: "TechCrunch",
        whyItMatters:
          "Nadella offered buyouts to 60,000 Microsoft employees in October instead of another mass layoff. He says he is reorganizing the company so everyone uses AI and manages agents, and that the buyout let people feel they \"had agency in making choices.\" His example is the Cowork team: 11 developers who \"build a software factory that builds the product.\" If AI is changing what a role does at your company, write down what the new job looks like and give people a real choice to take it or leave with terms.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s18-3",
        title: "Anthropic rival says companies can (mostly) skip the pricey models",
        url: "https://techcrunch.com/2026/11/19/anthropic-rival-says-companies-can-mostly-skip-the-pricey-models/",
        source: "TechCrunch",
        whyItMatters:
          "Fireworks co-founder Chenyu Zhao says open-weight models now trail frontier models by six months at most, probably closer to three. His rule: use the best frontier model before product-market fit, then look at open models once you pass 10,000 to 100,000 users and spend $10,000 to $100,000 a month on tokens. Fireworks also disclosed two security incidents this fall. Notion disconnected from it, and Uber says data on about 150,000 drivers was stolen through a vendor TechCrunch identified as Fireworks. Track token spend by feature so you know when to switch, and ask any model host for its incident history before you send it customer data.",
        category: "product",
        position: 3,
      },
      {
        id: "s18-4",
        title: "Experts warn: Nearly everyone in AI is susceptible to a honey-trap scheme right now",
        url: "https://techcrunch.com/2026/11/20/experts-warn-nearly-everyone-in-ai-is-susceptible-to-a-honey-trap-scheme-right-now/",
        source: "TechCrunch",
        whyItMatters:
          "\"Nobody briefs founders on counterintelligence,\" says former CIA officer Aaron Brown. A spy \"wants what the CEO can touch. The roadmap, the export decisions, the customer list, who gets the technology.\" Honey traps reach targets as investors, customers, recruiters, and consultancies, and AI makes fake profiles, backstories, and voice calls cheap. Board members and executive assistants are targets too. If you build chips, models, or infrastructure, decide who sees the roadmap and customer list, and tell your team and board the warning signs: encounters that keep happening by coincidence, curiosity about colleagues, requests for secrecy, and asks that keep getting bigger.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s18-5",
        title: "Sierra doubles valuation to $30B within six months as demand for AI in CX takes off",
        url: "https://techcrunch.com/2026/11/23/sierra-doubles-valuation-to-30b-within-six-months-as-demand-for-ai-in-cx-takes-off/",
        source: "TechCrunch",
        whyItMatters:
          "Bret Taylor's Sierra raised a $1.75 billion Series F at $30 billion, led by Greenoaks and Lightspeed, six months after a round at $15 billion. It says it serves almost 50% of the Fortune 50, and that outcome-based pricing helped double run-rate revenue to $400 million in five months. Decagon is valued at $4.5 billion, Wonderful at $5 billion, Parloa at $3 billion. This is the denominator for AI customer service. If you sell into CX, expect buyers to ask for pricing tied to outcomes and to compare you with Sierra by name.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n18-1",
        title: "Anthropic just IPO'd at $1.5 trillion. Here's the seed deal you missed.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Notable Capital's big bet was about 10% of a fund, in a Series E at $61.5 billion. It wasn't a seed deal.",
      },
      {
        id: "n18-2",
        title: "Which tech CEO gets honey-trapped next? Vote below",
        url: "#",
        source: "Twitter/X",
        offense:
          "The experts named board members and executive assistants as targets. The poll listed only CEOs.",
      },
      {
        id: "n18-3",
        title: "Trump wants Jensen back: what it means for your startup",
        url: "#",
        source: "Substack",
        offense:
          "Nvidia's board rehired Huang. The post's takeaway for founders was to keep watching.",
      },
    ],
  },

  {
    weekOf: "2026-11-16",
    noiseCount: 378,
    signalCount: 5,
    ratio: 75.6,
    note: "Jensen Huang's resignation, the scandal timeline, and a petition to bring him back filled the feed. Founders needed to know who replaces Nvidia's checks, which small funds can still lead, and how a CEO hears bad news once the company gets big.",
    signal: [
      {
        id: "s17-1",
        title: "Jensen Huang's departure blasts big hole in AI startup funding, VCs and founders say",
        url: "https://techcrunch.com/2026/11/13/jensen-huangs-departure-blasts-big-hole-in-ai-startup-funding-vcs-and-founders-say/",
        source: "TechCrunch",
        whyItMatters:
          "Nvidia joined 105 rounds this year, often as the largest investor, according to PitchBook. Investors say most of those calls came from Huang himself, and one describes interim CEO Colette Kress as \"much more conservative.\" Under Huang, infrastructure startups that needed $100 million to $500 million in GPUs often raised half of it from Nvidia at valuations of $1 billion or more. Seligman's Umesh Padval: \"When Nvidia was on the cap table, everyone felt safe.\" If a strategic investor anchors your next round, find out who signs off on the check and line up a second lead who doesn't depend on one person.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s17-2",
        title: "Olaf Sakkers is betting he can beat the emerging-manager squeeze",
        url: "https://techcrunch.com/2026/11/11/olaf-sakkers-is-betting-he-can-beat-the-emerging-manager-squeeze/",
        source: "TechCrunch",
        whyItMatters:
          "PitchBook data shows firms on their fourth fund or later took 88.2% of US venture dollars through the first three quarters, and first-time funds took 4.5%. Only 81 first-time funds closed in nine months, on pace for the worst year in at least a decade. Sakkers' RedBlue writes $50,000 to $100,000 checks, follows other leads, and pitches itself as the last investor in, with intros to leads like a16z and Thrive. Expect fewer new small funds on your angel list. Ask each one what it does for you after the wire, and whether it has ever led.",
        category: "fundraising",
        position: 2,
      },
      {
        id: "s17-3",
        title: "After dodging death, battery startup Our Next Energy is now going public",
        url: "https://techcrunch.com/2026/11/16/after-dodging-death-battery-startup-our-next-energy-is-now-going-public/",
        source: "TechCrunch",
        whyItMatters:
          "ONE missed its Series C in late 2023, laid off staff, walked away from a planned $1.6 billion Michigan factory, and ousted founder Mujeeb Ijaz as CEO. He came back in March 2025 and moved the company to grid storage, then to defense and rail when grid buyers kept choosing cheaper Chinese batteries. \"We decided that we needed a more durable market, and we looked for who in the customer base valued an American battery company,\" Ijaz said. It now plans a SPAC at a $1 billion pro forma equity value. When buyers keep picking the cheaper option, find the customers who will pay more for what only you can supply.",
        category: "product",
        position: 3,
      },
      {
        id: "s17-4",
        title: "Databricks' new AI agent tells CEO Ali Ghodsi the unvarnished truth",
        url: "https://techcrunch.com/2026/11/11/databricks-new-ai-agent-tells-ceo-ali-ghodsi-the-unvarnished-truth/",
        source: "TechCrunch",
        whyItMatters:
          "Ghodsi runs a 12,000-person company and says he uses Databricks' Genie agent to find what nobody tells him: the weak spots in an employee survey, a sales pitch that went badly, executive fixes that won't work. He cites Dunbar's number, about 150 people. Below it, a CEO knows everyone and people say bad news to his face. Above it, a salesperson won't confess a lost deal to the boss. Past 150 people, decide how bad news reaches you, whether that's a skip-level meeting, an anonymous survey, or a tool, before you lose track of it.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s17-5",
        title: "AI agent startup LangChain hits $3B valuation",
        url: "https://techcrunch.com/2026/11/13/ai-agent-startup-langchain-hits-3b-valuation/",
        source: "TechCrunch",
        whyItMatters:
          "LangChain raised a $300 million Series C at $3 billion, led by CapitalG, more than double the $1.25 billion price IVP led about a year ago. It says LangSmith has 7,000 customers, including Harvey, Rippling, Clay, Nvidia, Toyota, and Salesforce. The pitch is no lock-in to any model, cloud, or lab. TechCrunch notes plenty of rivals pitch the same thing. This is the denominator for agent tooling. If you sell on model neutrality, show a customer count, because the pitch alone no longer sets you apart.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n17-1",
        title: "Sign the petition: Nvidia must reinstate Jensen Huang",
        url: "#",
        source: "Twitter/X",
        offense:
          "Nvidia's board picks its CEO. Retweets don't count as votes.",
      },
      {
        id: "n17-2",
        title: "What Jensen's exit teaches us about founder-led culture: a thread",
        url: "#",
        source: "LinkedIn",
        offense:
          "Thirty posts, each one a lesson. None mention the board's investigation.",
      },
      {
        id: "n17-3",
        title: "Anthropic's founders are each cashing out $250M. Here's how to get your number.",
        url: "#",
        source: "Substack",
        offense:
          "The S-1 says seven founders sell the same 3,378,378 shares each. The post offered a course.",
      },
    ],
  },

  {
    weekOf: "2026-11-09",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Sequoia's memo, the midterms, and an Nvidia spy story filled the feed. Founders needed to know which VCs still write early checks, what a growth slowdown does to headcount, and whether AI costs are about to fall.",
    signal: [
      {
        id: "s16-1",
        title: "Sequoia hits rewind, undoing 20 years of expansion",
        url: "https://techcrunch.com/2026/11/04/sequoia-hits-rewind-undoing-20-years-of-expansion/",
        source: "TechCrunch",
        whyItMatters:
          "Sequoia says it raised about $10 billion in new funds. It is also closing its London office, shutting down its Arc accelerator and its Scouts program, and merging its early-stage and growth teams. The memo says the firm wants to put \"more energy behind fewer people and things.\" Arc gave pre-seed and seed companies $500,000 to $1 million up front, and scouts wrote small checks on the firm's behalf. If your seed plan counted on a scout intro or a brand-name accelerator, build a list of partners who still lead rounds at your stage.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s16-2",
        title: "Canva lays off over 1,200 people amid slowing growth",
        url: "https://techcrunch.com/2026/11/04/canva-lays-off-over-1200-people-amid-slowing-growth/",
        source: "TechCrunch",
        whyItMatters:
          "Canva is cutting 22% of its staff, 1,271 people. CEO Melanie Perkins wrote that growth slowed for the first time in a decade. The company is merging its product, growth, and platform teams, asking people to cover more than one specialty, and moving to a few office days a week. It also cut its revenue growth forecast to 20% from 30%, citing rising AI costs. If your plan assumes last year's growth rate, model the team you could carry at two-thirds of it before you sign the next senior hire.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s16-3",
        title: "Ramp data shows AI spending stalling just as Anthropic nears its IPO",
        url: "https://techcrunch.com/2026/11/06/ramp-data-shows-ai-spending-stalling-just-as-anthropic-nears-its-ipo/",
        source: "TechCrunch",
        whyItMatters:
          "Ramp's data shows token spend grew 1.5% across August and September, after 42% month-over-month growth in July, even as token volumes kept rising. Ramp economist Ara Kharazian points to OpenAI and Anthropic price cuts and to customers routing work to cheaper models. Median firms spend $12 to $15 per employee per month. If you resell AI, expect customers to push your price toward the cheapest model that does the job. If you buy it, set model defaults and team budgets now.",
        category: "product",
        position: 3,
      },
      {
        id: "s16-4",
        title: "Rivian spinout Also was working on an e-moto project in Kenya — until it walked away",
        url: "https://techcrunch.com/2026/11/03/rivian-spinout-also-owns-up-to-mistakes-in-delayed-e-bike-launch/",
        source: "TechCrunch",
        whyItMatters:
          "Also delayed its first e-bike, the TM-B, for much of 2026 and said little to customers about why. Co-founder Chris Yu now says, \"I think we did a pretty poor job communicating to our reservation holders,\" and that it should have said, \"We're chasing down these things, we'll have an update shortly.\" It also dropped a Kenya pilot to focus on autonomy work with DoorDash. When a ship date slips, send customers a short update on a fixed schedule, even when the update is that you don't know yet.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s16-5",
        title: "AI inference startup Fal doubles its valuation to $16B as demand surges",
        url: "https://techcrunch.com/2026/11/03/ai-inference-startup-fal-doubles-its-valuation-to-16b-as-demand-surges/",
        source: "TechCrunch",
        whyItMatters:
          "Fal raised $1.3 billion at a $16 billion valuation, double its April price, and $1.65 billion across its Series E and F combined. Bloomberg reports it passed $800 million in annualized revenue earlier this year. TechCrunch notes that inference companies' gross margins stay thin because compute is expensive. This is the denominator: about 20 times revenue for a category leader. If you pitch on AI revenue, put gross margin next to ARR.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n16-1",
        title: "Sequoia just closed London. Europe is finished.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Sequoia's memo said Europe will keep producing outlier founders. The post skipped that paragraph.",
      },
      {
        id: "n16-2",
        title: "Garry Tan spends $200K a year on AI agents. Here's why you should too.",
        url: "#",
        source: "Twitter/X",
        offense:
          "Tan called his token bill \"a crazy privilege that not everyone can do.\" The post called it a baseline.",
      },
      {
        id: "n16-3",
        title: "What the midterms mean for your startup: a 12-part thread",
        url: "#",
        source: "Substack",
        offense:
          "Twelve predictions, none with a date or a number attached.",
      },
    ],
  },

  {
    weekOf: "2026-11-02",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Earnings calls, the DoorDash and Instacart deal, and a shrinking OpenAI round filled the feed. Founders needed to know what a buyer will actually pay, how fast their VCs are spending, and whether AI spend is paying off.",
    signal: [
      {
        id: "s15-1",
        title: "Upwind raises $400M after walking away from Datadog acquisition offer",
        url: "https://techcrunch.com/2026/10/28/upwind-raises-400m-after-walking-away-from-datadog-acquisition-offer/",
        source: "TechCrunch",
        whyItMatters:
          "Upwind raised a $400 million Series C at $3.8 billion, nine months after a $250 million round at $1.5 billion. Datadog tried to buy it mid-raise but offered no premium over the VC price, so Upwind stayed independent. It adds $20 million to $30 million in ARR a quarter and is projected near $90 million by year end, about 40 times forward ARR. If a buyer shows up during your raise, compare the offer to the round's price, not to your last one.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s15-2",
        title: "Pile-ins, payouts, and pacing pressure: the investors behind the VCs open up",
        url: "https://techcrunch.com/2026/10/30/pile-ins-payouts-and-pacing-pressure-the-investors-behind-the-vcs-open-up/",
        source: "TechCrunch",
        whyItMatters:
          "LPs at LGT Capital Partners and TrueBridge say some funds now come back to raise every 12 to 18 months instead of every two to three years, and seed rounds are almost 2x larger. TrueBridge's Amit Bhatti said some of its managers have told companies they don't want an employee tender right now. Before you pitch, ask how much of the fund is deployed and when the next one closes. Before you plan a tender, ask your lead.",
        category: "fundraising",
        position: 2,
      },
      {
        id: "s15-3",
        title: "Anthropic just launched tools to show companies what their AI spending is buying",
        url: "https://techcrunch.com/2026/10/28/anthropic-just-launched-tools-to-show-companies-what-their-ai-spending-is-buying/",
        source: "TechCrunch",
        whyItMatters:
          "Anthropic now gives managers reports on what a team produced, what it cost, and where its workflows broke, plus pooled team budgets for tokens. Jellyfish data across 276,000 customers shows agentic coding spend up 10x since January, now about 2% of total engineering cost. Its chief scientist called that \"growth that most CFOs didn't plan for.\" Put AI tool spend on its own line in the plan, and tie it to output before your board asks.",
        category: "product",
        position: 3,
      },
      {
        id: "s15-4",
        title: "Ollie, a privacy-focused AI assistant, is shutting down",
        url: "https://techcrunch.com/2026/10/30/ollie-a-privacy-focused-ai-assistant-is-shutting-down/",
        source: "TechCrunch",
        whyItMatters:
          "Ollie raised a $7.5 million seed led by Khosla Ventures, talked about it with TechCrunch in September, and now shuts down November 6. CEO Bill Lennon said that once Muse, Instinct, and others entered, it got harder to stand out, grow, and raise. Users get data export and refunds. If well-funded rivals crowd your category, set the raise-or-wind-down date while you still have the cash to do either one properly.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s15-5",
        title: "OpenAI reportedly lowers funding target for new round",
        url: "https://techcrunch.com/2026/10/31/openai-reportedly-lowers-funding-target-for-new-round/",
        source: "TechCrunch",
        whyItMatters:
          "A week after reports of a $30 billion raise at $1.25 trillion, the FT says OpenAI cut its target to $20 billion. The WSJ says $11 billion is secured so far and some large investors were \"tepid.\" TechCrunch points to Wall Street wariness about AI infrastructure spending. This is the denominator: even the top of the market is closing below plan. Build your raise around a first close you can hit.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n15-1",
        title: "DoorDash is buying Instacart. Here's what it means for your Series A deck.",
        url: "#",
        source: "LinkedIn",
        offense:
          "The deck advice is to add a slide about the deal. There is no second point.",
      },
      {
        id: "n15-2",
        title: "Agentic commerce is here. Every app is about to be replaced.",
        url: "#",
        source: "Twitter/X",
        offense:
          "Posted the same week DoorDash said third-party agents had sent it several hundred orders in total.",
      },
      {
        id: "n15-3",
        title: "My 14 takeaways from Big Tech earnings week",
        url: "#",
        source: "Substack",
        offense:
          "Thirteen of the takeaways are revenue figures copied from press releases. The fourteenth is a referral link.",
      },
    ],
  },

  {
    weekOf: "2026-10-26",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "A trillion-dollar OpenAI round and post-Disrupt panel recaps filled the feed. Founders needed the fine print on tranched rounds, honest ARR, and what to tell employees about liquidity.",
    signal: [
      {
        id: "s14-1",
        title: "Investors break down how founders can raise a Series A today",
        url: "https://techcrunch.com/2026/10/22/investors-break-down-how-founders-can-raise-a-series-a-today/",
        source: "TechCrunch",
        whyItMatters:
          "At Disrupt, Peak XV's Shailendra Singh said it is now common to see a round try to close at up to three prices at once, and Index's Jahanvi Sardana called the tranche trend \"tranchopalooza.\" Singh also said a cumulative revenue or ARR chart is \"a massive red flag\" and expects a correction in 2027. Before your Series A, swap cumulative charts for monthly revenue and cohort retention, and get each tranche's milestone and price in writing.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s14-2",
        title:
          "Carta and NewView partner, hoping to entice more startups to let employees sell shares early",
        url: "https://techcrunch.com/2026/10/23/carta-and-newview-partner-hoping-to-entice-more-startups-to-let-employees-sell-shares-early/",
        source: "TechCrunch",
        whyItMatters:
          "NewView and Carta found tender offers at Series C and later startups tripled over three years, yet only 44 were executed in the first half of 2026 across their data. NewView's Ravi Viswanathan says companies now stay private 12 to 15 years and pitches tenders as a retention tool. If you are Series C or later and losing people to public companies, decide whether liquidity belongs in your comp plan before the next offer you can't match.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s14-3",
        title: "VCs, Superhuman Mail founder share red flags about product-market fit",
        url: "https://techcrunch.com/2026/10/23/vcs-superhuman-mail-founder-share-red-flags-about-product-market-fit/",
        source: "TechCrunch",
        whyItMatters:
          "Iconiq's Anu Bharadwaj said pilots are easy to win and the hard part is getting to production, and she asks whether a founder's number is true ARR or run rate. Rahul Vohra said Superhuman tracked \"delighted ARR,\" revenue only from highly engaged customers. His rule from customer interviews: at 15 percent or below, consider a complete pivot; at 20 percent, you can optimize toward 40. Split your ARR into pilots and production before an investor does it for you.",
        category: "product",
        position: 3,
      },
      {
        id: "s14-4",
        title: "Arc browser sunsets December 22 as The Browser Company doubles down on Dia",
        url: "https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/",
        source: "TechCrunch",
        whyItMatters:
          "The Browser Company is shutting down Arc, its first browser, so its engineering and security teams can focus on Dia. The wind-down has three dates: no new accounts now, AI features off on mobile November 23, and the desktop app stops December 22, with imports into Dia. CEO Josh Miller declined to open-source Arc because its engine also powers Dia. If you are carrying a legacy product, set the dates, the migration path, and the IP line before you announce.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s14-5",
        title: "OpenAI working on new $30B raise at $1.25T valuation ahead of IPO",
        url: "https://techcrunch.com/2026/10/22/openai-working-on-new-30b-raise-at-1-25t-valuation-ahead-of-ipo/",
        source: "TechCrunch",
        whyItMatters:
          "OpenAI is reportedly raising up to $30 billion at a $1.25 trillion pre-money valuation, led by Coatue and UAE investors, down from the $1.4 trillion Bloomberg reported a month earlier. Its March round valued it at $852 billion post-money. Treat this as the denominator for AI: the top of the market is still repricing, and terms are still being negotiated. Don't let it set the expectations for your own round.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n14-1",
        title: "OpenAI is worth $1.25 trillion. Here's what that means for your seed round.",
        url: "#",
        source: "LinkedIn",
        offense:
          "Nothing, as it turns out. The post runs nine paragraphs to get there and ends with a calendar link.",
      },
      {
        id: "n14-2",
        title: "Everything I learned at Disrupt, in one thread",
        url: "#",
        source: "Twitter/X",
        offense:
          "Twenty-two tweets, each a speaker's name and a fire emoji. No term, number, or decision survives the thread.",
      },
      {
        id: "n14-3",
        title: "RIP Arc. Here's why every startup should open-source its dead products.",
        url: "#",
        source: "Substack",
        offense:
          "The essay skips that Arc's engine also runs the company's current browser. The comments asked who would pay to keep it secure.",
      },
    ],
  },

  {
    weekOf: "2026-10-19",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Disrupt stage clips and $60B victory laps filled the timeline. Founders needed the pro rata fine print and a comp plan that counts the AI bill.",
    signal: [
      {
        id: "s13-1",
        title: "VCs and founders are debating pro rata rights",
        url: "https://www.axios.com/2026/10/15/venture-capital-pro-rata-valar-dayone",
        source: "Axios",
        whyItMatters:
          "Valar Atomics sued early investor Day One Ventures after Day One tried to enforce its pro rata rights on a Sequoia-led Series B at a $6 billion valuation. Pro rata rights appear in most early-stage deals and in the NVCA model documents, and growth firms are pressing founders on them, sometimes in rounds tranched by valuation. If a lead asks your existing investors to waive, read your investor rights agreement for who must consent before you promise the allocation.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s13-2",
        title:
          "Zoho halts 2026 salary hikes, looks to ‘avoid mass layoffs’ amid surging AI costs",
        url: "https://indianexpress.com/article/technology/tech-news-technology/zoho-salary-hikes-avoid-mass-layoffs-ai-costs-10919069/",
        source: "The Indian Express",
        whyItMatters:
          "Zoho has not grown headcount in 18 months and told employees there will be no annual raise this year. Co-founder Sridhar Vembu cited a fourfold rise in server prices and fast-growing AI usage costs, and the company also cut its marketing budget. If your AI bill is climbing, put it in the same budget as raises and new hires, and decide that tradeoff before review season.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s13-3",
        title:
          "When it came to Cal AI’s viral success, a small army of influencers paid off",
        url: "https://techcrunch.com/2026/10/15/when-it-came-to-cal-ais-viral-success-a-small-army-of-influencers-paid-off/",
        source: "TechCrunch",
        whyItMatters:
          "Cal AI made more than $30 million in revenue in two years and sold to MyFitnessPal in March. Founder Zach Yadegari said one creator post brought about a thousand users in two days, so the team paid as many creators as it could and tied each payout to a minimum reach. If paid creators are in your plan, contract for a minimum reach and pick creators with tight communities.",
        category: "product",
        position: 3,
      },
      {
        id: "s13-4",
        title:
          "Even Benchmark thinks AI is eroding the venture pact against backing rivals",
        url: "https://techcrunch.com/2026/10/15/even-benchmark-thinks-ai-is-eroding-the-venture-pact-against-backing-rivals/",
        source: "TechCrunch",
        whyItMatters:
          "Benchmark's partners said at Disrupt that portfolio companies will keep running into each other. Factory said it fired board observer Chris Degnan over conduct involving Cognition, its direct rival. Degnan said he had already resigned, denied sharing anything confidential, and then joined Cognition as CRO. Khosla Ventures backs both companies. Before you grant a board or observer seat, ask the investor which portfolio companies could overlap with yours and what they will tell you if one does.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s13-5",
        title: "Ramp reaches $60B valuation as it pushes deeper into AI",
        url: "https://techcrunch.com/2026/10/15/ramp-reaches-60b-valuation-as-it-pushes-deeper-into-ai/",
        source: "TechCrunch",
        whyItMatters:
          "Ramp raised $1.85 billion at a $60 billion valuation four months after pricing at $44 billion, and says annualized revenue has passed $2 billion. Use it as the denominator for finance software. That is about 30x revenue for a company that grew from expense management into payments and AI spend management. Investors will read your fintech deck against it.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n13-1",
        title: "47 founders I met at Disrupt and what each one taught me",
        url: "#",
        source: "LinkedIn",
        offense:
          "The post names every panel and no number from any of them. It ends on a badge selfie.",
      },
      {
        id: "n13-2",
        title: "Ramp just hit $60B. Your startup is next.",
        url: "#",
        source: "Twitter/X",
        offense:
          "The thread skips the $2 billion in revenue behind the price. The replies asked for the author's ARR and got a link to a course.",
      },
      {
        id: "n13-3",
        title: "Pro rata is a tax on founders, a manifesto",
        url: "#",
        source: "Substack",
        offense:
          "Three thousand words against investor rights and none on what the author's own investor rights agreement says. The comments asked who led the seed.",
      },
    ],
  },

  {
    weekOf: "2026-10-12",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Outcome-agent seed posts and kill-the-codebase Series A threads filled the timeline. Founders needed the FDE pay band, a working outcome-pricing contract, and a clean founder-to-chair handoff.",
    signal: [
      {
        id: "s12-1",
        title:
          "Ex-Ramp engineers raise $20M for platform Melius after scrapping their first product",
        url: "https://techcrunch.com/2026/10/06/ex-ramp-engineers-raise-20m-for-platform-melius-after-scrapping-their-first-product/",
        source: "TechCrunch",
        whyItMatters:
          "The co-founders burned the first codebase after six months, rebuilt as an agents lab for creative work, and hit more than $1M annualized revenue within two months of coming out of stealth. CRV led a $20M Series A on top of a $5M General Catalyst seed. If your first product is stalling before a priced round, treat a full rebuild as a raise thesis only when the new product already shows ARR.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s12-2",
        title:
          "Forward Deployed Engineer Salary at Startups (2026): What Startups Pay vs. What Candidates Ask",
        url: "https://www.recruitingfromscratch.com/blog/forward-deployed-engineer-salary-at-startups-2026-what-startups-pay-vs-what-candidates-ask",
        source: "Recruiting from Scratch",
        whyItMatters:
          "Across 75 seed-to-Series-B FDE postings, the median base band is $175K to $225K, and 82 candidates asked for a median of $200K. Equity shows up in 55% of descriptions, but fewer than 1 in 25 name a percentage. If you are hiring FDEs this quarter, price to the middle of that band, put a concrete equity number in the offer, and move in days. Ranges that top out under $200K lose people at the ceiling.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s12-3",
        title:
          "Healthleap raises $38M for its AI that flags hospital patients who may need a closer look",
        url: "https://techcrunch.com/2026/10/07/healthleap-raises-38m-for-its-ai-that-flags-hospital-patients-who-may-need-a-closer-look/",
        source: "TechCrunch",
        whyItMatters:
          "Healthleap sells three-year hospital contracts with outcome-based pricing and says every customer has seen at least 5x hard ROI. At Penn Medicine it reports $23.8M annualized financial impact from its malnutrition program. If you sell AI into a budget that wants proof, write the multiple into the contract before you argue about seats.",
        category: "product",
        position: 3,
      },
      {
        id: "s12-4",
        title:
          "Leo Pareja Named Chief Executive Officer of AGNT; Founder Glenn Sanford to Continue as Chairman of the Board",
        url: "https://www.agnt.inc/press-releases/leo-pareja-agnt-ceo",
        source: "AGNT",
        whyItMatters:
          "Founder Glenn Sanford moves to Chairman after nearly two decades. Leo Pareja, already CEO of eXp Realty since 2024, takes the parent CEO seat. The board describes years of succession planning. If your board is raising a founder CEO change, this is a handoff where the internal operator already ran the core business.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s12-5",
        title: "Hone raises $60M seed to build AI that owns business outcomes",
        url: "https://dealroom.co/news/161745-hone-raises-60m-seed-to-build-ai-that-owns-business-outcomes/",
        source: "Dealroom",
        whyItMatters:
          "A five-month-old company founded by ex-OpenAI and Cognition staff raised a $60M seed at a $285M valuation from Benchmark and Index to build Engines that own outcomes rather than one-off tasks. Use it as the denominator for seed. Investors are paying that price for long-horizon agents aimed at enterprise P&L.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n12-1",
        title: "We burned the whole codebase and closed $20M. Thread.",
        url: "#",
        source: "LinkedIn",
        offense:
          "The post skips ARR, burn, and what the new product ships. It ends on a photo of a deleted GitHub repo.",
      },
      {
        id: "n12-2",
        title: "Just raised a $60M seed to own outcomes. My 5 a.m. stack.",
        url: "#",
        source: "Twitter/X",
        offense:
          "The replies asked about customers and guardrails. The founder replied with a cold plunge and an Engines org chart.",
      },
      {
        id: "n12-3",
        title: "Why every founder needs an FDE org chart before product-market fit",
        url: "#",
        source: "Substack",
        offense:
          "Eighteen hundred words on titles and none on pay bands or equity. The comments asked what these people get paid.",
      },
    ],
  },

  {
    weekOf: "2026-10-05",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Round-doubling announcements and agent launch threads filled the timeline. Founders needed the runway math and an early look at what agent API calls will cost.",
    signal: [
      {
        id: "s32-1",
        title:
          "The 10 Most Important Learnings From a16z's Latest State of Markets: Horizontal B2B Trades at 2.7x Revenue, New Startups Are Growing 500%+, and 55% of Unicorns Have Under 2 Years of Runway",
        url: "https://www.saastr.com/the-10-most-important-learnings-from-a16zs-latest-state-of-markets-horizontal-b2b-trades-at-2-7x-revenue-new-startups-are-growing-500-and-55-of-unicorns-have-under-2-years-of-runway/",
        source: "SaaStr",
        whyItMatters:
          "Companies that raised recently are growing 60 to 70%, while the median startup at scale grows 15 to 30%. If you are growing 25% at breakeven, plan to fund growth from cash flow, venture debt, or a strategic partner before you spend six months chasing a priced round at a good valuation.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s32-2",
        title:
          "We Got a $240,000 Estimate for Agent API Access. Our Agent Suggested a $5 Postgres Instance.",
        url: "https://www.saastr.com/we-got-a-240000-estimate-for-agent-api-access-our-agent-suggested-a-5-postgres-instance/",
        source: "SaaStr",
        whyItMatters:
          "Salesforce, Atlassian, and HubSpot are adding charges for agent access, and SaaStr's agent makes 35,000 to 40,000 API calls a day. If agents run your ops, meter your own calls this quarter. If you sell seats, decide how you will price agent access before buyers mirror your data and route around you.",
        category: "product",
        position: 2,
      },
      {
        id: "s32-3",
        title: "CHAI offers engineers 50% more total compensation, paid in cash",
        url: "https://www.prnewswire.com/news-releases/chai-offers-engineers-50-more-total-compensation-paid-in-cash-302897429.html",
        source: "PR Newswire",
        whyItMatters:
          "A 15 to 20 person AI company is offering senior engineers 1.5x their current pay in cash, including $900K to an engineer leaving a $600K Meta package. The figures are company-reported. If your offers lean on options, expect candidates to hold them up against cash this size, and decide how much of your offer can move to cash.",
        category: "hiring",
        position: 3,
      },
      {
        id: "s32-4",
        title:
          "Birdie appoints Alastair Douglas as CEO, as co-founder Max Parmentier becomes Chair",
        url: "https://www.birdie.care/blog/birdie-appoints-alastair-douglas",
        source: "Birdie",
        whyItMatters:
          "The founding CEO moves to Chair after nine years, the new CEO overlaps with him for a month, and two co-founders keep their COO and CRO roles. If your board is raising a CEO change, this is a handoff where the founder sets the timing and the structure.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s32-5",
        title: "a16z-backed EliseAI raises $350M, doubles valuation to $4B",
        url: "https://techcrunch.com/2026/09/29/a16z-backed-eliseai-raises-350m-doubles-valuation-to-4b/",
        source: "TechCrunch",
        whyItMatters:
          "A vertical AI company past $200M ARR doubled its valuation in about a year. Use it as the denominator. Investors pay that multiple for vertical workflows with switching costs, and a horizontal app raising this fall starts closer to 2.7x revenue.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n32-1",
        title: "Our valuation doubled in 12 months. Here's my morning routine.",
        url: "#",
        source: "LinkedIn",
        offense:
          "The post skips ARR, burn, and runway. It includes a cold plunge and a photo of the term sheet's cover page.",
      },
      {
        id: "n32-2",
        title: "We replaced our whole GTM team with 40 agents. AMA.",
        url: "#",
        source: "Twitter/X",
        offense:
          "The replies asked about the API bill and pipeline. The founder answered with a screenshot of the agent org chart.",
      },
      {
        id: "n32-3",
        title: "Why I'll never give up the CEO title, a founder manifesto",
        url: "#",
        source: "Substack",
        offense:
          "Two thousand words on founder mode and none on what the board asked for. The comments asked when the next raise closes.",
      },
    ],
  },

  {
    weekOf: "2026-09-28",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Consumer-agent unicorn theater and dual-class IPO talk filled the timeline. Founders needed the pieces on voting control, IC hiring, and writing eval rubrics before shipping the agent.",
    signal: [
      {
        id: "s31-1",
        title: "Anthropic's founders seek voting control ahead of IPO",
        url: "https://techcrunch.com/2026/09/25/anthropics-founders-seek-voting-control-ahead-of-ipo/",
        source: "TechCrunch",
        whyItMatters:
          "Seven co-founders at about 2% each want 50.1% voting control with no extra economics. If you are negotiating dual-class, board seats, or a trust structure before a priced round, price the trade carefully: control can survive public markets when ownership does not.",
        category: "leadership",
        position: 1,
      },
      {
        id: "s31-2",
        title:
          "Building the AI-Ready Organization: What New Research Says About Tech Hiring Priorities in 2026",
        url: "https://www.rivierapartners.com/insights/ai-hiring-priorities-2026-research/",
        source: "Riviera Partners",
        whyItMatters:
          "Across 958 tech executives, individual contributors beat C-suite as the top AI hiring priority. Teams that buy SaaS AI tools without hiring builders report no meaningful impact at nearly twice the rate of teams that hire implementers. Before you greenlight a Chief AI Officer for the deck, fund three senior ICs who can ship and govern the stack.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s31-3",
        title: "The Eval Rubric Is Your Agent's Behavior Contract",
        url: "https://www.reforge.com/blog/eval-rubrics",
        source: "Reforge",
        whyItMatters:
          "If you ship an agent without a written eval rubric, your team has no shared definition of good behavior across outcome, trajectory, governance, and experience. Draft version one from the PRD in under an hour. Tighten it from traces.",
        category: "product",
        position: 3,
      },
      {
        id: "s31-4",
        title: "The Road Not Taken: Self-Funding NFX",
        url: "https://www.nfx.com/post/self-funding-nfx",
        source: "NFX",
        whyItMatters:
          "NFX is dropping LP ownership targets for $100K to $3M partner checks, with no requirement to lead or take board seats. Recalibrate who you pitch when a firm no longer needs ownership or a board seat.",
        category: "fundraising",
        position: 4,
      },
      {
        id: "s31-5",
        title:
          "Viral AI agent Instinct raises $1B Series C at a $10B valuation",
        url: "https://techcrunch.com/2026/09/28/viral-ai-agent-instinct-raises-1b-series-c-at-a-10b-valuation/",
        source: "TechCrunch",
        whyItMatters:
          "A consumer agent that launched invite-only in August cleared a $1B Series C at $10B, one month after a $2.5B mark. Use it as the denominator. Consumer-agent fever is clearing mega-rounds while your B2B round still has to clear unit economics.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n31-1",
        title: "We shipped our agent on vibes and the board called it product-market fit",
        url: "#",
        source: "LinkedIn",
        offense:
          "No rubric, no traces, no retention. The board deck had a screenshot of the Slack channel.",
      },
      {
        id: "n31-2",
        title: "Just raised at a $10B vibe check. My 7-slide deck for your seed inside.",
        url: "#",
        source: "Twitter/X",
        offense:
          "Three Unsplash photos and a valuation borrowed from Instinct's press release. Seed math was not invited.",
      },
      {
        id: "n31-3",
        title: "Hiring a Chief AI Officer before we have an eval. Culture is the moat.",
        url: "#",
        source: "Substack",
        offense:
          "The job post went live before the product had a pass or fail definition. Candidates asked what success looked like. Nobody had an answer.",
      },
    ],
  },

  {
    weekOf: "2026-09-21",
    noiseCount: 528,
    signalCount: 5,
    ratio: 105.6,
    note: "Unicorn AEO and AI-factory mega-rounds flooded the timeline while the useful reads were about GTM systems, founder-led sales with agents, and raises that separate primary capital from tender theater.",
    signal: [
      {
        id: "s30-1",
        title:
          "AEO startup Profound hits unicorn valuation, raises $180M Series D 7 months after last round",
        url: "https://techcrunch.com/2026/09/15/aeo-startup-profound-hits-unicorn-valuation-raises-180m-series-d-7-months-after-last-round/",
        source: "TechCrunch",
        whyItMatters:
          "If buyers discover you through AI answers, SEO is no longer the whole GTM surface — answer-engine visibility is a product and sales problem. Useful for any founder still treating discovery as a content side project: the buying committee now includes the models that recommend you.",
        category: "product",
        position: 1,
      },
      {
        id: "s30-2",
        title: "Scaling your growth engines",
        url: "https://www.lennysnewsletter.com/p/scaling-your-b2b-growth-engine",
        source: "Lenny's Newsletter",
        whyItMatters:
          "Operator map of the six B2B growth channels and the rule that most of your growth comes from one of the top three. Read it as a GTM-as-a-system checklist: pick the primary motion, staff it, and stop pretending paid + outbound + partnerships are all strategy one.",
        category: "leadership",
        position: 2,
      },
      {
        id: "s30-3",
        title: "How a16z speedrun Founders Are Using AI Tools for GTM",
        url: "https://speedrun.substack.com/p/ai-tools-for-gtm-and-sales",
        source: "a16z speedrun",
        whyItMatters:
          "Founder-led sales now means orchestrating agents for prospecting, enrichment, and sequencing — not personally typing every email. Practical before you hire a VP Sales: extend founder capacity with a stack, then hire when the motion is documented, not when you feel busy.",
        category: "hiring",
        position: 3,
      },
      {
        id: "s30-4",
        title:
          "Y Combinator insurance tech alum Angle Health hits $2.7B valuation",
        url: "https://techcrunch.com/2026/09/18/y-combinator-insurance-tech-alum-angle-health-hits-2-7b-valuation/",
        source: "TechCrunch",
        whyItMatters:
          "A $200M Series C plus a $400M tender, with claimed profitability and 5,000+ SMB employers. Useful fundraising literacy: separate primary capital that funds the company from tender liquidity for employees, and notice that painful, expensive workflow markets still clear large rounds without agent theater.",
        category: "fundraising",
        position: 4,
      },
      {
        id: "s30-5",
        title:
          "Crusoe raises $3.9B to build massive data centers and small modular AI factories",
        url: "https://techcrunch.com/2026/09/17/crusoe-raises-3-9b-to-build-massive-data-centers-and-small-modular-ai-factories/",
        source: "TechCrunch",
        whyItMatters:
          "The denominator piece. Capital is still flooding AI infrastructure at multi-billion checks and a ~$31B valuation while most app-layer founders fight for scraps. Price your round against the market you are actually in, not the headlines of companies building AI factories.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n30-1",
        title: "I ranked #1 in ChatGPT for our category in 11 days (framework inside)",
        url: "#",
        source: "LinkedIn",
        offense:
          "The framework was three screenshots and a CTA. No query set, no retention, no revenue attributed to the answers.",
      },
      {
        id: "n30-2",
        title: "We fired the sales team and our agents closed more pipeline overnight",
        url: "#",
        source: "Twitter/X",
        offense:
          "Pipeline meant calendar holds. Nobody owned the deal when the agent hallucinated the ICP.",
      },
      {
        id: "n30-3",
        title: "Congrats to every founder who raised this week — the market is clearly back",
        url: "#",
        source: "Substack",
        offense:
          "One $3.9B infra round was treated as a macro for seed SaaS. The comments still called it a tide that lifts all boats.",
      },
    ],
  },


  {
    weekOf: "2026-09-14",
    noiseCount: 462,
    signalCount: 5,
    ratio: 92.4,
    note: "Infra mega-rounds and agent-security theater crowded the feed while the operator stories that mattered were about pivots, hiring after cuts, and who still gets to raise.",
    signal: [
      {
        id: "s29-1",
        title:
          "Investing in Lightfield: $47M Series A after the hardest founder move — the pivot",
        url: "https://a16z.com/announcement/investing-in-lightfield/",
        source: "Andreessen Horowitz",
        whyItMatters:
          "For founders mid-pivot: shrinking to a core team, renaming the company, and raising into a new thesis is the hard path — not a LinkedIn rebound story. Read it as a case study in when to cut and what finding product-market fit again actually costs.",
        category: "leadership",
        position: 1,
      },
      {
        id: "s29-2",
        title:
          "Sequoia doubles down on Cymphony as AI agents create new enterprise security risks",
        url: "https://techcrunch.com/2026/09/09/sequoia-doubles-down-on-cymphony-as-ai-agents-create-new-enterprise-security-risks/",
        source: "TechCrunch",
        whyItMatters:
          "If you ship agents into customer environments, security is no longer a checkbox — it is the product surface. Useful for any founder selling into IT buyers: the buying committee just got bigger.",
        category: "product",
        position: 2,
      },
      {
        id: "s29-3",
        title:
          "How This Doctor-Turned-Startup-Founder Decided To Fix The Healthcare Staffing Crunch: Make Employers Apply",
        url: "https://news.crunchbase.com/venture/doctor-turned-startup-founder-healthcare-staffing-crunch-abuzeid-incredible/",
        source: "Crunchbase News",
        whyItMatters:
          "Practical on how a non-technical founder raised ~$97M by being selective about investors after talking to ~70 for seed. A useful filter for founders currently in market: marketplace experience and operator partners beat logo collecting.",
        category: "hiring",
        position: 3,
      },
      {
        id: "s29-4",
        title: "Poseidon Aerospace lands $60M ahead of first pilotless test flight",
        url: "https://techcrunch.com/2026/09/08/poseidon-aerospace-lands-60m-ahead-of-first-pilotless-test-flight/",
        source: "TechCrunch",
        whyItMatters:
          "Hard-tech Series A tied to a near-term flight milestone and an explicit hiring spree. Reality check for software founders comparing raise-when-metrics-look-good with raise-against-a-proof-point-you-cannot-fake.",
        category: "fundraising",
        position: 4,
      },
      {
        id: "s29-5",
        title:
          "Temporal raises $550M at a $12.55B valuation as demand grows for reliable AI infrastructure",
        url: "https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai",
        source: "Temporal",
        whyItMatters:
          "The denominator piece. Capital is still flooding reliable AI infrastructure while most app-layer founders fight for scraps. Price your round against the market you are actually in, not the headlines of companies processing trillions of actions.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n29-1",
        title: "We pivoted without firing anyone and culture has never been stronger",
        url: "#",
        source: "LinkedIn",
        offense:
          "The burn stayed flat. The roadmap got a new adjective. That was the entire strategy update.",
      },
      {
        id: "n29-2",
        title: "Our agents are full teammates now (org chart attached)",
        url: "#",
        source: "Twitter/X",
        offense:
          "Nobody listed an owner for when the agent deleted the CRM field. Accountability was framed as a vibe.",
      },
      {
        id: "n29-3",
        title: "Congrats to every founder who raised this week — proof the market is back",
        url: "#",
        source: "Substack",
        offense:
          "Twelve logos. Zero cohort retention. The comments still called it a macro signal.",
      },
    ],
  },

  {
    weekOf: "2026-04-20",
    noiseCount: 221,
    signalCount: 5,
    ratio: 44.2,
    note: 'Mega-rounds and "physical AI" ate the timeline while the rest of the feed argued about whether defense tech counts as infrastructure.',
    signal: [
      {
        id: "s8-1",
        title:
          "Q1 2026 Shatters Venture Funding Records As AI Boom Pushes Startup Investment To $300B",
        url: "https://news.crunchbase.com/venture/record-breaking-funding-ai-global-q1-2026/",
        source: "Crunchbase News",
        whyItMatters:
          "Whether or not you're raising AI, this is the denominator everyone is pricing against. The piece puts hard numbers on how concentrated the capital flood has become.",
        category: "market",
        position: 1,
      },
      {
        id: "s8-2",
        title: "Hermeus raises $350M to build autonomous hypersonic fighters",
        url: "https://techcrunch.com/2026/04/07/hermeus-raises-350m-to-build-autonomous-hypersonic-fighters/",
        source: "TechCrunch",
        whyItMatters:
          'An extreme example of how frontier hardware and defense budgets can still clear nine-figure rounds when software multiples look noisy. Useful reality check for "small" SaaS comps.',
        category: "fundraising",
        position: 2,
      },
      {
        id: "s8-3",
        title:
          "VC Eclipse has a new $1.3B fund to back — and build — 'physical AI' startups",
        url: "https://techcrunch.com/2026/04/07/vc-eclipse-has-a-new-1-3b-to-back-and-build-physical-ai-startups/",
        source: "TechCrunch",
        whyItMatters:
          "Shows where allocator conviction is moving when pure software GTM feels crowded: teams that can ship atoms, not just prompts.",
        category: "market",
        position: 3,
      },
      {
        id: "s8-4",
        title:
          "Cognichip wants AI to design the chips that power AI, and just raised $60M to try",
        url: "https://techcrunch.com/2026/04/01/cognichip-wants-ai-to-design-the-chips-that-power-ai-and-just-raised-60m-to-try/",
        source: "TechCrunch",
        whyItMatters:
          "The stack keeps compressing upward. If you're building on GPUs, understanding who is automating the silicon layer matters for how fast your unit economics can move.",
        category: "product",
        position: 4,
      },
      {
        id: "s8-5",
        title: "Nvidia-backed SiFive hits $3.65B valuation for open AI chips",
        url: "https://techcrunch.com/2026/04/11/nvidia-backed-sifive-hits-3-65-billion-valuation-for-open-ai-chips/",
        source: "TechCrunch",
        whyItMatters:
          "Open RISC-V plus AI accelerator storylines are where enterprise buyers and hyperscalers negotiate leverage. Even app founders should know where the IP fights are.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n8-1",
        title: "We went physical AI before we had a physical product",
        url: "#",
        source: "LinkedIn",
        offense:
          "The post conflated a deck theme with a supply chain. Investors were tagged anyway.",
      },
      {
        id: "n8-2",
        title:
          "Why your cap table needs a narrative arc before your customers do",
        url: "#",
        source: "Substack",
        offense:
          "Twelve hundred words on storytelling. Zero on retention cohorts.",
      },
      {
        id: "n8-3",
        title:
          "I replaced our weekly business review with an agent that only speaks in OKRs",
        url: "#",
        source: "Twitter/X",
        offense:
          "The meeting got shorter because nobody could decode the output. That was framed as a win.",
      },
    ],
  },

  {
    weekOf: "2026-04-13",
    noiseCount: 218,
    signalCount: 5,
    ratio: 43.6,
    note: "Capital kept clustering at the top while the founder feed swung between AI certainty, layoff realism, and recycled GTM posturing.",
    signal: [
      {
        id: "s7-1",
        title:
          "These 3 Charts Show How Venture Capital Has Concentrated At The Top In 2026",
        url: "https://news.crunchbase.com/venture/capital-concentrated-ai-global-q1-2026/",
        source: "Crunchbase News",
        whyItMatters:
          "If you're raising outside the frontier-model slipstream, this is the market you're actually in. The piece makes the core reality plain: more dollars are being invested, but into fewer companies.",
        category: "market",
        position: 1,
      },
      {
        id: "s7-2",
        title: "The Crunchbase Tech Layoffs Tracker",
        url: "https://news.crunchbase.com/startups/tech-layoffs/",
        source: "Crunchbase News",
        whyItMatters:
          "This is a useful read on hiring conditions because it strips away the optimism theater. Founders can see where teams are still contracting, which functions are getting hit, and how cautious the market remains.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s7-3",
        title:
          "Exclusive: GetWhys Raises $5.2M To Help Companies Like Intel And Verizon Better Understand Their Customers",
        url: "https://news.crunchbase.com/venture/customer-intelligence-ai-getwhys-raises-more-seed-boutros/",
        source: "Crunchbase News",
        whyItMatters:
          "The interesting part isn't the round size. It's the model: proprietary customer interviews turned into reusable GTM intelligence, with humans collecting the signal and AI compressing the work.",
        category: "product",
        position: 3,
      },
      {
        id: "s7-4",
        title: "Wealth.com Nabs $65M Series B Round",
        url: "https://vcnewsdaily.com/wealth.com/venture-capital-funding/wycmfbtjts",
        source: "VC News Daily",
        whyItMatters:
          "This is a reminder that capital is still available for companies solving expensive, workflow-heavy problems in traditional industries. When a market is painful enough, founders can still raise into it.",
        category: "fundraising",
        position: 4,
      },
      {
        id: "s7-5",
        title: "Founder retreats",
        url: "https://www.highsignal.io/founder-retreats/",
        source: "High Signal",
        whyItMatters:
          "Worth reading less for the retreat trend itself than for what it signals: founders are actively searching for smaller, higher-trust rooms. That's a useful counterweight to the usual timeline noise.",
        category: "leadership",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n7-1",
        title:
          "We replaced standups with AI agents and instantly got 10x faster",
        url: "#",
        source: "LinkedIn",
        offense:
          "The company did not get 10x faster. It stopped writing things down and renamed the confusion.",
      },
      {
        id: "n7-2",
        title:
          "Why every founder should post their operating system before they have PMF",
        url: "#",
        source: "Substack",
        offense:
          "No customer interviews, no product insight, just a productivity stack dressed up as strategy.",
      },
      {
        id: "n7-3",
        title: "The agentic org chart is here and middle management is over",
        url: "#",
        source: "Medium",
        offense:
          "The headline declared a revolution. The body delivered three examples, none from a company you'd want to copy yet.",
      },
    ],
  },

  {
    weekOf: "2026-03-30",
    noiseCount: 1247,
    signalCount: 5,
    ratio: 249.4,
    note: 'Q1 retrospective season arrived early. Founder LinkedIn flooded with "what I learned building in public" posts.',
    signal: [
      {
        id: "s5-1",
        title: "The Seed Round Is Dead. Here's What Replaced It.",
        url: "https://www.nfx.com/post/seed-round-evolution",
        source: "NFX",
        whyItMatters:
          "Pre-seed and pre-product capital has fundamentally changed shape. If you're still pitching a seed round like it's 2021, you're speaking a language investors quietly stopped using.",
        category: "fundraising",
        position: 1,
      },
      {
        id: "s5-2",
        title: "What Stripe Taught Us About Hiring Without a Job Description",
        url: "https://review.firstround.com/stripe-hiring-patterns",
        source:
          "mes. This piece reverse-engineers what they were actually selecting for — and why most startups optimize for the wrong signals entirely.Stripe's early hiring had almost nothing to do with resu",
        whyItMatters:
          "Stripe's early hiring had almost nothing to do with resumes. This piece reverse-engineers what they actually selected for and why most startups optimize for the wrong signals entirely.",
        category: "hiring",
        position: 2,
      },
      {
        id: "s5-3",
        title: "Why Most Products Die in the Gap Between MVP and Scale",
        url: "https://www.reforge.com/blog/mvp-to-scale-gap",
        source: "Reforge",
        whyItMatters:
          "Everyone celebrates getting to MVP. Nobody talks about the brutal middle phase where the thing works but doesn't grow. This names the traps clearly.",
        category: "product",
        position: 3,
      },
      {
        id: "s5-4",
        title: "The CEO Who Runs the Company Without Being in Every Room",
        url: "https://www.lennysnewsletter.com/p/ceo-leverage-without-control",
        source: "Lenny's Newsletter",
        whyItMatters:
          "Scaling leadership is the hardest part of founder life and the least discussed. This is a concrete look at how operators create leverage without becoming the bottleneck.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s5-5",
        title: "The Quiet Collapse of the VC-Backed B2B Playbook",
        url: "https://www.thegeneralist.co/briefing/b2b-playbook-collapse",
        source: "The Generalist",
        whyItMatters:
          "The playbook of raise big, hire fast, grow through sales motion is unwinding. This is a sober look at what is replacing it and why founders who ignore the shift are in trouble.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n5-1",
        title:
          "I Left a $400K Job to Build in Public and Here's Everything I Learned in Q1",
        url: "#",
        source: "LinkedIn",
        offense:
          "Twelve bullet points. Three were about mindset. The salary figure was load-bearing.",
      },
      {
        id: "n5-2",
        title: "We Hit $1K MRR — Here Are the 17 Lessons That Got Us Here",
        url: "#",
        source: "Substack",
        offense:
          "Seventeen lessons is fourteen too many. Lesson one was charge more. The other sixteen were variations on the theme.",
      },
      {
        id: "n5-3",
        title:
          "Why AI Will Replace 80% of Your Team (And Why That Is Actually Great)",
        url: "#",
        source: "Medium",
        offense:
          "No cited research. No actual data. The 80% figure appeared in paragraph one and was never mentioned again.",
      },
    ],
  },

  {
    weekOf: "2025-03-24",
    noiseCount: 1284,
    signalCount: 5,
    ratio: 256.8,
    note: "AI wrapper season in full swing. Product Hunt alone logged 312 launches.",
    signal: [
      {
        id: "s1-1",
        title: "The Founder Loneliness Problem Nobody Talks About",
        url: "https://review.firstround.com/founder-loneliness",
        source: "First Round Review",
        whyItMatters:
          "This is the most honest piece on isolation at the top in years. Not a listicle, not a hot take — actual interviews with founders who've been through it. Worth reading slowly.",
        category: "leadership",
        position: 1,
      },
      {
        id: "s1-2",
        title: "How to Know When Your Positioning Is Actually Working",
        url: "https://lenny.substack.com/p/positioning",
        source: "Lenny's Newsletter",
        whyItMatters:
          "Most positioning advice stops at the framework. This one shows you what working positioning looks like in the market — the signals are subtler than you'd think.",
        category: "market",
        position: 2,
      },
      {
        id: "s1-3",
        title: "Why Your Series B Is Harder Than Your Series A",
        url: "https://a16z.com/series-b-harder",
        source: "a16z",
        whyItMatters:
          "Clear-eyed breakdown of why the metrics that got you funded at A won't get you funded at B. The part about investor narrative shift is something most founders don't see coming.",
        category: "fundraising",
        position: 3,
      },
      {
        id: "s1-4",
        title: "The Hire That Almost Broke My Company",
        url: "https://www.lennyrachitsky.com/p/bad-hire",
        source: "Lenny's Newsletter",
        whyItMatters:
          "Every founder has one of these stories. This is the first one I've read that actually dissects what went wrong in the room where the hire was decided — not just the aftermath.",
        category: "hiring",
        position: 4,
      },
      {
        id: "s1-5",
        title: "What Crunchbase Data Actually Says About Startup Survival",
        url: "https://techcrunch.com/startup-survival-data",
        source: "TechCrunch",
        whyItMatters:
          "Skip the headline. The survival curve by sector in the middle of this piece is the part that matters. Bookmark it before your next board meeting.",
        category: "market",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n1-1",
        title: "10 AI Tools Every Founder Needs in 2025 (You Won't Believe #7)",
        url: "#",
        source: "LinkedIn",
        offense:
          "A numbered list of tools the author has never used, written by an AI, promoted by a newsletter about AI productivity.",
      },
      {
        id: "n1-2",
        title: "Why I Quit My $500K Job to Build My Dream Startup",
        url: "#",
        source: "Medium",
        offense:
          "3,200 words. Zero product information. Eight mentions of 'purpose.' One affiliate link to a productivity app.",
      },
      {
        id: "n1-3",
        title: "The Founder's Guide to Authentic Storytelling in the Age of AI",
        url: "#",
        source: "Substack",
        offense:
          "Written entirely by ChatGPT. No edits. Published in 4 minutes.",
      },
    ],
  },
  {
    weekOf: "2025-03-17",
    noiseCount: 1197,
    signalCount: 5,
    ratio: 239.4,
    note: "Three major 'State of Startups' reports dropped simultaneously. Each contradicted the others.",
    signal: [
      {
        id: "s2-1",
        title: "What I Learned Firing My First VP",
        url: "https://review.firstround.com/firing-vp",
        source: "First Round Review",
        whyItMatters:
          "The tactical detail here is unusually honest. The part about what the board said vs. what they meant is something I've lived personally.",
        category: "leadership",
        position: 1,
      },
      {
        id: "s2-2",
        title: "How Figma Kept Product Quality as It Scaled",
        url: "https://coda.io/figma-quality",
        source: "Coda",
        whyItMatters:
          "Not a 'culture deck' piece. Actual process changes, actual tradeoffs they made. The section on design review cadence is replicable.",
        category: "product",
        position: 2,
      },
      {
        id: "s2-3",
        title: "The Quiet Signals Your Investors Are Losing Confidence",
        url: "https://a16z.com/investor-signals",
        source: "a16z",
        whyItMatters:
          "Most of these signals are things you can catch early if you know what you're looking for. Most founders catch them too late.",
        category: "fundraising",
        position: 3,
      },
      {
        id: "s2-4",
        title: "The Contrarian Case for Slowing Down Before Series A",
        url: "https://www.nfx.com/post/slow-down",
        source: "NFX",
        whyItMatters:
          "Goes against almost everything you'll hear in SF right now. Read it and decide for yourself — but at least read the argument.",
        category: "fundraising",
        position: 4,
      },
      {
        id: "s2-5",
        title: "Rethinking the All-Hands Meeting",
        url: "https://www.notion.com/all-hands",
        source: "Notion",
        whyItMatters:
          "Surprisingly practical. The bit about separating information-sharing from alignment-building changed how I think about the format.",
        category: "leadership",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n2-1",
        title: "I Talked to 1,000 Founders and Here's What They All Said",
        url: "#",
        source: "Substack",
        offense:
          "Survey of 23 founders, none of whom are named, from a newsletter with 400 subscribers. '1,000' is in the headline.",
      },
      {
        id: "n2-2",
        title: "The Future of Startups Is Community-Led Growth",
        url: "#",
        source: "LinkedIn",
        offense:
          "Fourth post this month about community-led growth by someone who has never built a community.",
      },
      {
        id: "n2-3",
        title: "How to Get 10,000 Followers in 30 Days as a Founder",
        url: "#",
        source: "Twitter/X thread",
        offense:
          "The strategy is 'post every day.' The author has 847 followers.",
      },
    ],
  },
  {
    weekOf: "2025-03-10",
    noiseCount: 1143,
    signalCount: 5,
    ratio: 228.6,
    note: "South by Southwest week. Every newsletter had a take. Most were identical.",
    signal: [
      {
        id: "s3-1",
        title: "What Board Members Actually Think During Your Presentation",
        url: "https://review.firstround.com/board-presentation",
        source: "First Round Review",
        whyItMatters:
          "Read this before your next board meeting. The gap between what founders present and what boards actually evaluate is wider than most people think.",
        category: "leadership",
        position: 1,
      },
      {
        id: "s3-2",
        title: "The Market Map Nobody Wants to Show You",
        url: "https://a16z.com/market-map",
        source: "a16z",
        whyItMatters:
          "Useful data on how market positioning actually affects fundraising outcomes. The category creation vs. category entry analysis is particularly good.",
        category: "market",
        position: 2,
      },
      {
        id: "s3-3",
        title: "Your Reference Checks Are Probably Useless",
        url: "https://www.lennyrachitsky.com/p/reference-checks",
        source: "Lenny's Newsletter",
        whyItMatters:
          "This is a process failure most founders inherit without questioning. The alternative approach in section three is worth testing on your next hire.",
        category: "hiring",
        position: 3,
      },
      {
        id: "s3-4",
        title: "Stripe's First 10 Hires and What They Got Wrong",
        url: "https://www.stripe.com/blog/first-hires",
        source: "Stripe Blog",
        whyItMatters:
          "More honest than most company blog posts. The part about the hires that didn't work out is the part worth reading.",
        category: "hiring",
        position: 4,
      },
      {
        id: "s3-5",
        title: "When to Pivot and When to Persist",
        url: "https://www.ycombinator.com/library/pivot",
        source: "Y Combinator",
        whyItMatters:
          "Most pivot frameworks are vague. This one has specific signals and a decision tree that's actually usable in the room where the decision has to get made.",
        category: "product",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n3-1",
        title: "SXSW 2025: The 47 Biggest Takeaways for Founders",
        url: "#",
        source: "Newsletter",
        offense:
          "Written from home. Author did not attend SXSW. Sources: other newsletters that also did not attend.",
      },
      {
        id: "n3-2",
        title: "Why Every Startup Needs a Chief AI Officer in 2025",
        url: "#",
        source: "Forbes",
        offense:
          "Sponsored content. The CAIO being interviewed runs a firm that helps companies hire CAIOs.",
      },
      {
        id: "n3-3",
        title: "The Morning Routine That Helped Me Build a $10M ARR Business",
        url: "#",
        source: "Medium",
        offense:
          "Cold plunge, journaling, 4 AM wake-up. The $10M ARR figure appears once, in the headline, and is never mentioned again.",
      },
    ],
  },
  {
    weekOf: "2025-03-03",
    noiseCount: 1089,
    signalCount: 5,
    ratio: 217.8,
    note: "First week of March. Q1 pressure starting to show in founder content — more anxiety, more listicles.",
    signal: [
      {
        id: "s4-1",
        title: "The Honest Post-Mortem: What We Got Wrong at $5M ARR",
        url: "https://www.lennyrachitsky.com/p/post-mortem",
        source: "Lenny's Newsletter",
        whyItMatters:
          "Post-mortems usually come after a company dies. This one came after a near-miss. The section on the decisions that almost ended them is unusually candid.",
        category: "leadership",
        position: 1,
      },
      {
        id: "s4-2",
        title: "The Hidden Cost of Your Investor Composition",
        url: "https://a16z.com/investor-composition",
        source: "a16z",
        whyItMatters:
          "Who is on your cap table matters more than the valuation. This piece finally quantifies why — and what it costs when the composition is wrong.",
        category: "fundraising",
        position: 2,
      },
      {
        id: "s4-3",
        title: "Sequoia's Framework for Evaluating Market Timing",
        url: "https://www.sequoiacap.com/article/market-timing",
        source: "Sequoia",
        whyItMatters:
          "The timing question is always there in the room and almost never answered well. This framework at least gives you a language for the conversation.",
        category: "market",
        position: 3,
      },
      {
        id: "s4-4",
        title: "What Happens to Your Team When You Raise Too Much",
        url: "https://review.firstround.com/raise-too-much",
        source: "First Round Review",
        whyItMatters:
          "The cultural effects of overcapitalization are real and underreported. This is the first piece I've read that treats it seriously.",
        category: "leadership",
        position: 4,
      },
      {
        id: "s4-5",
        title: "The Art of the Async Update",
        url: "https://www.notion.com/async-update",
        source: "Notion",
        whyItMatters:
          "Not about Notion. Actually useful. The format for weekly investor updates in section two is something I've started using.",
        category: "product",
        position: 5,
      },
    ],
    noise: [
      {
        id: "n4-1",
        title:
          "I Used AI to Automate My Entire Business and Here's What Happened",
        url: "#",
        source: "LinkedIn",
        offense:
          "The business is a newsletter. The automation is a tool that reposts his own tweets. Views: 84,000.",
      },
      {
        id: "n4-2",
        title: "Growth Hacking Is Dead. Long Live Authentic Growth.",
        url: "#",
        source: "Substack",
        offense:
          "The author's definition of authentic growth includes buying newsletter swaps and cold DM sequences.",
      },
      {
        id: "n4-3",
        title: "Why I Turned Down $10M to Stay True to My Vision",
        url: "#",
        source: "Twitter/X thread",
        offense:
          "No offer was received. The '$10M' is a hypothetical posed in paragraph four.",
      },
    ],
  },
];

export function getCurrentWeek(): NoiseWeek {
  return weeks[0];
}

export function getRatioHistory(): { week: string; ratio: number }[] {
  return [...weeks].reverse().map((w) => ({
    week: w.weekOf,
    ratio: w.ratio,
  }));
}

export function getWeekByDate(date: string): NoiseWeek | undefined {
  return weeks.find((w) => w.weekOf === date);
}

// ── Weekly Dilemma ────────────────────────────────────────────────────────────

export const dilemmas: Dilemma[] = [
  {
    id: "d2026-12-28",
    weekOf: "2026-12-28",
    context:
      "We are a 19-person fleet software company. A former co-founder still holds 11% and filed a petition last month. The tribunal told us to keep the current shareholding until the next hearing. A lead will write a $6 million check if we close in January. Counsel says a new issuance may conflict with that order. Cash lasts 11 weeks.",
    decision:
      "Issue the new shares and close the round, or wait for the hearing and risk missing payroll?",
    stakes:
      "Closing the round may violate the order. Waiting keeps the cap table still and can leave the company without cash.",
    submittedBy: "Seed founder, fleet software",
  },
  {
    id: "d2026-09-28",
    weekOf: "2026-09-28",
    context:
      "We are a 22-person B2B agent company at $1.8M ARR closing a Series A in five weeks. Our lead wants a Chief AI Officer announce before the close so the syndicate can sell an AI-native C-suite story. Eng says the bottleneck is three senior ICs who can own harnesses and evals. We have one open exec slot in the model.",
    decision:
      "Hire the CAIO the lead is pitching, or fill the slot with builder ICs and risk looking under-led in partner meetings?",
    stakes:
      "The CAIO may lock the round and stall shipping. Builder ICs may improve the product and undercut the narrative the lead is selling upstairs.",
    submittedBy: "Seed founder, B2B agents",
  },
  {
    id: "d2026-09-14",
    weekOf: "2026-09-14",
    context:
      "We are a 28-person B2B SaaS team at $2.4M ARR, flat for two quarters. We raised $18M at a $90M post 20 months ago. Two enterprise logos drive 40% of revenue and both renewals are soft. A growth fund will lead a $12M extension at a flat round if we keep headcount and ship an AI agent packaging story. Our gut says we need to cut to ~14, rebuild GTM around one ICP, and raise smaller later — Lightfield-style — but the board wants the extension closed this month.",
    decision:
      "Take the flat extension and keep the team, or cut hard now and risk the board fight / fundraising gap?",
    stakes:
      "The extension buys runway into a story we do not believe. The cut buys honesty and may strand us without a lead for 6–9 months.",
    submittedBy: "Series A founder, B2B SaaS",
  },
  {
    id: "d2026-04-20",
    weekOf: "2026-04-20",
    context:
      "We're a 12-person team building devtools. A strategic wants to lead at a $45M pre with a $15M check. They expect a board seat and want us to prioritize an integration with their cloud marketplace before two enterprise pilots close. Our last round was $6M on a $24M cap 14 months ago. We're at $1.1M ARR, roughly flat quarter-over-quarter but NRR is 118%.",
    decision:
      "Take the strategic-led round now, or raise a smaller insider extension and keep the roadmap customer-led?",
    stakes:
      "The strategic money could open distribution—or turn us into a feature team with a cap table we can't unwind.",
    submittedBy: "Seed founder, developer tools",
  },
  {
    id: "d2026-03-30",
    weekOf: "2026-03-30",
    context:
      "We have a term sheet from a brand-name fund at a $28M pre-money. Our existing lead says they'll follow but won't re-lead. The new investor wants to install an outside CFO as a condition of closing. We're at $1.8M ARR, growing 15% month-over-month. We don't think we need a CFO yet, but the capital extends runway from 8 months to 26.",
    decision:
      "Take the money on their terms, or keep looking with 8 months of runway left?",
    stakes:
      "If we pass, we may not find another lead in time. If we take it, we're committing to a CFO hire we didn't choose and may not need.",
    submittedBy: "Series A founder, enterprise SaaS",
  },
];

export function getCurrentDilemma(): Dilemma {
  return dilemmas[0];
}

// ── Honest Benchmarks ─────────────────────────────────────────────────────────

export const benchmarks: BenchmarkStage[] = [
  {
    stage: "Pre-Seed",
    period: "Q1 2026",
    raised: "$750K–$1.2M",
    arr: "Pre-revenue or <$50K",
    growth: "N/A",
    runway: "12–15 mo",
    teamSize: "2–4",
    note: "Most deals are founder-led, friends-and-family, or angel syndicates. Deck-stage is still possible but increasingly rare without a working prototype.",
  },
  {
    stage: "Seed",
    period: "Q1 2026",
    raised: "$2M–$4M",
    arr: "$150K–$600K",
    growth: "3–5x YoY",
    runway: "18–24 mo",
    teamSize: "6–12",
    note: "Bar has moved up significantly. Investors want real signal — paying customers, not just pilots. $0 ARR seed rounds are the exception, not the rule.",
  },
  {
    stage: "Series A",
    period: "Q1 2026",
    raised: "$8M–$15M",
    arr: "$1M–$2.5M",
    growth: "2.5–4x YoY",
    runway: "18–24 mo",
    teamSize: "15–30",
    note: "The A is a bet on repeatability. Investors want to see the GTM motion working — not just that you closed deals, but that you can close them again without the founder in every call.",
  },
  {
    stage: "Series B",
    period: "Q1 2026",
    raised: "$25M–$50M",
    arr: "$6M–$15M",
    growth: "2–3x YoY",
    runway: "24–30 mo",
    teamSize: "40–80",
    note: "Scale mode. You're hiring ahead of the curve. Investors are pricing the path to $100M ARR. If you can't show how you get there in 3–4 years, the conversation stalls.",
  },
];

// ── Noise Leaderboard ─────────────────────────────────────────────────────────

export const noiseSources: NoiseSource[] = [
  {
    rank: 1,
    name: "LinkedIn (founder content)",
    noiseScore: 94,
    verdict:
      "The world's largest performance venue for founders who haven't shipped yet.",
    tier: "high",
  },
  {
    rank: 2,
    name: "Medium (startup category)",
    noiseScore: 83,
    verdict:
      "Where frameworks go to retire. Every post ends with a call to follow the author.",
    tier: "high",
  },
  {
    rank: 3,
    name: "Twitter/X (startup discourse)",
    noiseScore: 77,
    verdict:
      "Hot takes with the shelf life of a news cycle. The ratio of assertion to evidence is historic.",
    tier: "high",
  },
  {
    rank: 4,
    name: "Generic VC blogs",
    noiseScore: 68,
    verdict:
      "Portfolio updates dressed as market insight. Useful for knowing what they've already funded.",
    tier: "high",
  },
  {
    rank: 5,
    name: "TechCrunch",
    noiseScore: 57,
    verdict:
      "Funding announcements are news. The surrounding content is mostly noise at speed.",
    tier: "medium",
  },
  {
    rank: 6,
    name: "Substack (avg)",
    noiseScore: 44,
    verdict:
      "Wide variance. The best are excellent. The rest are LinkedIn posts with paragraph breaks.",
    tier: "medium",
  },
  {
    rank: 7,
    name: "Y Combinator (content)",
    noiseScore: 31,
    verdict:
      "Founder-tested heuristics. Ages reasonably well. Occasionally overfits to the YC archetype.",
    tier: "medium",
  },
  {
    rank: 8,
    name: "NFX",
    noiseScore: 22,
    verdict:
      "Network effects as a lens on everything. Works more often than it should.",
    tier: "low",
  },
  {
    rank: 9,
    name: "Lenny's Newsletter",
    noiseScore: 19,
    verdict:
      "The rare practitioner voice that doesn't overstay its welcome. Consistently worth opening.",
    tier: "low",
  },
  {
    rank: 10,
    name: "First Round Review",
    noiseScore: 16,
    verdict:
      "The gold standard for operator-sourced insight. Slow cadence, high signal.",
    tier: "low",
  },
];
