import type { Article } from "./articles-types";

// Day 1 of the daily 10 articles programme, 30 Dec 2026, Batch A.
// Research sheets: goal hidden_files/research/2026-12-30.md.
export const articles20261230: Article[] = [
  {
    slug: "how-much-house-can-you-afford",
    title: "How Much House Can You Afford? A Clear Budget Method",
    seoTitle: "How Much House Can I Afford? The 28/36 Budget Method",
    metaDescription: "Work out how much house you can afford using income, debts, taxes, insurance and the 28/36 planning rule, with a worked example and comfort checks.",
    categorySlug: "buying",
    subcategory: "Home Buying Process",
    country: "United States",
    excerpt: "A lender approval is not the same as a comfortable budget. This method starts with your income and debts, then tests the full monthly payment before you fall for a listing.",
    quickAnswer: "A common planning starting point is the 28/36 rule: keep the full housing payment at or below 28 percent of gross monthly income, and housing plus all other debt payments at or below 36 percent. Use the smaller figure, then subtract taxes, insurance and fees to see what is left for principal and interest.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-how-much-house-can-you-afford.webp", alt: "A couple reviewing home buying paperwork with a calculator and laptop at a table" },
    sections: [
      {
        heading: "Start With the Monthly Payment, Not the Price",
        paragraphs: [
          "Most buyers shop by purchase price, but the bill that shapes your life is the monthly payment. That payment is usually more than principal and interest. It can include property taxes, homeowners insurance, mortgage insurance, and homeowners association dues. Two homes at the same price can carry very different monthly costs if their tax bills, insurance risk or association fees differ.",
          "So work backwards. First find a monthly housing payment you can carry without squeezing savings, childcare, transport and ordinary life. Only then translate that payment into a loan size and a price range. This order protects you from the common trap of qualifying for a loan that leaves no room to actually live in the home.",
        ],
      },
      {
        heading: "The 28/36 Rule, Explained Plainly",
        paragraphs: [
          "The 28/36 rule is a long-standing planning guideline, not a law and not a promise of approval. The first number says your full housing payment should stay at or below 28 percent of gross monthly income, meaning income before tax. The second says housing plus every other recurring debt payment, such as car loans, student loans, minimum credit card payments and court-ordered payments, should stay at or below 36 percent.",
          "The Consumer Financial Protection Bureau defines debt-to-income ratio in the same basic way: monthly debt payments divided by gross monthly income. Lenders and loan programs set their own limits, and some approve higher ratios with strong credit, reserves or other compensating factors. Approval at a higher ratio does not automatically make the payment comfortable.",
        ],
        table: {
          headers: ["Test", "What it counts", "Planning ceiling"],
          rows: [
            ["Front-end ratio", "Principal, interest, property tax, insurance, mortgage insurance and HOA dues", "28 percent of gross monthly income"],
            ["Back-end ratio", "The full housing payment plus other recurring debt payments", "36 percent of gross monthly income"],
            ["Comfort test", "Take-home pay left after housing, debts, bills and savings", "Your own household decision"],
          ],
        },
      },
      {
        heading: "A Worked Example With Round Numbers",
        paragraphs: [
          "Suppose a household earns 90,000 dollars a year before tax. That is 7,500 dollars a month. Twenty-eight percent of 7,500 is 2,100 dollars, so the front-end ceiling for the full housing payment is 2,100 dollars. Thirty-six percent is 2,700 dollars. If the household already pays 450 dollars a month toward a car loan and credit card minimums, the back-end test leaves 2,250 dollars for housing. The smaller figure binds, so the planning ceiling stays 2,100 dollars.",
          "That 2,100 dollars is not all mortgage. If property tax, insurance and association dues are estimated at 450 dollars a month, about 1,650 dollars remains for principal and interest. The loan that payment supports depends on the interest rate and term a lender actually quotes you, which is why this guide does not print a price from a dated rate. Run your own quoted rate through a mortgage calculator, then add your down payment to see a realistic price range.",
        ],
        bullets: [
          "Gross monthly income: annual income divided by 12, combining borrowers on the loan",
          "Front-end ceiling: gross monthly income multiplied by 0.28",
          "Back-end ceiling: gross monthly income multiplied by 0.36, minus other debt payments",
          "Use the smaller ceiling, then subtract tax, insurance, mortgage insurance and HOA dues",
        ],
      },
      {
        heading: "Costs the Ratios Ignore",
        paragraphs: [
          "Ratios use pre-tax income and ignore much of real life. They do not count utilities, maintenance, repairs, commuting costs, childcare, health costs or the savings you need for emergencies and retirement. A payment that passes a lender test can still fail your household if it consumes every spare dollar.",
          "Upfront cash matters just as much. Beyond the down payment, buyers usually face closing costs, moving costs and early repairs. Keep an emergency reserve after closing rather than spending every saved dollar to reach a price. If buying at your ceiling would empty your reserves, the honest affordable price is lower.",
        ],
      },
      {
        heading: "How to Use Your Number Well",
        paragraphs: [
          "Take your payment ceiling to a lender for a written pre-approval, and ask the lender to show payments with taxes, insurance and any mortgage insurance included, not principal and interest alone. Then set your search filters by estimated monthly cost where the portal allows it, and recheck the tax and insurance figures for each serious home.",
          "Finally, stress-test the budget. Could you still pay if insurance rose, a car needed replacing, or income dipped for a few months? If the answer is no, shop below the ceiling. The right house is the one you can keep comfortably, not the largest one a formula allows.",
        ],
      },
    ],
    checklist: [
      "Calculate gross monthly income for everyone who will be on the loan",
      "Apply both the 28 percent and 36 percent tests and use the smaller result",
      "Subtract estimated tax, insurance, mortgage insurance and HOA dues",
      "Keep closing costs, moving costs and an emergency reserve outside the price",
      "Get a written pre-approval that shows the full monthly payment",
    ],
    faqs: [
      { question: "Is the 28/36 rule a legal limit?", answer: "No. It is a planning guideline. Lenders and loan programs set their own debt-to-income limits, and some approve higher ratios. A higher approval is not proof the payment fits your household budget." },
      { question: "Does affordability include property tax and insurance?", answer: "Yes. The housing payment in the front-end test includes principal, interest, property taxes, homeowners insurance, and mortgage insurance or HOA dues where they apply." },
      { question: "Should I use gross or take-home income?", answer: "The 28/36 ratios use gross income before tax, because that is how lenders calculate debt-to-income. Run a second comfort check against take-home pay and real monthly bills before you commit." },
      { question: "What if my debts are high?", answer: "High recurring debts shrink the back-end ceiling and can make it the binding limit. Paying down a monthly obligation before buying can raise your comfortable budget more safely than stretching the ratio." },
    ],
    internalLinks: [
      { label: "Buying Property hub", href: "/buying/" },
      { label: "Mortgage affordability calculator", href: "/calculators/mortgage-affordability/" },
      { label: "First-time home buyer process in the United States", href: "/guides/first-time-home-buyer-process-united-states/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau: owning a home", url: "https://www.consumerfinance.gov" },
      { label: "U.S. Department of Housing and Urban Development", url: "https://www.hud.gov" },
    ],
  },
  {
    slug: "what-to-fix-before-selling-your-house",
    title: "What to Fix Before Selling Your House, and What to Skip",
    seoTitle: "What to Fix Before Selling Your House (and What to Skip)",
    metaDescription: "A practical triage for pre-listing repairs: fix safety, water and broken items, freshen paint and photos, and skip big remodels buyers would rather choose themselves.",
    categorySlug: "selling",
    subcategory: "Preparing a Home for Sale",
    country: "Global",
    excerpt: "The repairs that help a sale are rarely the biggest ones. Sort every job into fix, freshen or skip, and spend where buyers and inspectors actually look.",
    quickAnswer: "Fix anything unsafe, leaking or broken, because buyers and inspectors will flag it. Freshen what looks tired in photos, such as paint, caulk, lighting and cleaning. Skip full remodels and taste-driven upgrades, because buyers often prefer to choose finishes themselves and the cost rarely returns in full before a sale.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-what-to-fix-before-selling-your-house.webp", alt: "Two people painting an interior wall white while preparing a home for sale" },
    sections: [
      {
        heading: "Use a Three-List Triage Before Spending",
        paragraphs: [
          "Walk through your home as a buyer would, starting from the street. Then sort every possible job into three lists. Fix it: items that are unsafe, leaking, broken or likely to be flagged by an inspector or a lender. Freshen it: items that work but look tired in person and in listing photos. Skip it: expensive projects whose finishes a buyer would rather choose, or that push your home beyond what nearby homes offer.",
          "Compare your lists with recently sold homes nearby, especially their photos. Your competition is not the best house in town. It is the homes a buyer will tour on the same weekend at a similar price. Spend to stand comfortably in that set, not to outbuild it.",
        ],
      },
      {
        heading: "Fix These First: Safety, Water and Broken Things",
        paragraphs: [
          "Water problems worry buyers more than almost anything else, because small leaks can hide larger damage. Deal with active roof leaks, dripping taps, running toilets, stains that point to a current leak, damp smells and gutters that dump water beside the foundation. Fix the source, not only the stain, and keep receipts that show what was done.",
          "Safety and function come next: loose railings, broken steps, missing or dead smoke and carbon monoxide alarms where required, exposed wiring, dead outlets, doors and windows that will not latch or open, and appliances or heating and cooling systems that do not work. Have major systems serviced if they are due, change filters, and keep the paperwork for buyers.",
        ],
        bullets: [
          "Active leaks, water stains with a live source, damp and drainage problems",
          "Safety items: alarms, railings, steps, wiring, trip hazards",
          "Anything broken that a buyer will touch: doors, windows, taps, switches, garage door",
          "Heating, cooling and roof issues an inspector or appraiser is likely to raise",
        ],
      },
      {
        heading: "Freshen What Shows in Photos",
        paragraphs: [
          "Listing photos decide whether buyers book a viewing, so low-cost cosmetic work earns its place. A deep clean, decluttering, fresh neutral paint where walls are scuffed, new caulk in kitchens and bathrooms, consistent working light bulbs, and a tidy front door and entry all signal a cared-for home. Clean windows, floors and grout read as maintenance, even when finishes are dated.",
          "Small kitchen and bathroom refreshes can help: new cabinet hardware, a repaired drawer, a faucet that does not drip, a sound toilet seat and a working bath fan. The goal is clean, bright and functioning, not a showroom. Stop before the project becomes a remodel with permits, delays and taste risk.",
        ],
      },
      {
        heading: "Skip the Big Remodel Before Listing",
        paragraphs: [
          "A full kitchen or bathroom remodel, an addition, new windows that already work, or luxury finishes beyond the neighbourhood standard usually cost more than they return in a quick sale. They also take weeks, invite permit and contractor risk, and choose colours and layouts for a buyer you have not met. Dated but clean and working rooms are a pricing conversation, not an emergency.",
          "The same logic applies to half-finished projects. A partly renovated room reads as a problem to solve, and buyers discount it harder than a dated room. Either finish a started project properly or present it honestly and price for it. Never cover a known defect with paint or filler and hope an inspection misses it.",
        ],
        table: {
          headers: ["Decision", "Typical items", "Why"],
          rows: [
            ["Fix", "Leaks, safety items, broken doors, dead systems", "Inspectors, lenders and buyers will flag them"],
            ["Freshen", "Paint, caulk, cleaning, lighting, entry, small hardware", "Improves photos and first impressions cheaply"],
            ["Skip", "Full remodels, additions, luxury upgrades, working windows", "Cost and taste risk rarely return before sale"],
          ],
        },
      },
      {
        heading: "Fix, Disclose, or Price It In",
        paragraphs: [
          "Some problems are too large to fix before listing, such as major structural or roof work. In that case get a written quote if you can, disclose what you know as your local law requires, and price the home with the issue in the open. Disclosure rules differ by country, state and province, so check the exact form and duties where the home is located before you list.",
          "Check permits before starting electrical, plumbing, roofing or structural work, and keep invoices and warranties in a simple file for buyers. A short, honest paper trail builds more confidence than a rushed renovation. When a repair is a close call, ask three questions: will an inspector flag it, will it show in photos, and can it be finished well before listing? Two yes answers usually mean do it.",
        ],
      },
    ],
    checklist: [
      "Walk the home as a buyer and write fix, freshen and skip lists",
      "Repair leaks, safety items and anything broken before cosmetic work",
      "Clean deeply, declutter, and freshen paint, caulk and lighting",
      "Skip full remodels and taste-driven upgrades before listing",
      "Disclose known defects as local law requires and keep repair receipts",
    ],
    faqs: [
      { question: "Should I remodel the kitchen before selling?", answer: "Usually no. A full remodel is slow, expensive and taste-specific. A clean, bright, functioning kitchen with small refreshes normally presents better value before a sale." },
      { question: "What repairs matter most to buyers?", answer: "Safety items, water problems and anything broken. Those raise inspection, lending and hidden-damage concerns, while dated but working finishes are mainly a pricing discussion." },
      { question: "Is painting before selling worth it?", answer: "Fresh neutral paint where walls are scuffed or strongly coloured is one of the cheapest ways to improve photos and first impressions. Painting over a leak stain without fixing the leak is not." },
      { question: "Should I fix a defect or disclose it?", answer: "Fix small and safety-related defects. For large known problems, disclose as your local law requires, get a quote if practical, and price honestly rather than hiding the issue." },
    ],
    internalLinks: [
      { label: "Selling Property hub", href: "/selling/" },
      { label: "Preparing a home for sale: a practical guide", href: "/guides/preparing-a-home-for-sale/" },
      { label: "Selling costs calculator", href: "/calculators/selling-costs/" },
    ],
    sources: [
      { label: "National Association of Realtors", url: "https://www.nar.realtor" },
      { label: "U.S. Environmental Protection Agency: lead safety", url: "https://www.epa.gov" },
    ],
  },
  {
    slug: "how-much-rent-can-you-afford",
    title: "How Much Rent Can You Afford? The 30 Percent Rule",
    seoTitle: "How Much Rent Can I Afford? 30% Rule and 40x Rule",
    metaDescription: "Calculate a comfortable rent using the 30 percent rule, the landlord 40x income screen, utilities, debts and move-in cash, with worked examples.",
    categorySlug: "renting",
    subcategory: "Rental Affordability",
    country: "United States",
    excerpt: "The rent a landlord will approve and the rent your budget can carry are two different numbers. This guide works out both, then adds utilities, debts and move-in cash.",
    quickAnswer: "A common ceiling is rent plus utilities at or below 30 percent of gross monthly income, the line the U.S. Department of Housing and Urban Development uses to define a cost-burdened household. Many landlords also screen for annual income of about 40 times the monthly rent. Treat both as ceilings, then lower the target if debts or bills are heavy.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-how-much-rent-can-you-afford.webp", alt: "A hand holding apartment keys in front of an open doorway" },
    sections: [
      {
        heading: "The 30 Percent Rule and Where It Comes From",
        paragraphs: [
          "The standard affordability line is 30 percent of gross income for housing costs. The U.S. Department of Housing and Urban Development counts a household as cost-burdened when housing costs pass 30 percent of income, and severely cost-burdened above 50 percent. Housing costs in that measure include utilities, not rent alone.",
          "That origin matters. The 30 percent line is a measurement of strain from housing policy, not a personal finance law and not a target to aim for. If you can rent well below it, the spare money can clear debt, build savings or shorten a commute in other ways. If local rents force you above it, the rule still helps you see the trade-off clearly.",
        ],
      },
      {
        heading: "The Landlord Screen: 40x and 3x Rules",
        paragraphs: [
          "Many landlords, especially in large cities, ask for gross annual income of at least 40 times the monthly rent. The arithmetic is the same as rent at 30 percent of gross monthly income, but applied to rent only, without utilities. Others use monthly income of about three times the rent, a slightly easier screen.",
          "Passing a landlord screen only means you qualify to apply. It says nothing about your car payment, student loan, childcare or savings goals. Work out the landlord number so you know where you can apply, then work out your own comfortable number before you tour homes at the top of the range.",
        ],
        table: {
          headers: ["Rule", "Formula", "What it ignores"],
          rows: [
            ["30 percent rule", "Gross monthly income x 0.30, minus utilities and renters insurance", "Your other debts and savings goals"],
            ["40x landlord screen", "Gross annual income divided by 40", "Utilities, debts and take-home pay"],
            ["3x landlord screen", "Gross monthly income divided by 3", "Utilities, debts and take-home pay"],
            ["Debt-aware budget", "Housing plus debt payments kept within a share of income you choose", "Nothing, if you list every payment honestly"],
          ],
        },
      },
      {
        heading: "A Worked Example",
        paragraphs: [
          "On a gross salary of 60,000 dollars a year, gross monthly income is 5,000 dollars. Thirty percent is 1,500 dollars for rent plus utilities. If utilities and renters insurance are expected to cost about 200 dollars a month, the rent itself caps near 1,300 dollars under that rule. The 40x screen gives the same 1,500 dollars for rent alone, which shows why the two numbers differ once utilities are real.",
          "Now add debts. If you pay 500 dollars a month toward a car loan and credit cards, a 1,500 dollar housing cost brings housing plus debts to 2,000 dollars, or 40 percent of gross income, before food, transport and savings. Many households would choose a lower rent, a roommate, or a cheaper area until a debt is cleared. The formula did not change. Your life around it did.",
        ],
      },
      {
        heading: "Count Move-In Cash, Not Only Monthly Rent",
        paragraphs: [
          "Renting has upfront costs that monthly rules ignore: first month of rent, a security deposit where charged, application or holding fees where lawful, utility deposits, moving costs and basic furnishings. Ask what is due before keys are handed over, what the deposit covers, and which utilities you must place in your name.",
          "Also price the full location. A cheaper rent with a long paid commute, parking fees or higher utility bills can cost more than a slightly higher rent near work. Compare total monthly cost and time, not the headline rent alone. Check what the lease says about rent increases, renewal, early termination and who pays for repairs before you sign.",
        ],
        bullets: [
          "Rent plus utilities and renters insurance against 30 percent of gross income",
          "Landlord income screen for the homes you plan to apply for",
          "Debt payments and savings goals against take-home pay",
          "Move-in cash: first rent, deposit, fees, utility deposits and moving",
          "Commute, parking and lease terms that change the real monthly cost",
        ],
      },
      {
        heading: "When Bending the Rule Makes Sense",
        paragraphs: [
          "Sometimes paying above 30 percent is a deliberate, temporary choice: a short lease near a new job, a safer area, or a home that removes a second car. The key is to name what the extra rent buys, set a review date, and keep an emergency cushion. Bending the rule by accident, because a listing looked good, is how budgets quietly break.",
          "If every suitable home is above your ceiling, widen the search by area, size or sharing rather than signing a lease you cannot sustain. A lease is a fixed obligation. Missing rent damages your record and your next application far more than choosing a smaller place for a year.",
        ],
      },
    ],
    checklist: [
      "Calculate 30 percent of gross monthly income for rent plus utilities",
      "Subtract expected utilities and renters insurance to cap the rent itself",
      "Check the landlord income screen before paying application fees",
      "Test the rent against debts, take-home pay and savings goals",
      "Budget move-in cash and read increase, renewal and exit terms",
    ],
    faqs: [
      { question: "Is the 30 percent rent rule based on gross or net income?", answer: "Gross income before tax. That is the basis HUD and landlord screens use. Run a second check against take-home pay, because bills are paid from net income." },
      { question: "Does the 30 percent rule include utilities?", answer: "Yes, in the HUD measure housing costs include utilities. If rent excludes utilities, subtract expected bills first to find the rent you can carry." },
      { question: "What is the 40x rule for rent?", answer: "A landlord screen asking for gross annual income of at least 40 times the monthly rent. It equals rent at 30 percent of gross monthly income, but counts rent only." },
      { question: "How much rent can I afford on 60,000 dollars a year?", answer: "Thirty percent of gross monthly income is 1,500 dollars for rent plus utilities. With about 200 dollars of utilities and insurance, the rent ceiling is near 1,300 dollars before debts are considered." },
    ],
    internalLinks: [
      { label: "Renting and Leasing hub", href: "/renting/" },
      { label: "Buy vs rent calculator", href: "/calculators/buy-vs-rent/" },
      { label: "Tenant rights basics in the United Kingdom", href: "/guides/tenant-rights-basics-united-kingdom/" },
    ],
    sources: [
      { label: "U.S. Department of Housing and Urban Development", url: "https://www.hud.gov" },
      { label: "U.S. Census Bureau", url: "https://www.census.gov" },
    ],
  },
  {
    slug: "house-hacking-for-beginners",
    title: "House Hacking for Beginners: Live In One Unit, Rent the Rest",
    seoTitle: "House Hacking for Beginners: Rules, Loans and Risks",
    metaDescription: "House hacking explained without hype: buy a duplex to fourplex, live in one unit, rent the others, and understand occupancy rules, reserves, vacancy and risks.",
    categorySlug: "investing",
    subcategory: "House Hacking",
    country: "United States",
    excerpt: "House hacking can cut your housing cost, but it makes you a landlord in your own building. Here is how the loans, occupancy rules and real costs actually work.",
    quickAnswer: "House hacking means buying a home with more than one living space, living in part of it, and renting the rest. The classic version is a duplex, triplex or fourplex bought with an owner-occupied loan. You must genuinely live there under the loan terms, and rent helps with the payment rather than guaranteeing free housing.",
    readingMinutes: 8,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-house-hacking-for-beginners.webp", alt: "A two-storey suburban home with warm lights on at dusk" },
    sections: [
      {
        heading: "What House Hacking Is, and Is Not",
        paragraphs: [
          "House hacking is buying a property you will live in while tenants rent the part you do not use. That can be the other units of a duplex, triplex or fourplex, a legal accessory dwelling unit, or in some cases spare bedrooms. Because the property is your principal residence, owner-occupied loan programs may be available that a pure rental purchase cannot use.",
          "It is not a loophole for buying an investment property with a home loan while living elsewhere. Occupancy promises in loan documents are serious. Signing them without intending to live in the property is occupancy fraud, with consequences that can include the loan being called due and legal penalties. The strategy only works when the home is genuinely your home.",
        ],
      },
      {
        heading: "Loan Basics for Two to Four Units",
        paragraphs: [
          "FHA loans can be used for one to four unit properties that the borrower occupies as a principal residence. At least one borrower generally must move in within 60 days of closing and intend to live there at least a year. Conventional and VA programs have their own owner-occupancy and reserve rules, and lenders can add stricter requirements, so confirm current terms with a licensed lender before you offer.",
          "Lenders may count part of the rent from the other units when qualifying you, commonly a conservative share rather than the full rent, and the method depends on the program, leases and appraised market rent. Three and four unit FHA purchases face extra tests, including a self-sufficiency test and reserve requirements. A duplex is often the simpler first step because it avoids some of those hurdles.",
        ],
        bullets: [
          "Confirm the property is legally two to four units and zoned for the use",
          "Confirm occupancy timing and intent requirements in writing with the lender",
          "Ask how much rent the lender will count, and what leases or appraisal evidence it needs",
          "Ask about reserves, mortgage insurance and loan limits for the county and unit count",
        ],
      },
      {
        heading: "Run the Numbers Like a Landlord",
        paragraphs: [
          "Start with the full monthly cost: mortgage principal and interest, property tax, insurance, mortgage insurance where it applies, utilities you will pay, maintenance, and a vacancy allowance for the months a unit sits empty. Then subtract realistic rent from the other units, not the highest rent a listing agent hopes for. The gap is your true housing cost.",
          "Compare that gap with renting a similar place, and include the value of your time. You will screen tenants, collect rent, arrange repairs and handle the awkward fact that your tenants know where you live. If the numbers only work with full occupancy, no repairs and rent rises every year, they do not work.",
        ],
        table: {
          headers: ["Line", "Count it honestly"],
          rows: [
            ["Income", "Rent from other units, reduced for vacancy and late payment risk"],
            ["Housing cost", "Mortgage, tax, insurance, mortgage insurance and owner-paid utilities"],
            ["Operating cost", "Maintenance, repairs, lawn or snow care, management time or fees"],
            ["Reserves", "Cash kept aside for vacancy, appliances, roof and system failures"],
          ],
        },
      },
      {
        heading: "Legal and Practical Duties From Day One",
        paragraphs: [
          "Living on site does not exempt you from landlord law. Fair housing rules, screening law, deposit rules, habitability duties, notice periods and local rental registration or inspection requirements can all apply, and they vary by state and city. Use written leases, consistent screening criteria, separate records and a dedicated account for rent and expenses.",
          "Insurance needs attention too. Tell your insurer the property is owner-occupied with rented units, and ask what landlord liability and loss-of-rent cover you need. Check whether local rules limit short-term rentals if that is part of your plan, because a loan or zoning rule may prohibit the use you are counting on.",
        ],
      },
      {
        heading: "Who House Hacking Suits",
        paragraphs: [
          "It suits a buyer who wants a home first, can tolerate neighbours through the wall, has reserves beyond the down payment, and is willing to learn landlording on a small scale. It suits far fewer people than social media suggests. Privacy loss, repair calls and a difficult tenancy are part of the return.",
          "If the honest numbers still beat renting and you would happily live in the unit even with no tenant for a few months, house hacking can be a sound first step into property investment. Buy the home and the location first. Let the rent be a strong contribution, not the only reason the deal survives.",
        ],
      },
    ],
    checklist: [
      "Choose a legal two to four unit property you would happily live in",
      "Confirm occupancy, rent-counting, reserve and insurance rules with lender and insurer",
      "Model vacancy, maintenance and reserves before counting rent as income",
      "Use written leases, consistent screening and separate financial records",
      "Check zoning, rental registration and short-term rental rules locally",
    ],
    faqs: [
      { question: "Is house hacking legal with an FHA loan?", answer: "Yes, when the property has one to four units and you genuinely occupy it as your principal residence under the loan terms, generally moving in within 60 days and intending to stay at least a year. Confirm current HUD and lender rules before offering." },
      { question: "Does rent from other units count toward qualifying?", answer: "Often part of it does, commonly a conservative share of lease or appraised market rent, under program-specific rules. Your lender decides the exact method and evidence required." },
      { question: "Will house hacking make my housing free?", answer: "Sometimes rent covers much of the payment, but vacancy, maintenance, insurance, tax and reserves are real costs. Treat free housing as a possible outcome in a strong deal, never a guarantee." },
      { question: "Is a duplex or fourplex better for a beginner?", answer: "A duplex is usually simpler to finance and manage. Three and four unit purchases can bring extra lender tests and more tenants, repairs and turnover from day one." },
    ],
    internalLinks: [
      { label: "Real Estate Investing hub", href: "/investing/" },
      { label: "Rental yield explained", href: "/guides/rental-yield-explained/" },
      { label: "Rental yield calculator", href: "/calculators/rental-yield/" },
    ],
    sources: [
      { label: "U.S. Department of Housing and Urban Development", url: "https://www.hud.gov" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "mortgage-discount-points-explained",
    title: "Mortgage Discount Points Explained: Are They Worth It?",
    seoTitle: "Mortgage Discount Points: Cost, Break-Even and Buydowns",
    metaDescription: "One mortgage point costs 1 percent of the loan. Learn how discount points, lender credits and temporary buydowns differ, and calculate your break-even.",
    categorySlug: "mortgages",
    subcategory: "Mortgage Rates",
    country: "United States",
    excerpt: "Paying points trades cash at closing for a lower rate. Whether that trade wins depends on one number most quotes bury: how long you keep this exact loan.",
    quickAnswer: "One discount point costs 1 percent of the loan amount and buys a lower interest rate for the life of that loan. Points are worth considering only if you expect to keep the loan well past the break-even point, which is the cost of the points divided by the monthly payment saving.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-mortgage-discount-points-explained.webp", alt: "Hands using a calculator over mortgage loan documents" },
    sections: [
      {
        heading: "What a Discount Point Is",
        paragraphs: [
          "A discount point is an upfront charge paid at closing in exchange for a lower interest rate. One point equals 1 percent of the loan amount, not the home price. On a 300,000 dollar loan, one point costs 3,000 dollars. Points can be fractional, such as half a point, and they appear in the origination charges section of the Loan Estimate and Closing Disclosure.",
          "How much a point lowers the rate is not fixed. The Consumer Financial Protection Bureau notes that the reduction depends on the lender, the loan type and market conditions. A loan with one point should carry a lower rate than the same loan with zero points from the same lender, but any rule of thumb about the size of the drop is only an estimate until a lender quotes you.",
        ],
      },
      {
        heading: "The Break-Even Calculation",
        paragraphs: [
          "The basic test is simple. Divide the dollar cost of the points by the monthly principal and interest saving they produce. The result is roughly how many months it takes to earn the upfront cost back. For example, in a purely hypothetical case, if one point costs 3,000 dollars and lowers the monthly payment by 50 dollars, break-even is 60 months, or five years.",
          "The comparison must use the same loan amount, term and lender, with and without points, and it should look at total cost over the shortest, longest and most likely time you will keep the loan. If you sell or refinance before break-even, the unrecovered points are lost. That is why the real question is not how long you will live in the home, but how long you will keep this specific mortgage.",
        ],
        bullets: [
          "Break-even months equal cost of points divided by monthly payment saving",
          "Compare quotes from the same lender, same loan, with and without points",
          "Add a safety margin beyond break-even before paying points",
          "Remember that cash used for points cannot also serve as reserves",
        ],
      },
      {
        heading: "Points, Lender Credits and Temporary Buydowns",
        paragraphs: [
          "Lender credits run in reverse. You accept a higher rate and the lender contributes money toward closing costs. That can suit a buyer who is short on cash or expects to refinance or move soon, even though the monthly payment is higher.",
          "A temporary buydown, such as a 2-1 buydown, is different again. Money set aside at closing subsidises the payment for the first year or two, then the payment rises to the full note rate. The note rate itself does not change. Temporary buydowns help early cash flow, while discount points lower the rate for the life of the loan. Sellers or builders sometimes fund either one as a concession, within program limits.",
        ],
        table: {
          headers: ["Option", "Upfront cost", "Rate effect", "Often suits"],
          rows: [
            ["Discount points", "You, seller or builder pays at closing", "Lower rate for the life of the loan", "Keeping the loan well past break-even"],
            ["Lender credits", "Lender contributes to closing costs", "Higher rate", "Low cash to close or short expected loan life"],
            ["Temporary buydown", "Funds set aside at closing", "Lower payment for one to three years, then full rate", "Early payment relief, often seller or builder funded"],
          ],
        },
      },
      {
        heading: "Points or a Bigger Down Payment?",
        paragraphs: [
          "Cash at closing has competing uses. A larger down payment reduces the loan balance, may reduce or remove mortgage insurance, and is not lost if you refinance early, because it sits in home equity. Points only pay back through monthly savings over time. For many buyers with limited cash, reserves and down payment come first.",
          "Tax treatment can also matter and depends on your situation and current law. Do not assume points are deductible in your case. Ask a qualified tax professional, and keep the Closing Disclosure that shows what was paid and by whom.",
        ],
      },
      {
        heading: "How to Ask for Quotes That Compare Fairly",
        paragraphs: [
          "Ask each lender for the same loan with zero points, with the points you are considering, and with lender credits, on the same day where possible because pricing moves. Compare rate, points, lender fees, cash to close and total cost over your likely loan life, not the rate alone.",
          "If the break-even is close to when you might move or refinance, keep the cash. Points reward certainty about staying with one loan. When that certainty is missing, flexibility is usually worth more than a slightly lower payment.",
        ],
      },
    ],
    checklist: [
      "Get same-day quotes with zero points, with points, and with lender credits",
      "Calculate break-even months from cost divided by monthly saving",
      "Compare total cost over your shortest, likely and longest loan life",
      "Protect reserves and down payment before buying points",
      "Check the Loan Estimate and Closing Disclosure lines for points",
    ],
    faqs: [
      { question: "How much does one mortgage point cost?", answer: "One point equals 1 percent of the loan amount. On a 300,000 dollar loan, one point costs 3,000 dollars, paid at closing." },
      { question: "How much does one point lower the rate?", answer: "There is no fixed reduction. It depends on the lender, loan type and market conditions, so compare written quotes with and without points from the same lender." },
      { question: "What is the difference between points and a 2-1 buydown?", answer: "Points permanently lower the rate for the life of the loan. A 2-1 buydown subsidises payments for the first two years, then the payment rises to the full note rate." },
      { question: "When are mortgage points not worth it?", answer: "When you may sell or refinance before break-even, when cash is needed for reserves or down payment, or when the monthly saving is too small to recover the cost with a safety margin." },
    ],
    internalLinks: [
      { label: "Mortgages and Financing hub", href: "/mortgages/" },
      { label: "Mortgage payment calculator", href: "/calculators/mortgage-payment/" },
      { label: "Mortgage pre-approval in the United States explained", href: "/guides/mortgage-pre-approval-united-states/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau: lender credits and points", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "tenant-screening-checklist-for-landlords",
    title: "Tenant Screening Checklist for Landlords: A Legal Process",
    seoTitle: "Tenant Screening Checklist: Fair, Legal Steps for Landlords",
    metaDescription: "Screen tenants with written criteria, consistent checks, Fair Housing care and FCRA adverse action notices. A step-by-step United States landlord checklist.",
    categorySlug: "property-management",
    subcategory: "Tenant Management",
    country: "United States",
    excerpt: "Good screening is boring on purpose: written criteria, the same steps for every applicant, and the right notice when a report counts against someone.",
    quickAnswer: "Write your screening criteria before you advertise, apply the same steps in the same order to every applicant, get permission before ordering a consumer report, and send an adverse action notice whenever a report plays any part in a denial, a co-signer requirement, or a higher deposit or rent.",
    readingMinutes: 8,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-tenant-screening-checklist-for-landlords.webp", alt: "A landlord reviewing a rental application with prospective tenants at a desk" },
    sections: [
      {
        heading: "Write the Criteria Before You List",
        paragraphs: [
          "Decide your standards before the first enquiry arrives. A one-page criteria sheet should cover income, rental history, credit approach, occupancy, and whether and how criminal history is considered. Share the criteria with applicants so people can self-select before paying any fee, and check state and city rules on application fees, source-of-income protection and screening limits where the property sits.",
          "Consistency is your protection. The Fair Housing Act bars discrimination based on race, colour, national origin, religion, sex, familial status and disability, and many states and cities protect additional characteristics. Neutral criteria applied the same way to everyone are far safer than gut feeling that changes by applicant.",
        ],
      },
      {
        heading: "Take One Complete Application From Every Adult",
        paragraphs: [
          "Use the same application for every adult who will live in the home. Collect identity, income and employment details, rental history, occupants, vehicles or animals where relevant, and signed permission to verify information and order consumer reports. Treat assistance animal requests under disability law, not as ordinary pet applications.",
          "Pre-screen with the listing itself. State rent, deposit, availability, lease term, utilities, parking and key criteria plainly, in neutral language. Clear listings reduce unsuitable applications and the temptation to improvise different rules in conversation.",
        ],
        bullets: [
          "Written criteria shared before fees are collected",
          "Same application and same document requests for every applicant",
          "Signed permission before credit, eviction or background reports",
          "Income, employment and rental history verified the same way each time",
        ],
      },
      {
        heading: "Verify Income, Rental History and Reports",
        paragraphs: [
          "Verify income from documents rather than statements alone, and apply your income multiple or affordability standard consistently. Check rental history with prior landlords or payment records, asking the same factual questions each time. Where local law limits what you may consider, such as certain eviction or criminal records, follow the local rule over your general policy.",
          "Credit, eviction, criminal and rental-history reports are generally consumer reports under the Fair Credit Reporting Act. You need a permissible purpose, you must certify to the screening company that the report will be used for housing, and written applicant permission is good practice. Blanket refusals based on any criminal record can create fair housing risk, so use a considered, lawful policy rather than an automatic ban.",
        ],
      },
      {
        heading: "Decide in Writing and Send the Right Notice",
        paragraphs: [
          "Score each application against the same worksheet and record the decision and reasons. If information in a consumer report played any part in denying an application, requiring a co-signer, or charging a higher deposit or rent, federal law requires an adverse action notice. The Federal Trade Commission explains that the notice must name the reporting company with its address and phone number, state that the company did not make the decision, and explain the right to a free copy of the report if requested within 60 days and to dispute errors. Credit score disclosures have extra content requirements.",
          "Some states require the specific reasons in writing as well. Send the notice in writing even where oral notice is allowed, because the paper trail proves compliance. Keep application records for the period your state expects, store reports securely, and dispose of them so they cannot be read or reconstructed when you are done.",
        ],
        table: {
          headers: ["Step", "Do this", "Watch for"],
          rows: [
            ["Criteria", "Write and share standards before listing", "Local fee, source-of-income and record limits"],
            ["Application", "Same form, permission and documents for all", "Assistance animals handled under disability law"],
            ["Reports", "Order only with permissible purpose and certification", "FCRA duties and fair housing risk in blanket bans"],
            ["Decision", "Same worksheet, written reasons, adverse action notice if triggered", "State notice content and secure record disposal"],
          ],
        },
      },
      {
        heading: "A Calm Process Protects Everyone",
        paragraphs: [
          "Screening law changes often and varies by city, so review your criteria and forms at least yearly with a local landlord-tenant attorney or your state fair housing agency. This guide is general information about United States federal basics, not legal advice for a specific property.",
          "The payoff is practical as well as legal. Clear criteria attract applicants who fit, consistent checks produce better tenancies, and written decisions end arguments before they start. Boring process, better tenants, fewer disputes.",
        ],
      },
    ],
    checklist: [
      "Write and share screening criteria before advertising",
      "Use the same application, permission and verification steps for everyone",
      "Check local fee, source-of-income and record-use rules",
      "Send a written adverse action notice whenever a report affects the decision",
      "Store records securely and dispose of reports safely",
    ],
    faqs: [
      { question: "What should tenant screening criteria include?", answer: "Income standard, rental history, credit approach, occupancy and any criminal history policy, written before listing and applied consistently, subject to state and city limits." },
      { question: "When must a landlord send an adverse action notice?", answer: "When a consumer report played any part in denying an application, requiring a co-signer, or charging a higher deposit or rent. The notice names the reporting company and explains free-copy and dispute rights." },
      { question: "Can I refuse every applicant with a criminal record?", answer: "A blanket ban can create fair housing risk and may break local rules. Use a considered written policy that follows current federal, state and city law." },
      { question: "Do I need permission to run a background check?", answer: "You need a permissible purpose under the FCRA and must certify housing use to the screening company. Written applicant permission is good practice and may be required by your screening provider or local law." },
    ],
    internalLinks: [
      { label: "Property Management hub", href: "/property-management/" },
      { label: "Landlord maintenance planning", href: "/guides/landlord-maintenance-planning/" },
      { label: "Renting and Leasing hub", href: "/renting/" },
    ],
    sources: [
      { label: "Federal Trade Commission: using consumer reports, what landlords need to know", url: "https://www.ftc.gov" },
      { label: "U.S. Department of Housing and Urban Development: fair housing", url: "https://www.hud.gov" },
    ],
  },
  {
    slug: "triple-net-lease-explained",
    title: "Triple Net Lease Explained: Who Pays What in an NNN Lease",
    seoTitle: "Triple Net Lease (NNN) Explained: Who Pays What",
    metaDescription: "A triple net lease makes the tenant pay base rent plus property taxes, building insurance and maintenance. Learn CAM, rent quotes, exclusions and negotiation points.",
    categorySlug: "commercial-real-estate",
    subcategory: "Commercial Leasing",
    country: "Global",
    excerpt: "In an NNN lease the headline rent is only part of the bill. This guide separates base rent from the three nets and shows how to read a quote before you sign.",
    quickAnswer: "In a triple net lease, the tenant pays base rent plus three property costs: property taxes, building insurance and maintenance, often billed as common area maintenance. The landlord usually keeps roof, structure and major capital items unless the lease says otherwise, so the lease text matters more than the NNN label.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-triple-net-lease-explained.webp", alt: "A brick commercial building with ground-floor retail shops" },
    sections: [
      {
        heading: "The Three Nets, in Plain Terms",
        paragraphs: [
          "Every commercial building produces the same core bills. A lease decides who pays them. In a triple net lease, often written NNN, the tenant pays base rent plus property taxes, building insurance and maintenance. In a multi-tenant centre, maintenance of shared areas is usually billed as common area maintenance, or CAM.",
          "Single net and double net leases pass through fewer costs, while a gross lease bundles most operating costs into one rent figure paid to the landlord. None of these labels guarantees the exact split. Definitions of taxes, insurance and operating expenses in the lease document control what is billed, which is why two NNN leases can cost very different amounts.",
        ],
      },
      {
        heading: "How NNN Charges Are Calculated and Quoted",
        paragraphs: [
          "NNN charges are commonly quoted per square foot per year. A quote of 20 dollars per square foot NNN generally means base rent of 20 dollars per square foot per year, with the tenant share of taxes, insurance and CAM charged separately. Always ask for the current NNN charge per square foot and the total occupancy cost, not base rent alone.",
          "In a multi-tenant property, each tenant usually pays a pro-rata share based on rentable area. Tenants often pay monthly estimates, and the landlord reconciles estimates against actual costs after year end. Ask for recent reconciliations, the current budget, and whether management fees, capital repairs or tax reassessment after a sale are included or excluded.",
        ],
        table: {
          headers: ["Cost", "Typical NNN tenant", "Often landlord, unless lease says otherwise"],
          rows: [
            ["Base rent", "Pays", "Receives"],
            ["Property taxes", "Pays share or direct bill", "Own income tax remains landlord cost"],
            ["Building insurance", "Pays share of building policy", "Tenant still buys own business cover"],
            ["Maintenance and CAM", "Pays routine and shared-area costs", "Roof, structure and major capital items often carved out"],
            ["Utilities and janitorial", "Usually pays for own premises", "Shared services may sit inside CAM"],
          ],
        },
      },
      {
        heading: "Standard NNN Versus Absolute NNN",
        paragraphs: [
          "In a standard triple net lease, the landlord usually remains responsible for the roof, structure and major capital replacements such as a new parking lot, while the tenant covers taxes, insurance and day-to-day maintenance. An absolute triple net lease goes further and shifts nearly all property obligations to the tenant, including structural and capital items.",
          "That distinction changes value and risk. A long absolute NNN lease to a strong tenant can look like bond-like income to an investor, but a weak tenant, short term or heavy capital burden can reverse the picture. Read repair, replacement, surrender condition and default clauses with the same care as the rent clause.",
        ],
      },
      {
        heading: "Negotiation Points That Change the Real Cost",
        paragraphs: [
          "Tenants should negotiate CAM caps, exclusions for capital expenditure and landlord overhead, audit rights over reconciliations, and clarity on tax increases caused by a sale or redevelopment. Landlords should protect recovery of legitimate operating costs, insurance standards, maintenance quality and step-in rights if the tenant neglects the building.",
          "Both sides should pin down who insures what, who maintains heating, ventilation and air conditioning, signage and parking rights, permitted use, assignment and subletting, and what happens at expiry. Commercial lease law and tax treatment vary by jurisdiction, so local legal and tax advice is part of the deal cost, not an optional extra.",
        ],
        bullets: [
          "Ask for base rent, current NNN charge and total occupancy cost together",
          "Review three years of reconciliations and the current operating budget",
          "Negotiate CAM caps, capital exclusions and audit rights",
          "Confirm roof, structure, HVAC and parking responsibilities in writing",
        ],
      },
      {
        heading: "Who an NNN Lease Suits",
        paragraphs: [
          "NNN structures suit landlords who want predictable net income and tenants who want control of a freestanding building or a long-term location. They suit tenants poorly when operating costs are volatile, the term is short, or the business cannot absorb tax and insurance increases on top of rent.",
          "Judge the lease by total occupancy cost, term, tenant strength, location quality and the repair burden in the small print. The three nets are simple. The document that allocates them rarely is.",
        ],
      },
    ],
    checklist: [
      "Separate base rent from taxes, insurance and CAM in every quote",
      "Request reconciliations, budgets and the NNN charge per square foot",
      "Confirm roof, structure, capital and HVAC responsibilities",
      "Negotiate caps, exclusions and audit rights before signing",
      "Take local legal and tax advice for the jurisdiction",
    ],
    faqs: [
      { question: "What does NNN stand for in a lease?", answer: "Net, net, net. Each net is a property cost the tenant pays on top of base rent: property taxes, building insurance and maintenance or CAM." },
      { question: "Who pays roof repairs in a triple net lease?", answer: "In a standard NNN lease the landlord often keeps roof and structure, while an absolute NNN lease can shift them to the tenant. The lease text decides." },
      { question: "How are NNN charges calculated?", answer: "Commonly total taxes, insurance and CAM divided by rentable area, then multiplied by the tenant area, often paid as monthly estimates and reconciled yearly." },
      { question: "Is a triple net lease good for tenants?", answer: "It can suit a strong tenant wanting a long-term, controlled location. It is risky when operating costs are volatile or the business cannot absorb increases above base rent." },
    ],
    internalLinks: [
      { label: "Commercial Real Estate hub", href: "/commercial-real-estate/" },
      { label: "Commercial leasing basics", href: "/guides/commercial-leasing-basics/" },
      { label: "Cap rate calculator", href: "/calculators/cap-rate/" },
    ],
    sources: [
      { label: "U.S. Small Business Administration", url: "https://www.sba.gov" },
      { label: "Internal Revenue Service", url: "https://www.irs.gov" },
    ],
  },
  {
    slug: "townhouse-vs-condo-ownership",
    title: "Townhouse vs Condo: Ownership, HOA Fees and Monthly Cost",
    seoTitle: "Townhouse vs Condo: What You Own and What It Costs",
    metaDescription: "Compare townhouse and condo ownership, land rights, HOA fees, maintenance, insurance and the legal-form trap that can make a townhouse a condo on paper.",
    categorySlug: "residential-real-estate",
    subcategory: "Townhouses",
    country: "United States",
    excerpt: "A townhouse and a condo can look alike from the street and differ completely on paper. What you own decides your fees, repairs, insurance and freedom to change things.",
    quickAnswer: "With a typical fee-simple townhouse you own the structure and the land beneath it, and you maintain the exterior. With a condo you own the interior of the unit and share ownership of common elements through the association, which maintains the exterior and charges fees for it. Always confirm the legal form, because some townhouse-style homes are sold under condo ownership.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-townhouse-vs-condo-ownership.webp", alt: "A street of red-brick townhouses with shared walls and front steps" },
    sections: [
      {
        heading: "The Real Difference Is What You Own",
        paragraphs: [
          "A townhouse is usually a multi-storey home sharing one or two side walls, with its own entrance and often a small yard or patio. In fee-simple ownership, the buyer holds title to the structure and the land parcel under it, much like a detached house. That brings more control over the exterior, within any association and local rules, and more responsibility for roof, siding and yard.",
          "A condominium unit is individually owned interior space inside a larger building or complex. The exterior, roof, land and common areas are common elements owned collectively and managed by the homeowners association. The association maintains those shared parts and funds the work through regular fees and, when reserves fall short, special assessments.",
        ],
      },
      {
        heading: "Monthly Cost Is More Than the Price Tag",
        paragraphs: [
          "Condos often carry higher association fees because the fee funds exterior maintenance, building insurance, shared amenities and staff or services. Townhouse fees are often lower where owners maintain their own exteriors, but the owner then budgets directly for roof, exterior paint, driveway and landscaping. Comparing purchase prices without fees and self-funded maintenance misleads in both directions.",
          "Insurance follows ownership. Condo owners typically carry a unit-owner policy for interior, belongings and liability, while the association master policy covers the building shell and common areas as defined in the documents. Fee-simple townhouse owners usually insure the whole structure themselves. Ask exactly where the association policy ends and yours begins.",
        ],
        table: {
          headers: ["Feature", "Fee-simple townhouse", "Condo"],
          rows: [
            ["You own", "Structure and land beneath it", "Interior unit plus share of common elements"],
            ["Exterior maintenance", "Mostly owner", "Mostly association"],
            ["Association fees", "Often lower, varies by community", "Often higher, funds building and amenities"],
            ["Neighbours", "Side walls, own entrance", "Can be sides, above and below, shared halls"],
            ["Insurance", "Owner insures structure", "Master policy plus unit-owner policy"],
          ],
        },
      },
      {
        heading: "The Legal-Form Trap",
        paragraphs: [
          "Architecture is not legal form. A home that looks like a townhouse, with its own door and yard, can be organised as a condominium, where you own the unit as defined in the declaration and the association controls exterior elements. The reverse confusion also happens in listings that use townhouse as a style word.",
          "Before removing contingencies, read the declaration, bylaws, rules, budget, reserve information and any pending assessment or litigation disclosures. Confirm who maintains roof, siding, windows, fences and driveways, what rental and pet rules apply, and whether the project meets your lender and insurer requirements. The documents, not the listing photo, define your obligations.",
        ],
      },
      {
        heading: "Reserve Health Decides Surprise Costs",
        paragraphs: [
          "For condos especially, association finances are part of the purchase. A well-funded reserve spreads roof, elevator, paving and siding costs over years. An underfunded association can levy special assessments or raise fees sharply, and lenders may restrict financing in projects with serious issues. Ask for the budget, reserve study or funding plan, delinquency level and recent fee history.",
          "Townhouse owners should run the same discipline personally. Set aside a monthly maintenance reserve for roof, exterior and systems instead of treating lower fees as pure savings. The cheaper monthly option is the one whose total cost, including reserves, still fits after a bad year.",
        ],
        bullets: [
          "Confirm legal form: fee simple or condominium declaration",
          "Read budget, reserves, rules, assessments and litigation disclosures",
          "Map maintenance duties for roof, exterior, windows and yard",
          "Check lender and insurer project requirements early",
        ],
      },
      {
        heading: "Choosing Between Them",
        paragraphs: [
          "Choose a townhouse if you want your own entrance, no neighbours above or below, land-backed ownership and control of the exterior, and you accept the maintenance that comes with it. Choose a condo if you value lower exterior workload, shared amenities and a location or price that detached and townhouse options cannot match, and the association finances are sound.",
          "Either can be a good first home or a costly mistake. The deciding evidence sits in the documents, the fee history and the reserve balance. Read those before you fall for the floor plan.",
        ],
      },
    ],
    checklist: [
      "Confirm whether the home is fee-simple or condominium ownership",
      "Compare total monthly cost: mortgage, fees, insurance and reserves",
      "Read declaration, rules, budget, reserve and assessment documents",
      "Confirm maintenance duties and rental, pet and alteration rules",
      "Check lender and insurer approval for the project early",
    ],
    faqs: [
      { question: "Do you own the land with a townhouse?", answer: "In typical fee-simple townhouse ownership, yes, you own the structure and the land beneath it. Some townhouse-style homes are legally condominiums, so confirm the declaration." },
      { question: "Do townhouses have HOA fees?", answer: "Many do, though fees and services vary. Some associations only maintain shared areas, while others cover exterior items. The documents state what your fee buys." },
      { question: "Is a condo cheaper than a townhouse each month?", answer: "Not always. A lower condo price can be offset by higher association fees, while a townhouse owner funds exterior maintenance directly. Compare total monthly cost including reserves." },
      { question: "Can a townhouse be a condo legally?", answer: "Yes. Townhouse describes a style, condominium describes a legal ownership form. A townhouse-style unit can be sold under a condominium declaration." },
    ],
    internalLinks: [
      { label: "Residential Real Estate hub", href: "/residential-real-estate/" },
      { label: "Condo vs house: how to choose", href: "/guides/condo-vs-house-how-to-choose/" },
      { label: "Buying Property hub", href: "/buying/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
      { label: "U.S. Department of Housing and Urban Development", url: "https://www.hud.gov" },
    ],
  },
  {
    slug: "months-of-supply-housing-market",
    title: "Months of Supply Explained: Buyer Market or Seller Market?",
    seoTitle: "Months of Supply: How to Read Buyer vs Seller Markets",
    metaDescription: "Months of supply divides homes for sale by monthly sales pace. Learn the formula, balanced range, local calculation and why national headlines mislead.",
    categorySlug: "market-insights",
    subcategory: "Supply and Demand",
    country: "United States",
    excerpt: "One number summarises who holds the stronger hand in a housing market. Used locally and by price band, months of supply beats national headlines.",
    quickAnswer: "Months of supply equals homes for sale divided by homes sold per month. It estimates how long current listings would last at the current sales pace if no new homes were listed. Around five to six months is often treated as roughly balanced in United States commentary, lower tends to favour sellers and higher tends to favour buyers, but local figures matter more than national ones.",
    readingMinutes: 7,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-months-of-supply-housing-market.webp", alt: "A for sale sign in front of a suburban house on a sunny day" },
    sections: [
      {
        heading: "The Formula in One Line",
        paragraphs: [
          "Months of supply is active listings divided by monthly sales. If an area has 84 homes for sale and about 28 homes sell each month, supply is three months. If no new listings arrived and sales continued at that pace, the current stock would clear in about three months. The inverse, monthly sales divided by listings, is the absorption rate.",
          "The metric is useful because it combines both sides of the market. Listing counts alone say nothing about demand, and sales alone say nothing about choice. Dividing one by the other shows how much competition each listing faces and how much choice each buyer has.",
        ],
      },
      {
        heading: "How to Read the Number",
        paragraphs: [
          "United States housing commentary often treats roughly five to six months as balanced, with lower supply favouring sellers and higher supply favouring buyers. Treat that as a rule of thumb, not a law. Price behaviour also depends on mortgage rates, incomes, employment, new construction and how overpriced the current listings are.",
          "Direction matters as much as level. Supply rising month after month usually means buyers gain choice and negotiating power, even before the market crosses a textbook line. Supply falling means well-priced homes move faster and concessions shrink. Compare the same measure, from the same source, over time.",
        ],
        table: {
          headers: ["Months of supply", "Usual signal", "What it can feel like"],
          rows: [
            ["Well under balanced range", "Favours sellers", "Fast sales, fewer concessions, competition for good homes"],
            ["Around five to six months", "Roughly balanced in U.S. commentary", "Well-priced homes sell, overpriced homes sit"],
            ["Well above balanced range", "Favours buyers", "More choice, price cuts, concessions, longer selling times"],
          ],
        },
      },
      {
        heading: "Calculate It Locally, by Price Band",
        paragraphs: [
          "National supply can hide opposite local markets. Entry-level homes in one city may have two months of supply while luxury homes across town have ten. Calculate supply for the area, property type and price band you are actually buying or selling in, using the same boundaries for listings and sales.",
          "Count active listings at a point in time, decide whether pending or coming-soon homes are included, and divide by average monthly closed sales over a sensible window, often the last six months, longer in slow or seasonal markets. State your definitions when you share the result, because different sources count differently and their figures will not match exactly.",
        ],
        bullets: [
          "Same geography, property type and price band for listings and sales",
          "Active listings counted consistently, pending treatment stated",
          "Monthly sales averaged over six to twelve months in seasonal markets",
          "Trend over several months read alongside days on market and price cuts",
        ],
      },
      {
        heading: "New Homes and Existing Homes Differ",
        paragraphs: [
          "New-home supply and existing-home supply measure different stock. Builders hold finished and under-construction inventory and can cut prices or offer incentives to move it. Existing-home supply reflects resale listings and owner decisions, including owners reluctant to give up a low mortgage rate. Comparing the two without naming the series creates false headlines.",
          "Sales timing also lags reality. Closed sales reflect contracts signed weeks earlier, so a turning market shows up in pending sales, showing activity and price reductions before it reaches closed-sale supply. Use months of supply with those leading signs, not instead of them.",
        ],
      },
      {
        heading: "Using Supply in a Real Decision",
        paragraphs: [
          "Buyers in high-supply segments can take time, inspect carefully and negotiate repairs or credits. Buyers in low-supply segments need finance ready, realistic pricing evidence and a clear walk-away line. Sellers in high-supply segments must price against current competition, not last year, and present the home at its best from day one.",
          "Months of supply will not tell you what one house is worth. It tells you how much leverage each side holds while that worth is negotiated. That is exactly the context most listing prices leave out.",
        ],
      },
    ],
    checklist: [
      "Divide active listings by monthly sales for your exact segment",
      "Use the same source and definitions when comparing over time",
      "Separate new-home and existing-home supply figures",
      "Read supply with days on market, pending sales and price cuts",
      "Price and negotiate for the supply level in your price band",
    ],
    faqs: [
      { question: "What months of supply is a balanced market?", answer: "United States commentary often treats around five to six months as roughly balanced. It is a rule of thumb, and local segment figures matter more than a national line." },
      { question: "How do I calculate months of supply locally?", answer: "Count active listings in your area, type and price band, then divide by average monthly closed sales for the same segment over the last six to twelve months." },
      { question: "Why do months of supply figures differ by source?", answer: "Sources count listings, pending homes and sales differently, and new-home and existing-home series measure different stock. Compare like with like over time." },
      { question: "Does low supply guarantee prices will rise?", answer: "No. Low supply tends to favour sellers, but mortgage rates, incomes, jobs and listing prices also shape outcomes. Supply shows leverage, not a price promise." },
    ],
    internalLinks: [
      { label: "Market Insights hub", href: "/market-insights/" },
      { label: "How to read housing market reports", href: "/guides/how-to-read-housing-market-reports/" },
      { label: "United States hub", href: "/usa/" },
    ],
    sources: [
      { label: "U.S. Census Bureau: new residential sales", url: "https://www.census.gov" },
      { label: "National Association of Realtors: existing-home sales", url: "https://www.nar.realtor" },
    ],
  },
  {
    slug: "what-is-an-easement",
    title: "What Is an Easement? Types, Rights and Buyer Checks",
    seoTitle: "What Is an Easement? Types, Rights of Way and Checks",
    metaDescription: "An easement is a legal right to use another person's land for a set purpose. Learn types, how easements are created, whether they transfer, and buyer checks.",
    categorySlug: "property-law",
    subcategory: "Property Boundaries",
    country: "Global",
    excerpt: "A driveway across a neighbour's land, utility lines under a garden, a right to light: easements quietly shape what owners can do. Here is how to spot and check them.",
    quickAnswer: "An easement is a legal, nonpossessory right to use another person's land for a specific purpose, such as access or utilities, without owning it. The land that benefits is the dominant land and the land burdened is the servient land. Recorded easements generally pass with the land when it is sold, so buyers must find them before completion.",
    readingMinutes: 8,
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    featured: true,
    image: { src: "/images/article-what-is-an-easement.webp", alt: "A rustic wooden fence and gate across a grassy field marking a land boundary" },
    sections: [
      {
        heading: "Easement, Licence and Covenant Are Different",
        paragraphs: [
          "An easement is a property right, not a friendly permission. The holder may use the servient land in the defined way but does not own or occupy it and cannot generally exclude the owner. A licence, by contrast, is permission that can usually be withdrawn and does not bind a buyer of the land. A restrictive covenant is a promise not to do something, such as building above a set height, governed by its own rules.",
          "Two pieces of land are usually involved. The dominant land benefits from the right, such as a house reached by a shared drive. The servient land carries the burden, such as the neighbour's strip the drive crosses. Some easements benefit a person or company instead of neighbouring land, most commonly utility companies.",
        ],
      },
      {
        heading: "Common Types of Easement",
        paragraphs: [
          "Access easements, including rights of way, allow crossing another parcel to reach a road or building. Utility easements allow power, water, sewer, gas or communications lines to run across or under land, with rights to enter for maintenance. Drainage easements manage ditches, pipes and stormwater. Conservation easements restrict development to protect land, often permanently.",
          "Lawyers also classify easements as affirmative, allowing an act such as driving across land, or negative, restricting an act such as blocking light or building in a view corridor. An easement appurtenant benefits a parcel and transfers with it. An easement in gross benefits a named holder, such as a utility, rather than a neighbouring parcel.",
        ],
        table: {
          headers: ["Type", "Purpose", "Buyer question"],
          rows: [
            ["Access / right of way", "Reach land across another parcel", "Is access legal, wide enough and maintained by whom?"],
            ["Utility", "Lines, pipes and maintenance entry", "Where exactly does it run, and what can I build near it?"],
            ["Drainage", "Water flow across land", "Who clears and repairs it, and does it flood?"],
            ["Conservation / negative", "Restrict building or use", "What development and alteration is prohibited?"],
          ],
        },
      },
      {
        heading: "How Easements Are Created and Ended",
        paragraphs: [
          "The clearest route is express grant: a written deed or recorded agreement describing the purpose, location and terms. Easements can also arise by implication when land is split and a prior obvious use was necessary for enjoyment of part of it, by necessity where a parcel would otherwise be landlocked, or by prescription through long, open use without permission over a period set by local law.",
          "Ending an easement is harder than creating one. Depending on jurisdiction and type, it may end by written release, merger when one person owns both parcels, expiry of its stated term, destruction of the servient land, or court order. Mere non-use usually does not end a recorded easement by itself. Never assume an old-looking right is dead without title advice.",
        ],
      },
      {
        heading: "What Buyers Must Check Before Completion",
        paragraphs: [
          "Ask for the title register or title commitment, deed, plat or survey, and any easement agreements, then map every right against the land you are buying. Walk the route or line on the ground. A utility easement across the only sensible extension site, or a shared drive with no maintenance agreement, changes the value and the daily experience of the home.",
          "Confirm who maintains and insures the shared surface, whether gates, parking or building are restricted, whether the easement allows the access your lender, insurer and emergency services require, and whether neighbours dispute its use. In England and Wales, easements appear in the property register; in the United States they are found through recorded deeds and title search. The system differs, the duty to look does not.",
        ],
        bullets: [
          "Title documents and survey checked against the physical land",
          "Purpose, exact location, width and permitted users confirmed",
          "Maintenance, repair cost and insurance duties in writing",
          "Building, parking, gate and planting restrictions understood",
          "Disputes, informal use and unrecorded claims asked about directly",
        ],
      },
      {
        heading: "Living With an Easement Well",
        paragraphs: [
          "Most easements work quietly for decades when both sides respect the defined purpose and keep the route clear. Problems start with blocked access, widened use beyond the grant, new building over lines, or maintenance nobody accepts. Keep agreements, photos and correspondence, and take local legal advice early if use changes.",
          "For buyers, an easement is not automatically a defect. Legal access can make land usable and valuable. The risk is the undiscovered or misunderstood right. Find it, map it, price it, and the easement becomes part of the property you chose with open eyes.",
        ],
      },
    ],
    checklist: [
      "Obtain title documents, deed, plat or survey before completion",
      "Map every easement route and restriction on the ground",
      "Confirm maintenance, insurance and cost-sharing duties",
      "Check lender, insurer and emergency access requirements",
      "Take local legal advice on creation, transfer and removal rules",
    ],
    faqs: [
      { question: "Is a right of way an easement?", answer: "Yes, a right of way is a common access easement. Easement is the broader term and also covers utilities, drainage, light, conservation and other defined rights." },
      { question: "Does an easement transfer when property is sold?", answer: "Recorded easements appurtenant to land generally pass with the dominant land and burden later owners of the servient land. Exact effect depends on the document and jurisdiction." },
      { question: "Can I build on an easement?", answer: "Often building that interferes with the easement purpose is restricted or prohibited, especially over utility lines. Check the agreement, setbacks and utility requirements before designing anything." },
      { question: "How can an easement be removed?", answer: "Routes can include written release, merger of ownership, expiry, or court order, depending on type and jurisdiction. Non-use alone usually does not remove a recorded easement." },
    ],
    internalLinks: [
      { label: "Property Law hub", href: "/property-law/" },
      { label: "Freehold vs leasehold in the United Kingdom", href: "/guides/freehold-vs-leasehold-united-kingdom/" },
      { label: "Buying Property hub", href: "/buying/" },
    ],
    sources: [
      { label: "Cornell Legal Information Institute", url: "https://www.law.cornell.edu" },
      { label: "HM Land Registry guidance on GOV.UK", url: "https://www.gov.uk" },
    ],
  },
];
