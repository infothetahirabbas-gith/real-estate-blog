import type { Article } from "./articles-types";

// Day 4 of the daily 10 articles programme, 2 Jan 2027, Batch B.
// Research sheets: goal hidden_files/research/2027-01-02.md.
export const articles20270102: Article[] = [
  {
    slug: "how-to-appeal-property-tax-assessment",
    title: "How to Appeal Your Property Tax Assessment",
    seoTitle: "How to Appeal a Property Tax Assessment, Step by Step",
    metaDescription: "You appeal the value, not the tax rate. Check the record card, gather comparable sales, file before the deadline and present a short evidence case.",
    categorySlug: "property-taxes",
    subcategory: "Property Tax Basics",
    country: "United States",
    excerpt: "A property tax appeal challenges the value on your notice, not the rate. Record errors and recent comparable sales are the evidence that moves a board.",
    quickAnswer: "In the United States you appeal the assessed value of your home, not the tax rate, which local budgets set. Read the notice for the deadline, check the property record card for errors, gather three to five recent sales of similar homes, ask for an informal review, and file the formal appeal before the deadline if the value stays too high.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-how-to-appeal-property-tax-assessment.webp", alt: "Tax paperwork and a calculator on a desk, representing a property tax assessment appeal" },
    sections: [
      {
        heading: "What You Are Actually Appealing",
        paragraphs: [
          "Your bill is a value multiplied by a rate. The rate comes from local budgets and votes, so no appeal board can change it for you. The value is the assessor estimate of what your home was worth on the valuation date your state uses. That estimate is what you challenge. Checked against USA.gov property tax guidance on 2 January 2027.",
          "This distinction saves wasted effort. Arguments about services, fairness or a neighbour lower bill rarely move a board. Evidence that your home would have sold for less than the assessed figure, or that the record describes a bigger or better home than you own, is the case that works.",
        ],
        table: {
          headers: ["Part of the bill", "Who sets it", "Can you appeal it?"],
          rows: [
            ["Tax rate (millage)", "Local governments and voters", "No"],
            ["Assessed market value", "County or city assessor", "Yes, this is the appeal"],
            ["Exemptions", "State law, claimed by owner", "Claim or correct them separately"],
            ["Assessment ratio", "State law", "No, but check it was applied right"],
          ],
        },
      },
      {
        heading: "Find the Deadline Before Anything Else",
        paragraphs: [
          "Appeal windows are short and set by state law. Some run a few weeks from the notice date, others end on a fixed calendar date. Texas, for example, generally uses 15 May or 30 days after the appraisal notice, whichever is later, while Florida petitions are due 25 days after the TRIM notice is mailed. Your notice should print the date or explain how it is counted.",
          "Miss the window and you normally wait a full year, even if the value is plainly wrong. Put the deadline in a calendar the day the notice arrives, and file the formal appeal in time even if an informal review is still pending, because an informal chat does not always extend the formal deadline.",
        ],
      },
      {
        heading: "Check the Property Record Card Line by Line",
        paragraphs: [
          "Assessors value thousands of homes with mass appraisal models, fed by a property record card: living area, bedrooms, bathrooms, lot size, year built, garage, basement finish and condition grade. Errors are common and they are the easiest wins. A finished basement you do not have, or 300 extra square feet, inflates every model run.",
          "Pull the card from the assessor website or office and compare each line with reality. Photograph anything the card overstates. Record corrections often settle informally, without a hearing, and they keep helping in later years because the model starts from corrected facts.",
        ],
        bullets: [
          "Living area and room counts against your own measure",
          "Basement finish, garage bays, pool or deck you do not have",
          "Year built, renovation year and condition grade",
          "Lot size and any land classed as usable that is not",
          "Exemptions you qualify for but are not receiving",
        ],
      },
      {
        heading: "Build the Comparable Sales Case",
        paragraphs: [
          "Boards decide market value, so recent sales of similar nearby homes are your core evidence. Pick three to five homes close in location, size, age and condition, sold near the valuation date. List each sale price, date, size and features beside yours, adjust for big differences, and compare price per square foot as a sanity check.",
          "Illustrative example only: your home is assessed at 420,000 dollars. Three similar homes sold at 385,000, 392,000 and 398,000 dollars. You ask for 390,000 dollars. At an illustrative 1.2 percent effective rate, a 30,000 dollar value cut saves about 360 dollars a year, every year the lower value holds. That arithmetic tells you whether the effort, or a paid representative, is worth it.",
        ],
        table: {
          headers: ["Evidence", "Strength", "Notes"],
          rows: [
            ["Record card error", "Strongest", "Fix the facts, model follows"],
            ["Three to five recent comparable sales", "Strong", "Near valuation date, adjusted"],
            ["Your own recent purchase price", "Strong", "Arm's length sale, bring closing statement"],
            ["Recent appraisal", "Medium to strong", "Must be near the valuation date"],
            ["Photos and repair estimates", "Supporting", "Roof, foundation, flood history"],
            ["Online value estimate alone", "Weak", "Boards know its error rate"],
          ],
        },
      },
      {
        heading: "File, Present, and Know the Next Level",
        paragraphs: [
          "File the official form with the body your notice names, state the value you believe is right, attach copies of your evidence and keep proof of the filing date. Some jurisdictions require evidence exchange before the hearing, so read the instructions rather than assuming you can bring everything on the day.",
          "Hearings are usually short and informal. Lead with the number you want, show the record error or the sales grid, and stop. If you lose, most states offer a second level such as a state board, tax tribunal, arbitration or court, often with a deadline around 30 days after the decision. Keep paying your bill on time while you appeal, because some states require it and penalties do not wait for your case.",
        ],
      },
    ],
    checklist: [
      "Note the appeal deadline from the notice on day one",
      "Pull and verify the property record card",
      "Gather three to five comparable sales near the valuation date",
      "Ask for an informal review, but file formally in time",
      "Keep proof of filing and keep paying the bill",
    ],
    faqs: [
      { question: "Is it worth appealing my property taxes?", answer: "It is worth it when the value looks clearly above what similar homes sold for, or the record card is wrong. Multiply the likely value cut by your effective rate to estimate the yearly saving before you invest hours." },
      { question: "Can my taxes go up if I appeal?", answer: "In some jurisdictions a board can raise a value it finds too low, though this is uncommon when your evidence supports a cut. Check your state rules before filing a weak case." },
      { question: "Do I need a lawyer or a tax consultant?", answer: "No. Most homeowners present their own evidence. A representative can help with complex or high-value properties, but check how they charge, often a share of the first year saving." },
      { question: "What if I just bought the home for less than the assessed value?", answer: "A recent arm's length purchase price is strong evidence. Bring the closing statement and any appraisal from the purchase, and file inside the deadline." },
      { question: "How long does a property tax appeal take?", answer: "Timelines vary by county, from weeks for an informal correction to months for a board hearing and written decision. The filing deadline is the date you control, so protect that first." },
    ],
    internalLinks: [
      { label: "Property Taxes hub", href: "/property-taxes/" },
      { label: "How property taxes are calculated", href: "/guides/how-property-taxes-are-calculated/" },
      { label: "Closing cost calculator", href: "/calculators/closing-costs/" },
    ],
    sources: [
      { label: "USA.gov", url: "https://www.usa.gov" },
      { label: "Lincoln Institute of Land Policy", url: "https://www.lincolninst.edu" },
    ],
  },
  {
    slug: "how-to-plan-a-bathroom-renovation",
    title: "How to Plan a Bathroom Renovation in the Right Order",
    seoTitle: "How to Plan a Bathroom Renovation: Order and Budget",
    metaDescription: "Plan the layout, permits and waterproofing before demolition. The right sequence for a bathroom renovation, with timeline, budget shares and gates.",
    categorySlug: "home-improvement",
    subcategory: "Bathroom Renovation",
    country: "Global",
    excerpt: "Bathrooms fail on sequence, not taste. Layout, permits, rough-in, waterproofing and tile each gate the next step, and tile is never the waterproofing.",
    quickAnswer: "Plan a bathroom renovation backwards from the finished room: fix the layout and fixture positions first, confirm permits, order long-lead items, then demolish. Rough plumbing and electrical work come next, then inspection, waterproofing membrane, tile, vanity and fixtures. Hold a contingency, because what demolition reveals decides the real schedule.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-how-to-plan-a-bathroom-renovation.webp", alt: "Modern tiled bathroom with a glass shower and vessel sink after renovation" },
    sections: [
      {
        heading: "Decide the Layout Before You Price Anything",
        paragraphs: [
          "The cheapest bathroom keeps the toilet, shower and sink where the pipes already are. Moving a toilet drain or shower waste is possible, but it adds plumbing labour, possible floor work and permit scrutiny. Draw the room to scale, mark door swing, and check clearances before falling for a fixture. In the United States, the International Residential Code commonly requires at least 21 inches of clear space in front of a toilet or sink and a toilet centre at least 15 inches from a side wall, with local amendments.",
          "Measure the real room, not the listing plan. Note window position, ceiling height, where the soil stack runs, and whether the floor is timber or concrete slab, because a slab makes drain moves slower and dearer. Checked against United States Department of Energy and Environmental Protection Agency home guidance on 2 January 2027.",
        ],
        table: {
          headers: ["Decision", "Keep in place", "Move it"],
          rows: [
            ["Toilet position", "Lowest cost, fastest", "Drain move, possible slab work"],
            ["Shower or tub", "Existing waste and supply", "New waterproofing footprint"],
            ["Vanity size", "Same plumbing points", "Check door swing and clearances"],
            ["Heated floor", "Add during tile stage", "Needs circuit and thermostat plan"],
          ],
        },
      },
      {
        heading: "Permits, Quotes and Long-Lead Orders",
        paragraphs: [
          "Cosmetic work such as paint and like-for-like fixture swaps often needs no permit. Moving plumbing, adding circuits, removing walls or changing the layout usually does, and rules are local, so ask the building department before demolition, not after. Permitted work also brings inspections at rough-in and completion, which protect you when you sell.",
          "Get written quotes against the same scope, and order the slow items before the room is stripped: vanity, shower glass, specialty tile and the exact shower valve, because the valve body goes in the wall during rough-in. A common failure is a finished tile wall waiting weeks on a back-ordered fitting that had to be chosen first.",
        ],
      },
      {
        heading: "The Order of Work, Stage by Stage",
        paragraphs: [
          "Sequence is the whole game in a wet room. Each stage hides the one before it, so a mistake gets buried and expensive. Demolition documents what is found: rot, leaks and old wiring are fixed at framing stage, before new board covers them.",
          "Rough plumbing and electrical work set pipe and cable positions, then inspection signs them off while walls are open. Backer board follows, then the waterproofing membrane with sealed seams, corners and penetrations. Tile and grout shed water but are not waterproof, so the membrane under them is the layer that protects the structure. Many systems call for a flood test of the shower base before tile covers it. Photograph the membrane before it disappears.",
        ],
        table: {
          headers: ["Stage", "What happens", "Gate before next stage"],
          rows: [
            ["Design and permit", "Layout, selections, approvals", "Permit issued where required"],
            ["Demolition", "Strip fixtures, tile, damaged board", "Rot and leaks documented"],
            ["Rough-in", "Plumbing, electrical, fan duct", "Rough inspection passed"],
            ["Board and waterproofing", "Backer board, membrane, seams", "Flood test where required"],
            ["Tile and grout", "Shower, floor, walls, cure time", "Grout cured before sealing"],
            ["Fit-out", "Vanity, toilet, fixtures, glass, mirror", "Final inspection and punch list"],
          ],
        },
      },
      {
        heading: "Budget Shares and a Worked Example",
        paragraphs: [
          "Prices vary too much by city and finish to quote a universal cost, so plan by shares and local quotes. Labour and the wet trades usually dominate, tile and stone follow, and fixtures swing the total more than any other choice. Illustrative example only: on a 24,000 dollar budget, hold 15 percent, or 3,600 dollars, as contingency, leaving 20,400 dollars for the planned work. If demolition finds a rotten subfloor, the contingency pays for it without raiding the tile budget.",
          "Protect the budget with decisions, not hope. Freeze the layout, choose mid-range fixtures with standard parts, and keep one feature splurge rather than five. Water-efficient fixtures labelled under programmes such as WaterSense cut running costs without changing the look, and a correctly ducted extractor fan protects the new room from mould.",
        ],
        bullets: [
          "Freeze layout and valve choice before rough-in",
          "Order vanity, glass and tile before demolition",
          "Hold 10 to 20 percent contingency for hidden damage",
          "Photograph waterproofing and pipe runs before covering",
          "Pay in stages tied to inspection gates, not dates",
        ],
      },
      {
        heading: "Timeline and Living Through It",
        paragraphs: [
          "A cosmetic refresh can take one to two weeks of active work. A full renovation with layout changes commonly runs several weeks once permits, inspections, cure times and glass measurement are counted, and contractor availability often sets the real start date. Shower glass is measured after tile, so it is always a late item in the sequence.",
          "If this is the only bathroom, plan the gap honestly: a temporary toilet arrangement, a gym or neighbour shower plan, and dust control for the rest of the home. Agree working hours, waste removal and who protects floors and stairs before day one. A short written scope with the sequence and gates above prevents most disputes.",
        ],
      },
    ],
    checklist: [
      "Draw the layout to scale and check clearances",
      "Confirm permit needs with the local building department",
      "Order valve, vanity, tile and glass lead times first",
      "Insist on membrane waterproofing and a flood test",
      "Hold contingency and pay against inspection gates",
    ],
    faqs: [
      { question: "What is the correct order for a bathroom renovation?", answer: "Design and permit, demolition, framing repairs, rough plumbing and electrical, inspection, backer board and waterproofing, tile, then vanity, toilet, fixtures and glass. Each stage gates the next." },
      { question: "Is tile waterproof?", answer: "No. Tile and grout shed water but let moisture through over time. The waterproof membrane under the tile is what protects walls and floors, so it must be continuous and sealed at seams and corners." },
      { question: "Do I need a permit to remodel a bathroom?", answer: "Usually not for cosmetic, like-for-like work. Moving plumbing, adding electrical circuits or changing walls and layout normally needs one. Rules are local, so confirm with your building department." },
      { question: "How much contingency should I hold?", answer: "A common planning range is 10 to 20 percent of the budget, because demolition can reveal rot, leaks or wiring that must be fixed before new work covers them." },
      { question: "Should I move the toilet to improve the layout?", answer: "Only if the gain is large. Toilet drains are the most expensive fixture to move, especially on a concrete slab. Keeping wet points in place is the biggest single saving in most plans." },
    ],
    internalLinks: [
      { label: "Home Improvement hub", href: "/home-improvement/" },
      { label: "How to plan a kitchen renovation", href: "/guides/how-to-plan-a-kitchen-renovation/" },
      { label: "Renovation budget planning", href: "/guides/renovation-budget-planning/" },
    ],
    sources: [
      { label: "United States Department of Energy", url: "https://www.energy.gov" },
      { label: "Environmental Protection Agency", url: "https://www.epa.gov" },
    ],
  },
  {
    slug: "passive-house-design-explained",
    title: "Passive House Design Explained: The Measured Standard",
    seoTitle: "Passive House Design Explained: Criteria and Costs Logic",
    metaDescription: "Passive House is a measured standard, not a style. The five principles, the heating and airtightness limits, and how certification actually works.",
    categorySlug: "home-design",
    subcategory: "Sustainable Homes",
    country: "Global",
    excerpt: "A passive house needs very little heating because the envelope does the work. The standard is a set of measured limits, tested on site, not a look.",
    quickAnswer: "Passive House, or Passivhaus, is a performance standard run by the Passive House Institute in Darmstadt, Germany. A certified home needs no more than 15 kilowatt-hours of heating per square metre per year, leaks no more than 0.6 air changes per hour at 50 pascals in a blower door test, and stays comfortable with controlled ventilation and heat recovery.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-passive-house-design-explained.webp", alt: "Modern energy efficient house with large windows and a flat roof on a sunny day" },
    sections: [
      {
        heading: "A Standard With Numbers, Not a Style",
        paragraphs: [
          "Passive House began as research cooperation in 1988 between physicist Wolfgang Feist and Bo Adamson, and the Passive House Institute still maintains the criteria. It sets performance targets and does not dictate materials or architecture, so a certified building can be a house, apartment block, school or office in almost any climate. Australia YourHome guidance describes the same fabric-first approach. Checked against the Passive House Institute and YourHome on 2 January 2027.",
          "That measured quality separates it from vague green claims. The design is modelled in the Passive House Planning Package, known as PHPP, built with evidence gathered during construction, and proven with an on-site airtightness test. If the numbers miss, it is not certified, whatever the brochure says.",
        ],
        table: {
          headers: ["Criterion (Classic)", "Limit", "What it means"],
          rows: [
            ["Heating demand", "At most 15 kWh per m2 per year", "A small heater can carry the home"],
            ["Cooling demand", "At most 15 kWh per m2 per year, plus climate allowance", "Summer comfort is designed, not assumed"],
            ["Airtightness n50", "At most 0.6 air changes per hour at 50 Pa", "Tested on site with a blower door"],
            ["Overheating", "At most 10 percent of hours above 25 C", "Shading and ventilation do the work"],
            ["Renewable primary energy", "At most 60 kWh per m2 per year", "Total energy, not just heating"],
          ],
        },
      },
      {
        heading: "The Five Principles",
        paragraphs: [
          "The Institute lists five principles: very good insulation, high-performance windows, controlled ventilation with heat recovery, thermal-bridge-free design, and an airtight envelope. In cool climates, wall, roof and floor U-values around 0.15 watts per square metre kelvin are typical, which means thick, continuous insulation with no gaps where trades meet.",
          "Windows are judged as installed, frame and fitting included, not by glass alone. In many cool climates that means triple glazing in insulated frames, placed in the insulation layer. Orientation and shading still matter: winter sun is welcome heat, summer sun must be kept off the glass or the overheating limit fails.",
        ],
        bullets: [
          "Continuous insulation with no gaps at junctions",
          "Windows specified as installed, not glass only",
          "One deliberate airtight layer, drawn before pricing",
          "Thermal bridges designed out at slabs and balconies",
          "Ventilation with heat recovery running quietly all day",
        ],
      },
      {
        heading: "Airtight Does Not Mean Stuffy",
        paragraphs: [
          "The common objection is that an airtight home cannot breathe. The design answer is mechanical ventilation with heat recovery, or MVHR: stale air leaves through a heat exchanger, fresh filtered air arrives warmed by it, typically recovering at least 75 percent of the heat. Supply goes to living rooms and bedrooms, extract comes from kitchen and bathrooms.",
          "Windows still open. Occupants can purge ventilate on a mild evening exactly as in any home. The airtight layer simply stops uncontrolled leakage through cracks, which in a conventional house wastes heat in winter and pulls in dust, noise and moisture paths the designer never chose.",
        ],
      },
      {
        heading: "What the Numbers Feel Like: A Worked Example",
        paragraphs: [
          "Illustrative example only: a 120 square metre certified home at the heating limit uses 120 times 15, which is 1,800 kilowatt-hours of heat across a whole year. Many older homes use several times that per square metre. At that level, heating plant shrinks to a small unit, and comfort comes from warm internal surfaces rather than hot air blasts.",
          "Costs follow the same logic. Money moves from boiler size and fuel bills into insulation, windows, careful detailing and the ventilation unit. Whether that trade pays back depends on local energy prices, build cost and how long you stay, so any payback claim without those three inputs is marketing, not analysis.",
        ],
        table: {
          headers: ["Feature", "Conventional build", "Passive House"],
          rows: [
            ["Heat loss", "Set by minimum code", "Modelled and capped by criteria"],
            ["Airtightness", "Rarely tested", "Blower door test required"],
            ["Fresh air", "Leaks and open windows", "Filtered MVHR plus openable windows"],
            ["Heating plant", "Sized for a leaky envelope", "Small, because demand is small"],
            ["Proof", "Builder statement", "Certifier checks model, build and test"],
          ],
        },
      },
      {
        heading: "Retrofits, Hot Climates and Certification",
        paragraphs: [
          "Existing buildings use the sister standard EnerPHit, with relaxed targets such as a heating demand around 25 kilowatt-hours per square metre per year or a component-quality route, and airtightness at most 1.0 air changes per hour, because foundations and junctions are already fixed. Step-by-step retrofit plans sequence measures so early work does not block later certification.",
          "In hot and humid climates the same physics applies with different emphasis: shading, cooling and dehumidification demand, and humidity limits join the criteria. Certification runs in stages, design review, construction evidence and final test, through a Passive House Institute approved certifier. Ask any builder claiming the label which stage their last project reached, and for the test result.",
        ],
      },
    ],
    checklist: [
      "Ask for PHPP modelling before construction starts",
      "Draw the airtight layer on every section",
      "Specify windows as installed performance",
      "Plan MVHR routes and shading at design stage",
      "Require the blower door result in writing",
    ],
    faqs: [
      { question: "What are the five passive house principles?", answer: "Very good insulation, high-performance windows, controlled ventilation with heat recovery, thermal-bridge-free design, and an airtight building envelope, all verified against measured criteria." },
      { question: "Can you open windows in a passive house?", answer: "Yes. Openable windows are expected. The MVHR system handles background fresh air with heat recovery, and occupants open windows whenever they like." },
      { question: "Does passive house work in hot climates?", answer: "Yes, with shading, cooling and dehumidification criteria doing more of the work. The standard is performance-based and climate-adjusted through the PHPP model." },
      { question: "What is EnerPHit?", answer: "The Passive House Institute retrofit standard for existing buildings, with relaxed heating and airtightness targets that reflect fixed foundations and junctions." },
      { question: "Is passive house the same as net zero?", answer: "No. Passive House caps demand first. Net zero balances energy use with generation, which can hide a leaky envelope behind a large solar array. The two can combine well." },
    ],
    internalLinks: [
      { label: "Home Design hub", href: "/home-design/" },
      { label: "Open-plan kitchen living room layout", href: "/guides/open-plan-kitchen-living-room-layout/" },
      { label: "How to plan a bathroom renovation", href: "/guides/how-to-plan-a-bathroom-renovation/" },
    ],
    sources: [
      { label: "Passive House Institute", url: "https://passivehouse.com" },
      { label: "YourHome, Australian Government", url: "https://www.yourhome.gov.au/passive-design/passive-house" },
    ],
  },
  {
    slug: "automated-valuation-models-explained",
    title: "Automated Valuation Models Explained: How Accurate?",
    seoTitle: "Automated Valuation Models: Accuracy and Limits",
    metaDescription: "Online home value estimates are automated valuation models. How they work, what median error means in money, and when to distrust the number.",
    categorySlug: "real-estate-technology",
    subcategory: "Property Data Analytics",
    country: "Global",
    excerpt: "Every instant home value estimate is a model, not an appraisal. Its accuracy depends on comparable sales nearby, and the error is bigger off market.",
    quickAnswer: "An automated valuation model, or AVM, estimates a home value from public records, tax data, listings and recent nearby sales, with no visit. Portal models publish median errors around 2 percent for homes listed for sale and around 7 percent for homes off market, so treat the figure as a range, not a price.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-automated-valuation-models-explained.webp", alt: "Person reviewing property value charts on a laptop and printed reports" },
    sections: [
      {
        heading: "What an AVM Is, and Is Not",
        paragraphs: [
          "An AVM is software that values property at scale. It reads county and tax records for size, rooms, lot and year built, adds listing and sale history, and compares your home with recent sales of similar homes. The best-known consumer versions are portal estimates such as the Zestimate. Checked against Consumer Financial Protection Bureau and Federal Housing Finance Agency material on 2 January 2027.",
          "It is not an appraisal. No one inspects condition, renovations, noise, light or layout. A licensed appraiser visits, chooses comparable sales by judgement and signs a report a lender can rely on. An AVM gives a statistical starting point in seconds, which is useful exactly as long as you remember what it cannot see.",
        ],
        table: {
          headers: ["", "AVM estimate", "Licensed appraisal"],
          rows: [
            ["Visit", "None", "Interior and exterior inspection"],
            ["Data", "Records, listings, past sales", "Records plus observed condition"],
            ["Output", "Point estimate, sometimes a range", "Signed report with comparable grid"],
            ["Speed", "Seconds", "Days"],
            ["Best use", "Ballpark, monitoring, triage", "Lending, disputes, pricing decisions"],
          ],
        },
      },
      {
        heading: "How the Models Work",
        paragraphs: [
          "Most AVMs blend three ideas. Comparable-based models find similar recent sales and adjust for differences, automating what an agent does by hand. Hedonic models learn how much each feature, such as living area or an extra bathroom, tends to add to price across thousands of sales. Repeat-sales models take your last sale price and move it with local price change for homes sold more than once.",
          "Modern versions use machine learning to learn interactions between features, and serious providers attach a confidence score or forecast standard deviation. That second number matters as much as the estimate: it tells you how much the model trusts itself on your home, which depends mostly on how many clean, similar, recent sales surround it.",
        ],
      },
      {
        heading: "Accuracy in Money, Not Percentages",
        paragraphs: [
          "Accuracy is measured by comparing earlier estimates with later sale prices. The headline is median absolute percentage error: half of estimates land closer than that figure, half land further. Zillow publishes a median error near 1.8 percent for homes on the market and about 7.2 percent off market in recent reporting, and other portals publish similar off-market figures. The on-market number flatters the model, because the asking price itself anchors the estimate.",
          "Illustrative example only: on a 500,000 dollar home, a 7 percent median error is 35,000 dollars, and half of off-market estimates miss by more than that. Two websites disagreeing by 40,000 dollars on the same home is not a scandal; it is the published error rate showing up at your address. Price, offer and tax appeal decisions need sold comparables, not a portal midpoint.",
        ],
        table: {
          headers: ["Situation", "Typical median error", "On a 500,000 dollar home"],
          rows: [
            ["Listed for sale", "About 2 percent", "About 10,000 dollars"],
            ["Off market, data-rich suburb", "About 5 to 7 percent", "25,000 to 35,000 dollars"],
            ["Rural, unique or luxury home", "Often 10 percent or more", "50,000 dollars or more"],
          ],
        },
      },
      {
        heading: "When AVMs Mislead Most",
        paragraphs: [
          "Error grows where comparable sales are thin: rural areas, unusual homes, large lots, and streets where every house differs. It also grows when records are wrong. A missing extension, a wrong bedroom count or an unrecorded renovation feeds the model a different house from the one you own. Rapidly turning markets add lag, because the model learns from sales agreed months earlier.",
          "Since 1 October 2025, United States lenders using AVMs for mortgage collateral must follow quality control standards set by federal agencies, covering accuracy, non-discrimination and conflict of interest. That regulation is a reminder that model outputs used for credit decisions need governance, not blind trust.",
        ],
        bullets: [
          "Check the record data the model holds for your home",
          "Compare at least two estimates and the sold prices behind them",
          "Discount the figure where few similar homes have sold",
          "Never price or offer from a single portal number",
          "Use an appraisal when the decision is large or disputed",
        ],
      },
      {
        heading: "Using an Estimate Well",
        paragraphs: [
          "Used as a range, an AVM is genuinely helpful: tracking equity roughly, sense-checking an asking price, or deciding whether a tax appeal or refinance is worth exploring. Correct your home facts where the portal allows owner edits, then watch whether the estimate moves, which itself reveals how record-driven it is.",
          "For a sale, pair the estimate with an agent comparative market analysis built on sold homes. For a purchase, anchor on what similar homes closed for, not what a model thinks this one might fetch. The model is a fast first opinion. The market, recorded in closed sales, is the evidence.",
        ],
      },
    ],
    checklist: [
      "Read the estimate as a range using its median error",
      "Verify bedrooms, area and lot data in the record",
      "Check how many similar homes sold nearby recently",
      "Compare with sold comparables before pricing or offering",
      "Order an appraisal for lending or dispute decisions",
    ],
    faqs: [
      { question: "How accurate are online home value estimates?", answer: "Portal-published median errors are around 2 percent for listed homes and around 7 percent off market. Half of estimates miss by more than the median, and unique or rural homes miss by more." },
      { question: "Why do two websites value my home differently?", answer: "They use different data, models and update cycles, and each carries the same kind of error. A gap between estimates is normal and is itself a measure of uncertainty." },
      { question: "Can a lender rely on an AVM?", answer: "Lenders use AVMs for some decisions, and since October 2025 United States lenders must apply federal quality control standards when using them for mortgage collateral. Many loans still require an appraisal." },
      { question: "How do I correct my home data?", answer: "Check the facts on the portal and claim the home where owner editing is offered. Correct area, rooms and renovations, and fix county records if they are the source of the error." },
      { question: "Is an AVM the same as an appraisal?", answer: "No. An AVM never visits and signs nothing. An appraisal is a licensed professional opinion based on inspection and chosen comparable sales, prepared for a specific use." },
    ],
    internalLinks: [
      { label: "Real Estate Technology hub", href: "/real-estate-technology/" },
      { label: "How AI is used in real estate", href: "/guides/how-ai-is-used-in-real-estate/" },
      { label: "How to price your house for sale", href: "/guides/how-to-price-your-house-for-sale/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
      { label: "Federal Housing Finance Agency", url: "https://www.fhfa.gov" },
    ],
  },
  {
    slug: "how-to-become-a-property-manager",
    title: "How to Become a Property Manager: Licence and Route",
    seoTitle: "How to Become a Property Manager in the United States",
    metaDescription: "Property management entry runs through leasing experience and, in most states, a licence. The route, certifications and skills employers actually test.",
    categorySlug: "real-estate-careers",
    subcategory: "Property Management Careers",
    country: "United States",
    excerpt: "Most property managers start in leasing, then add licensing where their state requires it. Certificates help later; they never replace a required licence.",
    quickAnswer: "In the United States, property managers typically enter with a high school diploma and related experience, often starting in leasing or as an assistant manager, according to the Bureau of Labor Statistics. In most states, managing property for others for pay requires a property management or real estate broker licence, so check your state commission first.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-how-to-become-a-property-manager.webp", alt: "Property professional showing a home to clients on a patio" },
    sections: [
      {
        heading: "What the Job Actually Involves",
        paragraphs: [
          "A property manager runs rental homes or buildings for owners: marketing vacancies, screening applicants lawfully, signing leases, collecting rent, coordinating repairs, handling arrears and evictions through proper process, and reporting income and costs to owners. Commercial and community association management add budgets, contracts and board work. Checked against Bureau of Labor Statistics occupational guidance on 2 January 2027.",
          "The Bureau of Labor Statistics notes a high school diploma is the typical entry requirement for on-site roles, while employers may prefer a degree in business, accounting, finance or real estate for commercial work that handles larger finances and contracts. Several years of related experience, such as leasing or customer service, is the usual bridge into a full manager title.",
        ],
        table: {
          headers: ["Route stage", "Typical role", "What it proves"],
          rows: [
            ["Entry", "Leasing consultant", "Tours, applications, resident service"],
            ["Early", "Assistant manager", "Rent ledger, renewals, work orders"],
            ["Qualified", "Property manager", "Budget, team, owner reporting"],
            ["Senior", "Portfolio or regional manager", "Multiple sites, strategy, compliance"],
          ],
        },
      },
      {
        heading: "Licence First: The State Decides",
        paragraphs: [
          "Licensing is state law, and the pattern matters more than any national summary. In most states, renting, leasing or collecting rent for another person for compensation is licensed real estate activity, requiring a broker licence or work under a licensed broker. A smaller number of states issue a separate property management licence, and a few exempt some on-site or salaried roles. Managing your own property generally needs no licence.",
          "California, for example, requires a licence to collect rent and manage for a landlord, while resident managers are treated differently. Florida exempts salaried staff in an apartment community on-site rental office. Because exemptions are narrow, read your state real estate commission rules before managing anyone else property for pay, and repeat the check if you move states or change employer type.",
        ],
      },
      {
        heading: "Experience and Certifications, in Order",
        paragraphs: [
          "Certifications are voluntary credentials from professional bodies. They sort candidates and structure learning, but none is a government licence. The National Apartment Association Certified Apartment Leasing Professional expects about six months of on-site leasing, and its Certified Apartment Manager expects about 12 months of on-site management plus coursework and an exam.",
          "The Institute of Real Estate Management Certified Property Manager is a senior designation requiring 36 months of qualifying experience managing a minimum portfolio and performing a defined set of management functions. Its Accredited Residential Manager sits between entry and CPM level. Sequence them after experience, not instead of it: employers promote people who have already handled arrears, turnovers and a difficult winter.",
        ],
        table: {
          headers: ["Credential", "Body", "Experience gate"],
          rows: [
            ["CALP, leasing", "National Apartment Association", "About 6 months on-site leasing"],
            ["CAM, apartment manager", "National Apartment Association", "About 12 months on-site management"],
            ["ARM, residential manager", "IREM", "About 12 months managing a portfolio"],
            ["CPM, certified property manager", "IREM", "36 months qualifying experience"],
          ],
        },
      },
      {
        heading: "Skills Employers Test, With a Worked Example",
        paragraphs: [
          "Beyond licensing, managers are judged on numbers and law. Fair housing rules govern advertising, screening criteria and reasonable accommodations, and state landlord-tenant law sets notice, deposit and eviction process. Accounting is daily work: rent ledgers, delinquency, owner statements and, where required, trust accounts that keep client money separate.",
          "Illustrative example only: a 100-unit community at 1,400 dollars average rent has 140,000 dollars of monthly potential rent. Moving occupancy from 92 to 95 percent adds three units, or 4,200 dollars a month before costs. A manager who can explain that arithmetic, and the screening and renewal work behind it, interviews very differently from one who only lists duties.",
        ],
        bullets: [
          "Fair housing and state landlord-tenant law, current version",
          "Rent ledger, arrears process and owner reporting",
          "Vendor management and preventive maintenance planning",
          "Leasing funnel: enquiries, tours, applications, renewals",
          "Clear written communication with residents and owners",
        ],
      },
      {
        heading: "A Practical First Two Years",
        paragraphs: [
          "Start where hiring is constant: leasing offices, assistant manager roles and single-family management firms. Learn one property management software system properly, volunteer for renewals and turnovers, and keep a record of results you influenced, such as occupancy, arrears reduction or renewal rate, with the dates and context.",
          "In parallel, complete any licence your state requires and one entry certification once you meet its experience gate. Choose residential, commercial or association management deliberately by year two, because the budgets, law and career ladders diverge. The licence keeps you legal, experience makes you employable, and documented results get you promoted.",
        ],
      },
    ],
    checklist: [
      "Check your state commission licensing rule first",
      "Enter through leasing or assistant manager roles",
      "Learn fair housing and state tenancy process",
      "Add CAM or ARM after the experience gate",
      "Track occupancy, arrears and renewal results",
    ],
    faqs: [
      { question: "Do property managers need a degree?", answer: "Usually not for on-site residential roles, where a high school diploma plus experience is typical. Commercial employers may prefer a degree in business, accounting, finance or real estate." },
      { question: "Can I manage my own rentals without a licence?", answer: "Generally yes. Licensing usually bites when you manage property for others for compensation. Confirm your state exemptions before taking on third-party clients." },
      { question: "What is the difference between a licence and a certification?", answer: "A licence is government permission to do regulated work in that state. A certification such as CAM or CPM is a voluntary professional credential. One never substitutes for the other." },
      { question: "How long does it take to become a property manager?", answer: "Many people reach a full manager title after several years in leasing and assistant roles. The Bureau of Labor Statistics describes related experience as the normal entry path." },
      { question: "Which certification should I take first?", answer: "For apartments, CALP then CAM follows the experience ladder. For broader residential portfolios, ARM is the IREM entry step, with CPM as the senior designation." },
    ],
    internalLinks: [
      { label: "Real Estate Careers hub", href: "/real-estate-careers/" },
      { label: "Becoming a real estate agent", href: "/guides/becoming-a-real-estate-agent/" },
      { label: "Tenant screening checklist for landlords", href: "/guides/tenant-screening-checklist-for-landlords/" },
    ],
    sources: [
      { label: "Bureau of Labor Statistics", url: "https://www.bls.gov" },
      { label: "United States Department of Housing and Urban Development", url: "https://www.hud.gov" },
    ],
  },
  {
    slug: "waterfront-home-buying-checklist",
    title: "Waterfront Home Buying Checklist: Risks Behind the View",
    seoTitle: "Waterfront Home Buying Checklist: Flood, Dock, Seawall",
    metaDescription: "Before buying a waterfront home, verify frontage, water depth, seawall condition, dock permits, flood zone and insurance quotes in your own name.",
    categorySlug: "luxury-real-estate",
    subcategory: "Waterfront Estates",
    country: "United States",
    excerpt: "Waterfront value sits in frontage, depth and permits, and so does the risk. Flood cost, shoreline condition and legal access decide whether the view is worth it.",
    quickAnswer: "Before buying a waterfront home in the United States, verify whether it is direct frontage, water access or water view, measure water depth at low tide, inspect the seawall or shoreline protection, confirm dock permits, and get flood and homeowners insurance quotes in your name during the inspection period, not after closing.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-waterfront-home-buying-checklist.webp", alt: "House on a dock over calm water surrounded by trees at dusk" },
    sections: [
      {
        heading: "Frontage, Access or Just a View",
        paragraphs: [
          "Listings use waterfront loosely. Direct frontage means the parcel touches the water with nothing between. Water access means a shared dock, easement or community launch. Water view means you can see it. Each step down changes privacy, boating rights, resale pool and price, so establish which one you are buying from the survey and deed, not the photographs. Checked against FEMA and Consumer Financial Protection Bureau flood guidance on 2 January 2027.",
          "Ask how many linear feet of frontage the parcel has, where the legal boundary sits relative to mean high water, and what easements, shared access or public rights cross the shore. Riparian or littoral rights, the rights of a shore owner to access and use the water, vary by state and do not usually mean you own the water or the submerged land in front of the property.",
        ],
        table: {
          headers: ["Listing term", "What to verify", "Why it matters"],
          rows: [
            ["Direct frontage", "Survey, frontage feet, boundary datum", "Privacy, dock potential, value"],
            ["Water access", "Easement or community documents", "Shared use, fees, waiting lists"],
            ["Water view", "View protection, building rights nearby", "View can be built out"],
            ["Dock included", "Permits, depth, condition, transfer", "Unpermitted docks can be removed"],
          ],
        },
      },
      {
        heading: "Water Depth and the Dock Question",
        paragraphs: [
          "A dock over mud at low tide is scenery, not boating. Measure depth at mean low water at several points along the dock and compare it with your boat draft plus a safety margin. Ask about dredging history and whether a dredging programme or district exists, because private dredging usually needs permits and can be refused, especially in natural water bodies.",
          "Owning shore does not guarantee a new dock. Docks, lifts, pilings and seawalls commonly need local, state and sometimes federal approval, and submerged land may be leased from the state rather than owned. Request permits and maintenance records for every existing shoreline structure, and confirm they cover the structure as it stands and transfer to a buyer.",
        ],
      },
      {
        heading: "Shoreline Protection Is a Capital Asset",
        paragraphs: [
          "Seawalls, bulkheads, riprap and living shorelines hold the land itself in place, and in most cases the upland owner maintains and eventually replaces them. A general home inspection rarely covers them in depth. Commission a dedicated shoreline or marine inspection that reports material, age, leaning, tie-back condition, sinkholes behind the cap and erosion at the ends.",
          "Illustrative example only: if a surveyor flags a seawall with perhaps five years of life and replacement quotes in your market run to six figures, that future cost belongs in your offer arithmetic today, spread over the years you will own it. Sellers price the view. Buyers must also price the wall holding the view up.",
        ],
        bullets: [
          "Seawall material, age and remaining life in writing",
          "Erosion history and any coastal erosion area maps",
          "Setbacks that limit rebuilding or additions near shore",
          "Well, septic and drainage behaviour in wet seasons",
          "Access for heavy equipment if the wall needs replacement",
        ],
      },
      {
        heading: "Flood Zone, Elevation and Insurance in Your Name",
        paragraphs: [
          "Check the FEMA flood map for the parcel: zone X is minimal mapped hazard, zone AE is the 1 percent annual chance floodplain, and zone VE is coastal high hazard with wave action. A mortgage on a home in a Special Flood Hazard Area generally requires flood insurance. Flooding also happens outside mapped areas, so the map is a pricing input, not a guarantee.",
          "Request any elevation certificate, prior flood or storm damage records and the seller policy declarations, then obtain bindable quotes in your name before contingencies expire. Premiums turn on elevation, foundation type and distance to water, and they can swing monthly ownership cost by hundreds of dollars. A home you cannot insure at a price you accept is a home to renegotiate or leave.",
        ],
        table: {
          headers: ["Check", "Document", "Decision it drives"],
          rows: [
            ["Flood zone", "FEMA flood map panel", "Insurance requirement"],
            ["Elevation", "Elevation certificate", "Premium level"],
            ["Claims history", "Seller disclosure, policy records", "Risk and insurability"],
            ["Shoreline condition", "Marine inspection report", "Offer price and reserves"],
            ["Dock legality", "Permits and any submerged land lease", "Boating value, removal risk"],
          ],
        },
      },
      {
        heading: "Putting the Offer Together",
        paragraphs: [
          "Waterfront due diligence takes longer than a standard purchase, so negotiate an inspection period that fits marine survey, insurance quotes and permit verification. Make the offer conditional on the documents, not just the house: survey, permits, elevation certificate and insurance bindability.",
          "Finally, test the life you are buying. Visit at low tide, in wind, and on a busy weekend. Check boat traffic noise, public access use, parking for guests and how the shore smells in late summer. The view sells the home in an afternoon. Depth, permits, wall and insurance decide whether it was a good buy for the next twenty years.",
        ],
      },
    ],
    checklist: [
      "Confirm frontage type from survey and deed",
      "Measure depth at mean low water",
      "Inspect seawall and shoreline separately",
      "Verify dock permits and any submerged land lease",
      "Get flood quotes in your name before contingencies end",
    ],
    faqs: [
      { question: "Can I build a dock on my waterfront lot?", answer: "Not automatically. Docks and lifts usually need local and state permits, sometimes federal approval, and submerged land may be state owned or leased. Verify before valuing the lot as dockable." },
      { question: "Who maintains a seawall?", answer: "In most cases the upland property owner inspects, maintains and replaces a private seawall. Get its condition and remaining life in writing before you buy." },
      { question: "What is an elevation certificate?", answer: "A survey document recording the elevation of a building relative to expected flood levels. Insurers use it to price flood cover, and it can materially change the premium." },
      { question: "Is flood insurance required for waterfront homes?", answer: "A mortgage on a home in a mapped Special Flood Hazard Area generally requires it. Even outside mapped areas, waterfront owners should price the risk rather than assume safety." },
      { question: "What are riparian rights?", answer: "Rights of a shore owner to access and use adjoining water, such as boating and fishing, defined by state law. They do not usually include owning the water or submerged land." },
    ],
    internalLinks: [
      { label: "Luxury Real Estate hub", href: "/luxury-real-estate/" },
      { label: "Penthouse vs luxury apartment", href: "/guides/penthouse-vs-luxury-apartment/" },
      { label: "Flood insurance explained in the United States", href: "/guides/flood-insurance-explained-united-states/" },
    ],
    sources: [
      { label: "FEMA", url: "https://www.fema.gov" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "how-property-development-finance-works",
    title: "How Property Development Finance Works",
    seoTitle: "How Development Finance Works: Loan to Cost and GDV",
    metaDescription: "Development loans are sized by loan to cost and loan to GDV, drawn in stages against certified work, and repaid from sales or refinance at exit.",
    categorySlug: "property-development",
    subcategory: "Development Finance",
    country: "United Kingdom",
    excerpt: "A development loan funds a building that does not exist yet. Equity goes in first, the lender funds certified stages, and sales repay the debt.",
    quickAnswer: "Property development finance is a short-term loan that funds land and construction in stages. Lenders size it two ways, loan to cost and loan to gross development value, and advance the lower figure. Developer equity is spent first, a monitoring surveyor certifies each drawdown, interest often rolls up, and sales or refinance repay the loan at exit.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-how-property-development-finance-works.webp", alt: "Tower crane over a building under construction against a blue sky" },
    sections: [
      {
        heading: "Lending Against a Building That Does Not Exist",
        paragraphs: [
          "A normal mortgage lends against a finished property with a market value today. Development finance lends against a plan: land, a build contract, professional fees, contingency and finance costs, repaid when the finished units sell or refinance. That is why the structure looks different, with staged drawdowns, cost checks and an exit test at every stage. Checked against Royal Institution of Chartered Surveyors and Bank of England material on 2 January 2027.",
          "The money forms a stack. Senior debt is repaid first and costs least. Mezzanine or preferred equity sits behind it, costs more and absorbs more risk. Developer equity goes in first, comes out last and takes the profit or the first loss. Every layer prices the same question: how sure is the exit?",
        ],
        table: {
          headers: ["Layer", "Provided by", "Repaid", "Cost logic"],
          rows: [
            ["Senior debt", "Banks, specialist lenders, debt funds", "First", "Lowest, best secured"],
            ["Mezzanine or preferred equity", "Investors", "After senior debt", "Higher, more risk"],
            ["Developer equity", "Developer and partners", "Last", "Shares profit, first loss"],
          ],
        },
      },
      {
        heading: "The Two Sizing Tests: Loan to Cost and Loan to GDV",
        paragraphs: [
          "Lenders test the facility two ways and lend the lower result. Loan to cost compares the loan with total project cost: land, build, professional fees, planning charges, finance and contingency. It shows how much of your own money is at risk. Loan to GDV compares the loan, including rolled-up interest, with gross development value, the expected value of the finished scheme as assessed by the lender valuer. It shows how far values could fall before the debt is exposed.",
          "Illustrative example only: a scheme costs 10 million pounds in total and has a GDV of 14 million pounds. A 7 million pound facility is 70 percent loan to cost and 50 percent loan to GDV. The developer must fund the other 3 million pounds of cost as equity or junior capital, and peak debt, usually just before first sales complete, is the figure the limits are tested against.",
        ],
        table: {
          headers: ["Test", "Compares loan with", "Lender concern"],
          rows: [
            ["Loan to cost", "Total project cost", "Developer skin in the game"],
            ["Loan to GDV", "Finished scheme value", "Value fall before debt is exposed"],
            ["Facility offered", "Lower of the two results", "Both limits respected at peak debt"],
          ],
        },
      },
      {
        heading: "Equity First, Then Certified Drawdowns",
        paragraphs: [
          "Before the first advance, conditions precedent must be satisfied: planning consent, a signed build contract, often fixed price, with a contractor the lender has reviewed, insurance, a quantity surveyor report that the budget builds the scheme, and sometimes a required share of presales with deposits paid. The lender may advance part of the land price on day one, or require equity to buy the land outright.",
          "After that, money is released in arrears, usually monthly. The monitoring surveyor inspects, certifies work done and re-runs the cost-to-complete test: is the money still available enough to finish the building? If costs overrun beyond contingency, the developer funds the gap before the next drawdown. Interest is commonly capitalised, added to the balance rather than paid monthly, which is why finance cost itself sits inside total cost.",
        ],
        bullets: [
          "Equity spent before lender money, as first-loss buffer",
          "Drawdowns only against certified completed work",
          "Cost-to-complete test at every drawdown",
          "Contingency sized for genuine unknowns",
          "Presales de-risk the exit and may be a condition",
        ],
      },
      {
        heading: "Exit: Sales, Refinance or Exit Finance",
        paragraphs: [
          "The loan is repaid at exit. For homes built for sale, settlements repay the facility unit by unit, often with an agreed release price per unit above its share of debt, so the lender position improves as sales complete. For build-to-rent or commercial schemes, a term loan or investment refinance replaces development debt once income is proven.",
          "If sales are slower than planned, development exit finance can refinance the completed scheme at a lower rate while units sell, but it is still debt against unsold stock. The exit assumption, price, pace and buyer depth, is therefore underwritten as hard as the build cost. A scheme that only works at peak prices with instant sales is not financed prudently at any loan to cost.",
        ],
      },
      {
        heading: "What Lenders Look For in the Developer",
        paragraphs: [
          "Track record, a realistic budget with contingency, a credible contractor, planning risk already retired, and equity that is genuinely cash rather than borrowed elsewhere all matter. So does honesty about the appraisal: GDV is set by the lender valuer, not the developer spreadsheet, and a lower valuation shrinks the facility through the loan to GDV test even when costs are unchanged.",
          "For a first scheme, smaller sites, joint ventures with an experienced partner, or building under a main contractor with a fixed price are common ways to become financeable. The structure rewards schemes where the numbers survive a value fall and a cost rise at the same time. That stress test, run before signing, is the cheapest insurance in development.",
        ],
      },
    ],
    checklist: [
      "Build total cost including finance and contingency",
      "Test the loan against cost and GDV, take the lower",
      "Prove equity cash and presale demand early",
      "Expect certified drawdowns and cost-to-complete checks",
      "Stress the exit for slower sales and lower prices",
    ],
    faqs: [
      { question: "What is loan to cost?", answer: "The development loan divided by total project cost, including land, build, fees, finance and contingency. At 70 percent loan to cost, the developer funds 30 percent of costs." },
      { question: "What does GDV mean?", answer: "Gross development value: the expected market value of the finished scheme, assessed by the lender valuer. Loan to GDV compares peak debt with that finished value." },
      { question: "Why is equity spent first?", answer: "Equity is the lender first-loss buffer. Spending it first proves commitment and means cost overruns hit the developer before the lender." },
      { question: "How is development finance repaid?", answer: "From sales settlements as units complete, or by refinancing the finished, income-producing scheme onto longer-term debt." },
      { question: "What happens if build costs overrun?", answer: "Contingency absorbs the first overrun. Beyond that, the cost-to-complete test usually requires the developer to inject more equity before further drawdowns." },
    ],
    internalLinks: [
      { label: "Property Development hub", href: "/property-development/" },
      { label: "Property development feasibility basics", href: "/guides/property-development-feasibility-basics/" },
      { label: "Outline vs full planning permission in England", href: "/guides/outline-vs-full-planning-permission-england/" },
    ],
    sources: [
      { label: "Royal Institution of Chartered Surveyors", url: "https://www.rics.org" },
      { label: "Bank of England", url: "https://www.bankofengland.co.uk" },
    ],
  },
  {
    slug: "how-to-manage-a-vacation-rental-remotely",
    title: "How to Manage a Vacation Rental Remotely",
    seoTitle: "Manage a Vacation Rental Remotely: Systems That Work",
    metaDescription: "Remote vacation rental management works with a local cleaner, backup help, smart access, photo-verified turnovers and a written emergency plan.",
    categorySlug: "vacation-rentals",
    subcategory: "Vacation Rental Management",
    country: "Global",
    excerpt: "Software handles bookings and messages. People handle turnovers, lockouts and leaks. Remote hosting works when both sides are designed before the first guest.",
    quickAnswer: "You can manage a vacation rental from another city if three things exist before the first guest: a reliable local cleaner plus a backup, keyless access with a spare way in, and a written emergency plan with local contacts. Bookings, pricing and guest messages run remotely; cleaning, repairs and lockouts never do.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-how-to-manage-a-vacation-rental-remotely.webp", alt: "Neatly made hotel style bed with white linens in a vacation rental bedroom" },
    sections: [
      {
        heading: "Sort Every Job Into Remote or On-Site",
        paragraphs: [
          "Remote hosting fails when owners buy apps before hiring people. Start by sorting the work. Pricing, calendar, guest messages, accounting and review replies are remote. Cleaning, laundry, restocking, repairs, lockouts and neighbour complaints are physical, and each needs a named local person and a backup. Checked against booking platform host guidance on 2 January 2027.",
          "Some cities require a local contact who can respond in person within a set time, and short-term rental permits often name that person. Check the local rule before assuming a purely virtual operation is legal at your address. A co-host or local manager is the usual answer where the rule bites.",
        ],
        table: {
          headers: ["Job", "Remote?", "Who does it"],
          rows: [
            ["Pricing and calendar", "Yes", "Owner or pricing tool with a floor price"],
            ["Guest messages", "Yes", "Scheduled messages plus a human on call"],
            ["Cleaning and laundry", "No", "Local cleaner, photo-verified"],
            ["Restocking", "No", "Cleaner against minimum stock levels"],
            ["Repairs", "No", "Handyman, plumber, electrician on call"],
            ["Lockout at midnight", "No", "Local key holder or backup access"],
          ],
        },
      },
      {
        heading: "Access That Works When You Are Asleep",
        paragraphs: [
          "Use a smart lock or keypad with a unique, time-limited code per stay, activated at check-in and expiring at checkout. Send a photo of the entrance and plain instructions, not just a code. Keep a backup way in that does not depend on you: a lockbox whose code only your cleaner knows, or a key held by a local helper.",
          "Batteries and Wi-Fi are the quiet failure points. Replace lock batteries on a schedule, keep spares on site, and know what the lock does when the internet drops. Record who holds which key and code, and revoke access the day a cleaner or helper leaves the team.",
        ],
      },
      {
        heading: "The Cleaner Is Your Eyes and Ears",
        paragraphs: [
          "Between guests, the cleaner is often the only person who sees the property, so treat the role as inspection plus cleaning. A room-by-room checklist with completion photos confirms beds made, supplies stocked, damage reported and the home guest-ready before the next arrival. Damage photos come before cleaning starts, while the evidence is fresh.",
          "Hire for reliability over price, pay promptly, and keep a second cleaner who has seen the property for the day the first cannot make a same-day turnover. Set minimum stock levels for linen, towels and consumables, with a reorder trigger, so a full house never meets an empty cupboard.",
        ],
        bullets: [
          "Photo report after every turnover, before check-in",
          "Damage and low stock reported the same day",
          "Backup cleaner briefed and property-aware",
          "Minimum stock levels with a reorder routine",
          "Entry code tested by a person, not only an app log",
        ],
      },
      {
        heading: "Messages, Manual and the Time Cost",
        paragraphs: [
          "A house manual covering Wi-Fi, heating, parking, rubbish days and checkout steps, paired with scheduled messages at booking, before arrival and after checkout, answers routine questions without you. Decide who answers guests at night and while you travel: you, a remote co-host or a service, with authority limits for refunds and relocations agreed in advance.",
          "Illustrative example only: eight stays a month at 30 minutes of messages, pricing checks and turnover review per stay is four hours of remote work, plus a weekly hour reviewing prices and next arrivals. Price that time honestly against a co-host fee or full management percentage, and the right structure for your distance usually becomes obvious.",
        ],
        table: {
          headers: ["Routine", "Frequency", "Purpose"],
          rows: [
            ["Check unanswered messages and tomorrow arrivals", "Daily", "No guest waits, no surprise turnover"],
            ["Review cleaner photos", "Every turnover", "Catch damage and stock gaps early"],
            ["Review open nights, prices, cleaner roster", "Weekly", "Fill gaps, confirm cover"],
            ["Supplies, small repairs, accounts", "Monthly", "Prevent drift and surprise costs"],
          ],
        },
      },
      {
        heading: "Emergency Plan and Privacy Rules",
        paragraphs: [
          "Write one page and share it with every local contact: who to call first for water, power, lockout, noise and safety issues, where the water main, breaker panel and gas shut-off are, with photos, and when to call emergency services instead of you. Test the plan with a drill message before the first busy weekend.",
          "Monitoring devices need care. Exterior cameras and noise sensors may be allowed with clear disclosure under platform rules and local law, while interior recording is prohibited by major platforms and often by law. Check current platform policy and local rules before installing anything, and disclose exactly what exists in the listing.",
        ],
      },
    ],
    checklist: [
      "Hire cleaner, backup cleaner and handyman first",
      "Install keyless access plus an independent backup",
      "Write the house manual and scheduled messages",
      "Set minimum stock levels and photo turnovers",
      "Share a one-page emergency plan locally",
    ],
    faqs: [
      { question: "Can I run a vacation rental from another city?", answer: "Yes, with a local team for physical jobs, keyless access with backup, and systems for messages and turnovers. Some cities require a local contact who can attend in person, so check permit rules." },
      { question: "What if my cleaner cancels on a turnover day?", answer: "That is why a second cleaner who knows the property is part of the setup, not a luxury. Same-day turnovers need cover that can be activated with one message." },
      { question: "Do I need a smart lock?", answer: "You need reliable self check-in with a backup. A smart lock with per-stay codes is the common choice, backed by a lockbox or local key holder for failures." },
      { question: "How often should I visit the property?", answer: "Often enough to audit condition, stock and cleaner standards in person, commonly every few months for an active rental, and after any major incident or repair." },
      { question: "Can I install cameras for security?", answer: "Exterior devices may be permitted with full disclosure under platform rules and local law. Interior recording is prohibited by major platforms. Check both before installing." },
    ],
    internalLinks: [
      { label: "Vacation Rentals hub", href: "/vacation-rentals/" },
      { label: "How vacation rental income works", href: "/guides/how-vacation-rental-income-works/" },
      { label: "Short-term rental rules: check local law", href: "/guides/short-term-rental-rules-check-local-law/" },
    ],
    sources: [
      { label: "Airbnb", url: "https://www.airbnb.com" },
      { label: "Federal Trade Commission", url: "https://www.ftc.gov" },
    ],
  },
  {
    slug: "flood-insurance-explained-united-states",
    title: "Flood Insurance Explained in the United States",
    seoTitle: "Flood Insurance Explained: NFIP Limits and 30-Day Wait",
    metaDescription: "Standard home insurance excludes flooding. NFIP limits, the 30-day waiting period, what is covered and how to judge whether the cap leaves a gap.",
    categorySlug: "property-insurance",
    subcategory: "Flood Insurance",
    country: "United States",
    excerpt: "Flood cover is a separate policy with its own caps and a 30-day wait. The gap between the NFIP limit and your rebuild cost is the number to check.",
    quickAnswer: "In the United States, standard homeowners and renters policies typically do not cover flood damage. The National Flood Insurance Program, run by FEMA, sells building cover up to 250,000 dollars and contents cover up to 100,000 dollars for a single-family home, usually after a 30-day waiting period, in participating communities.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-flood-insurance-explained-united-states.webp", alt: "Aerial view of a residential neighbourhood inundated by brown floodwater" },
    sections: [
      {
        heading: "The Gap in a Standard Policy",
        paragraphs: [
          "Most homeowners, renters and commercial policies exclude flood, meaning rising water from outside: overflowing rivers, storm surge, rapid surface runoff. A burst pipe inside the home is a different peril and may be covered. That single distinction is why flood insurance exists as a separate purchase. Checked against FloodSmart and FEMA guidance on 2 January 2027.",
          "The National Flood Insurance Program, created in 1968 and run by FEMA, fills the gap in communities that adopt floodplain management rules. Policies are sold through private Write Your Own insurers under their own names and through NFIP Direct. Private flood insurers also write cover, sometimes with higher limits or shorter waits, and lenders assess whether a private policy meets requirements where flood cover is mandatory.",
        ],
        table: {
          headers: ["Item (single-family home)", "NFIP position", "Note"],
          rows: [
            ["Building coverage", "Up to 250,000 dollars", "Structure and built-in systems"],
            ["Contents coverage", "Up to 100,000 dollars", "Bought separately from building cover"],
            ["Deductibles", "Separate for building and contents", "Both can apply in one claim"],
            ["Waiting period", "Typically 30 days", "Exceptions below"],
            ["Valuables such as art and furs", "Limited, commonly 2,500 dollars", "Collections need separate cover"],
          ],
        },
      },
      {
        heading: "The 30-Day Wait and Its Exceptions",
        paragraphs: [
          "A new NFIP policy, or an increase in cover, normally takes effect after 30 days. Buying when a storm is forecast is therefore too late, by design. FloodSmart lists the main exceptions: no wait when cover is bought while obtaining, increasing, extending or renewing a mortgage; a one-day wait for property newly designated high risk when bought promptly after a map change; and a one-day wait for certain post-wildfire flooding on federal land.",
          "Policies run for one year and do not renew automatically, though a grace period applies. Put the renewal date in a calendar with the mortgage and homeowners policy dates, because a lapsed flood policy restarts the waiting period problem at the worst possible moment.",
        ],
      },
      {
        heading: "What Counts as a Flood, and What Is Covered",
        paragraphs: [
          "The NFIP defines flooding as a general and temporary condition where normally dry land is partly or completely inundated, affecting two or more acres or two or more properties, one of them yours. Building cover pays for the structure, foundation, plumbing, electrical systems, central air and built-in items. Contents cover pays for furniture, clothing, electronics and appliances, bought as its own limit.",
          "Basement cover is restricted to cleanup and items that service the building, such as furnaces, water heaters, washers, dryers and breaker boxes, not finished living space or stored belongings. Landscaping, pools, fences, vehicles and living expenses during repairs are generally outside NFIP cover. Read the declarations page against your actual rooms, not the sales summary.",
        ],
        bullets: [
          "Building and contents are separate limits and deductibles",
          "Basement contents are largely excluded",
          "No cover for living expenses while repairs happen",
          "Valuables have low sub-limits inside contents cover",
          "Increased Cost of Compliance may help with code-required elevation or demolition after severe damage",
        ],
      },
      {
        heading: "The Cap Versus Rebuild Cost: A Worked Example",
        paragraphs: [
          "Illustrative example only: rebuilding your home would cost 420,000 dollars, but NFIP building cover caps at 250,000 dollars. The uninsured gap is 170,000 dollars before any deductible. Owners in that position compare private flood policies with higher limits, or excess cover above the NFIP policy, rather than discovering the cap after a claim.",
          "Pricing since April 2023 runs under Risk Rating 2.0, which prices individual property risk using factors such as distance to water, elevation, foundation type and rebuild cost, rather than flood zone alone. Two neighbours in the same zone can pay different premiums. An elevation certificate and mitigation steps such as raising utilities can affect the price, so ask what evidence the insurer will credit.",
        ],
        table: {
          headers: ["Question", "Where to check", "Why"],
          rows: [
            ["Am I in a high-risk zone?", "FEMA Flood Map Service Center", "Lender requirement and pricing"],
            ["Does my community participate?", "FEMA community status listings", "NFIP availability"],
            ["Is the cap enough?", "Rebuild cost estimate vs 250,000 dollars", "Excess cover decision"],
            ["When does cover start?", "Policy declarations and wait rules", "Avoid uninsured closing gaps"],
          ],
        },
      },
      {
        heading: "Who Must Buy, and Who Should Consider It",
        paragraphs: [
          "If you have a federally backed mortgage on a home in a Special Flood Hazard Area, flood insurance is generally required for the life of the loan. Outside mapped high-risk areas it is usually optional, yet flooding occurs outside those areas too, and contents-only cover is available to renters who own no building.",
          "Decide with numbers: your elevation, distance to water, prior water history, rebuild cost against the cap, and the premium for building plus contents. Photograph rooms and keep an inventory before any loss, store documents outside the flood path, and review cover after renovations that raise rebuild cost. Flood insurance is bought in dry weather, for a wet day you cannot schedule.",
        ],
      },
    ],
    checklist: [
      "Check your flood zone and community participation",
      "Compare rebuild cost with the 250,000 dollar cap",
      "Buy before the 30-day wait becomes a problem",
      "Insure contents separately, including as a renter",
      "Calendar renewal and keep a photo inventory",
    ],
    faqs: [
      { question: "Does homeowners insurance cover flooding?", answer: "Typically no. Standard policies exclude flood from rising water outside the home. Flood cover is bought separately through the NFIP or a private flood insurer." },
      { question: "How long before flood insurance takes effect?", answer: "Usually 30 days after purchase. Exceptions include buying in connection with a mortgage, where there is no wait, and certain newly mapped or post-wildfire cases with a one-day wait." },
      { question: "What are the NFIP coverage limits?", answer: "For a single-family home, up to 250,000 dollars of building coverage and 100,000 dollars of contents coverage, bought separately with separate deductibles." },
      { question: "Can renters buy flood insurance?", answer: "Yes. Renters can buy contents coverage up to 100,000 dollars under the NFIP, which matters because a landlord policy does not cover tenant belongings." },
      { question: "Is flood insurance required outside high-risk zones?", answer: "Generally not by lenders, but flooding happens outside mapped high-risk areas. Elevation, water history and rebuild cost should drive the decision." },
    ],
    internalLinks: [
      { label: "Property Insurance hub", href: "/property-insurance/" },
      { label: "Homeowners insurance basics in the United States", href: "/guides/homeowners-insurance-basics-united-states/" },
      { label: "Waterfront home buying checklist", href: "/guides/waterfront-home-buying-checklist/" },
    ],
    sources: [
      { label: "FloodSmart", url: "https://www.floodsmart.gov" },
      { label: "FEMA", url: "https://www.fema.gov" },
    ],
  },
  {
    slug: "how-housing-policy-affects-home-prices",
    title: "How Housing Policy Affects Home Prices",
    seoTitle: "How Housing Policy Affects Home Prices and Supply",
    metaDescription: "Zoning, permitting, credit, taxes and buyer subsidies move home prices at different speeds. A lever-by-lever guide to direction, timing and winners.",
    categorySlug: "news",
    subcategory: "Housing Policy News",
    country: "Global",
    excerpt: "Policy sets how many homes can be built, how much buyers can borrow and who gets help. Prices adjust where supply cannot respond.",
    quickAnswer: "Housing policy affects prices through four levers: rules that cap or allow new supply, credit conditions that set bidding power, taxes that change the cost of owning, and subsidies that raise buyer demand. Supply rules act slowly and durably, credit acts fast, and demand help without new supply tends to bid prices up.",
    readingMinutes: 7,
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    featured: true,
    image: { src: "/images/article-how-housing-policy-affects-home-prices.webp", alt: "Dense high-rise residential apartment buildings in a city" },
    sections: [
      {
        heading: "Supply Rules: Zoning, Height and Parking",
        paragraphs: [
          "Zoning decides what may be built where: houses only, apartments, mixed use, how tall, how many parking spaces, how far from the boundary. Where rules allow only one house per lot across most residential land, a growing city cannot add homes near jobs, so demand bids up the fixed stock. Researchers consistently rank restrictive zoning among the strongest drivers of high prices in supply-constrained cities. Checked against United States Department of Housing and Urban Development and Federal Reserve material on 2 January 2027.",
          "Permitting speed is the quieter half. Every year of delay adds finance, tax and professional costs before a single home exists, and some projects die in process. Faster, predictable approvals do not lower prices overnight, because building takes years, but they change how much supply arrives over a decade, which is the horizon prices ultimately follow.",
        ],
        table: {
          headers: ["Policy lever", "Price direction", "Speed", "Who gains first"],
          rows: [
            ["Allow more homes near jobs", "Downward pressure", "Slow, years", "Renters and future buyers"],
            ["Faster permitting", "Downward pressure", "Medium", "Builders, then buyers"],
            ["Cheaper credit", "Upward pressure", "Fast, months", "Existing owners, sellers"],
            ["Buyer grants, supply fixed", "Upward pressure", "Fast", "Sellers of eligible homes"],
            ["Property tax caps", "Mixed, lock-in", "Slow", "Long-term owners"],
          ],
        },
      },
      {
        heading: "Credit: The Fast Lever",
        paragraphs: [
          "Most homes are bought with borrowed money, so interest rates and lending rules set what a monthly payment can bid. When rates fall, the same income supports a larger loan and buyers compete prices up. When rates rise, purchasing power shrinks, sales slow first and prices adjust where sellers must transact.",
          "Rate rises also create lock-in: owners holding cheap fixed mortgages avoid moving and taking a dearer loan, which cuts listings and supports prices even as affordability worsens. That is why a rate shock can produce fewer sales without the price falls simple models predict, a pattern seen in the United States after 2022.",
        ],
      },
      {
        heading: "Taxes and Subsidies: Help That Can Bid Prices Up",
        paragraphs: [
          "Tax policy shapes owning costs. Mortgage interest deductions lower borrowing cost for owners who can use them. Property tax caps protect long-term owners from rising bills but can lock them into homes they would otherwise sell, tightening supply. Transaction taxes such as stamp duty discourage moving, which reduces listings and labour mobility alike.",
          "First-time buyer grants and deposit help raise demand for a fixed pool of starter homes. Illustrative example only: if 100 eligible buyers each gain 10,000 dollars of extra bidding power for 80 suitable homes, sellers capture much of the help in price. The same money paired with new supply, or targeted at new-build homes, adds homes instead of only adding bids. Design decides who the subsidy really pays.",
        ],
        bullets: [
          "Demand help without supply tends to capitalise into prices",
          "Supply reform helps slowly but durably",
          "Credit changes move prices fastest",
          "Tax caps protect incumbents and reduce listings",
          "Transaction taxes discourage moves and downsizing",
        ],
      },
      {
        heading: "Building Costs, Labour and Materials",
        paragraphs: [
          "Policy also reaches construction inputs: tariffs on lumber, steel and fixtures, immigration rules that affect the building workforce, energy codes and development fees. Each raises the cost floor under new homes. Builders respond by building fewer, larger or more expensive units where margins survive, which starves the entry-level segment first.",
          "None of this makes codes or fees wrong in themselves. Energy standards cut running costs, and infrastructure charges pay for roads and schools. The price question is cumulative: when land, delay, fees, materials and finance all rise together, the cheapest legal new home drifts above what median incomes can buy, and the market rations by price.",
        ],
        table: {
          headers: ["Cost input", "Policy channel", "Effect on new supply"],
          rows: [
            ["Land", "Zoning scarcity near jobs", "Fewer, dearer sites"],
            ["Time", "Permitting and appeals", "Finance cost, dead projects"],
            ["Materials", "Tariffs and trade rules", "Higher build cost floor"],
            ["Labour", "Immigration and training", "Slower builds, higher wages"],
            ["Fees", "Development charges", "Entry-level homes hit first"],
          ],
        },
      },
      {
        heading: "Reading Policy News Without Being Fooled",
        paragraphs: [
          "When a housing announcement lands, ask four questions. Does it add homes, add bidding power, cut owning costs, or cut building costs? Over what timeline? In which places, since zoning is local while credit is national? And who captures the benefit if supply cannot move?",
          "Prices are where these levers meet incomes and population. A city that allows building can absorb growth with modest price change. A city that caps supply converts the same growth into bidding wars, longer commutes and adult children living at home. Policy does not set your house price directly. It sets how scarce homes like yours are allowed to be.",
        ],
      },
    ],
    checklist: [
      "Classify each policy: supply, credit, tax or subsidy",
      "Ask the timeline before expecting price effects",
      "Check whether demand help is paired with new supply",
      "Separate local zoning from national credit conditions",
      "Watch listings and months of supply, not headlines",
    ],
    faqs: [
      { question: "What policy lowers home prices fastest?", answer: "Credit tightening moves prices fastest by cutting bidding power, but it also cuts sales. Supply reform is slower and more durable because it adds actual homes." },
      { question: "Why do first-time buyer grants push prices up?", answer: "When eligible buyers gain extra bidding power for a fixed pool of homes, sellers capture much of the help in higher prices. Pairing help with new supply changes that outcome." },
      { question: "How does zoning affect house prices?", answer: "Zoning caps how many homes can exist near jobs and services. In growing places, that scarcity converts demand into higher prices and rents instead of more building." },
      { question: "What is the mortgage lock-in effect?", answer: "Owners with cheap fixed-rate mortgages avoid moving because a new loan would cost far more. Listings fall, which supports prices even when affordability is poor." },
      { question: "How long does new supply take to affect prices?", answer: "Years, because land, permits and construction are slow. The effect compounds over a decade, which is why supply policy is judged on completions, not announcements." },
    ],
    internalLinks: [
      { label: "Real Estate News hub", href: "/news/" },
      { label: "Months of supply in the housing market", href: "/guides/months-of-supply-housing-market/" },
      { label: "Median home price explained", href: "/guides/median-home-price-explained/" },
    ],
    sources: [
      { label: "United States Department of Housing and Urban Development", url: "https://www.hud.gov" },
      { label: "Federal Reserve", url: "https://www.federalreserve.gov" },
    ],
  },
];
