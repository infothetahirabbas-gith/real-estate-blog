import type { Article } from "./articles-types";

// Day 3 of the daily 10 articles programme, 1 Jan 2027, Batch A.
// Research sheets: goal hidden_files/research/2027-01-01.md.
export const articles20270101: Article[] = [
  {
    slug: "earnest-money-deposit-explained",
    title: "Earnest Money Deposit Explained: Amount, Refunds, Risks",
    seoTitle: "Earnest Money Deposit: How Much and When It Is Refunded",
    metaDescription: "Earnest money shows a seller you are serious. See typical amounts in the United States, who holds it, and the contract deadlines that decide refunds.",
    categorySlug: "buying",
    subcategory: "Home Buying Process",
    country: "United States",
    excerpt: "Earnest money is the first real money a buyer commits. The amount matters less than the contract deadlines around it, because those dates decide whether you get it back.",
    quickAnswer: "Earnest money is a good faith deposit a buyer pays under a signed purchase contract in the United States. The National Association of Realtors says deposits typically range from 1 to 10 percent of the price. It is held in escrow, credited to your costs at closing, and usually refunded only if you cancel for a reason the contract allows, inside its deadlines.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-earnest-money-deposit-explained.webp", alt: "People reviewing and signing an offer to purchase real estate document" },
    sections: [
      {
        heading: "What Earnest Money Actually Is",
        paragraphs: [
          "The Consumer Financial Protection Bureau defines earnest money as a deposit a buyer pays to show good faith on a signed contract to buy a home. It is not a fee, and it is not extra money on top of the price. If the sale closes, it is applied to your down payment or closing costs, so your cash to close falls by the same amount.",
          "Its real job is signalling. A seller who takes a home off the market wants proof the buyer will perform. A meaningful deposit, paid on time, tells the seller your offer is serious. In return, the contract gives you defined windows to inspect, appraise and finance the purchase.",
        ],
        table: {
          headers: ["Question", "Short answer"],
          rows: [
            ["Typical amount", "1 to 10 percent of price, per the National Association of Realtors; local custom decides"],
            ["Who holds it", "Usually a neutral third party: title or escrow company, closing attorney, or broker trust account"],
            ["At closing", "Credited toward down payment or closing costs"],
            ["If you cancel properly", "Refunded when the contract allows the cancellation and you act in time"],
            ["If you walk away", "May be forfeited to the seller"],
          ],
        },
      },
      {
        heading: "How Much Should You Offer?",
        paragraphs: [
          "No federal law sets the amount. It is a negotiated contract term shaped by local custom, price and competition. On an illustrative 400,000 dollar home, 1 percent is 4,000 dollars and 3 percent is 12,000 dollars. The deposit is the same money either way at closing, but the risk is not the same if the deal fails outside your contingencies.",
          "Match the deposit to the market, not to your enthusiasm. In a slow market, a modest deposit with clean terms can win. In a bidding contest, sellers may read a larger deposit as confidence. Never offer a deposit you cannot afford to lose, because the whole point of the deposit is that losing it hurts.",
        ],
      },
      {
        heading: "Who Holds It, and the Two Escrows",
        paragraphs: [
          "The deposit should sit with a neutral holder named in the contract, in a segregated escrow or trust account. Pay by a traceable method to that named holder, and get a receipt. Wire fraud targets exactly this payment, so verify wiring instructions by phone on a number you already trust, never from an email alone.",
          "Do not confuse this escrow with your mortgage escrow account. The contract escrow holds your deposit until closing or cancellation. The mortgage escrow, set up by your lender after closing, collects money each month for property taxes and insurance. Same word, different accounts, different jobs.",
        ],
      },
      {
        heading: "When You Get It Back, and When You Lose It",
        paragraphs: [
          "Refunds turn on contingencies: contract conditions that must be met for the sale to proceed. Common ones cover inspection, appraisal and financing. If a contingency fails and you cancel in writing inside the deadline, the deposit is usually refunded. If the seller breaches or cannot deliver clear title, you should also recover it.",
          "You risk the deposit when you cancel without a contractual right, miss a contingency deadline, or waive protections and then back out. Many contracts treat the deposit as liquidated damages, meaning the seller keeps it as the agreed remedy. State law and contract wording vary, so read the default clause before you sign, not after a problem.",
        ],
        table: {
          headers: ["Situation", "Usual result"],
          rows: [
            ["Inspection contingency used on time", "Refunded"],
            ["Loan denied despite good faith effort, financing contingency in place", "Usually refunded"],
            ["Appraisal below price, appraisal contingency in place", "Refunded or renegotiated"],
            ["Seller cannot close or breaches", "Refunded"],
            ["Buyer misses a deadline, then cancels", "At risk"],
            ["Buyer waived contingencies, then changes mind", "Often forfeited"],
          ],
        },
      },
      {
        heading: "Protecting Your Deposit in Practice",
        paragraphs: [
          "Put every contract date in a calendar the day you sign: deposit due date, inspection deadline, appraisal and loan commitment dates, closing date. Most lost deposits are lost to missed dates, not bad homes. If a deadline is about to slip, ask for a written extension before it expires.",
          "Keep your lender moving and document your good faith efforts. If financing fails, the paper trail of prompt applications and document delivery is what supports a refund claim. And if a dispute starts, the holder usually cannot release disputed funds without joint written instructions or a court order, so expect a process, not a same-day refund.",
        ],
        bullets: [
          "Pay only the holder named in the contract, by a traceable method",
          "Verify wire instructions by phone before sending",
          "Calendar every contingency deadline on signing day",
          "Cancel in writing, inside the deadline, citing the contract clause",
          "Never waive a contingency you do not fully understand",
        ],
      },
    ],
    checklist: [
      "Confirm the deposit amount, holder and due date in the signed contract",
      "Check the refund and liquidated damages clauses before signing",
      "Calendar inspection, appraisal and financing deadlines",
      "Verify payment instructions by phone to avoid wire fraud",
      "Keep the deposit receipt for your closing disclosure check",
    ],
    faqs: [
      { question: "Is earnest money refundable?", answer: "Usually yes, if you cancel for a reason the contract allows, such as a failed inspection, appraisal or financing contingency, and you act inside the deadline. It can be forfeited if you walk away without a contractual right." },
      { question: "How much earnest money is normal?", answer: "The National Association of Realtors says deposits typically range from 1 to 10 percent of the purchase price. Local custom, price and competition decide where in that range a given offer lands." },
      { question: "Is earnest money part of the down payment?", answer: "It is credited at closing toward your down payment or closing costs, so it reduces the cash you bring. It is not an extra cost on top of the price." },
      { question: "Who holds earnest money?", answer: "Usually a neutral third party named in the contract, such as a title or escrow company, a closing attorney, or a brokerage trust account. It should not go straight to the seller." },
      { question: "What happens if the seller backs out?", answer: "If the seller breaches or cannot close, the deposit should be returned to you. The contract and state law may give you further remedies, which is a question for a local attorney." },
    ],
    internalLinks: [
      { label: "Buying Property hub", href: "/buying/" },
      { label: "First-time home buyer process in the United States", href: "/guides/first-time-home-buyer-process-united-states/" },
      { label: "Closing cost calculator", href: "/calculators/closing-costs/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
      { label: "National Association of Realtors", url: "https://www.nar.realtor" },
    ],
  },
  {
    slug: "how-to-price-your-house-for-sale",
    title: "How to Price Your House for Sale Without Guessing",
    seoTitle: "How to Price Your House for Sale: Comps and Strategy",
    metaDescription: "Price from recent sold comparables, not hope. Build a defensible range, read market pace, position the list price, and set a reduction trigger.",
    categorySlug: "selling",
    subcategory: "Property Valuation",
    country: "Global",
    excerpt: "List price is a strategy, not a wish. Recent sold homes set your range. Market pace and your timeline decide where in that range you list.",
    quickAnswer: "Build a price range from four to six recently sold comparable homes, adjusted for size, rooms and condition. Then position the list price inside that range by market pace and your deadline: lower for a fast sale in a slow market, higher only when demand is proven. Agree a reduction trigger before you launch.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-how-to-price-your-house-for-sale.webp", alt: "White house with a porch and a red Home for Sale sign on a sunny day" },
    sections: [
      {
        heading: "Start With Sold Homes, Not Asking Prices",
        paragraphs: [
          "Buyers, agents and appraisers all anchor on what similar homes actually sold for. Asking prices only show what other sellers hope for, and the homes still sitting unsold are often the overpriced ones. Your evidence base is closed sales, ideally within the last three to six months, near your home, with similar size, rooms, age and condition.",
          "An agent comparative market analysis does this work, but ask to see the sales behind it. Reject any valuation that leans on a single neighbour sale from a different market, or on an online estimate alone. Automated estimates do not see your renovation, your noise problem, or your awkward layout.",
        ],
        table: {
          headers: ["Evidence", "What it tells you", "Weight"],
          rows: [
            ["Recently sold comparables", "What buyers actually paid", "Highest"],
            ["Pending sales", "What buyers are committing to now", "High"],
            ["Active listings", "Your current competition", "Medium"],
            ["Expired or withdrawn listings", "Prices the market already rejected", "Medium"],
            ["Online automated estimate", "A model guess without a visit", "Low"],
          ],
        },
      },
      {
        heading: "Adjust the Comparables, Then Take a Range",
        paragraphs: [
          "No two homes match exactly, so adjust each comparable toward yours. A larger comparable gets adjusted down; a dated kitchen gets adjusted up against your renovated one. Adjustments are judgement, not science, which is why the output should be a range, not a single magic number.",
          "Illustrative example only: three adjusted sales land at 468,000, 485,000 and 502,000 dollars. Your defensible range is roughly 468,000 to 502,000 dollars, with a midpoint near 485,000 dollars. Pricing at 530,000 dollars is not optimism; it is asking buyers and an appraiser to ignore your own evidence.",
        ],
      },
      {
        heading: "Position the Price by Market Pace and Deadline",
        paragraphs: [
          "Read pace from local data for homes like yours: median days on market, months of supply, and how many listings are cutting price. Fast markets forgive a top-of-range list. Slow markets punish it, because buyers have choices and compare you side by side with fresher listings.",
          "Your deadline is the other dial. A seller who must close in 30 days should list in the low half of the range. A seller with 90 days and a distinctive home can test the upper half, with a planned review date. Search thresholds matter too: pricing just under a round filter figure can put you in front of more saved searches.",
        ],
        table: {
          headers: ["Market pace", "30-day goal", "90-day goal"],
          rows: [
            ["Fast: low supply, quick sales", "Midpoint of range", "Top of range"],
            ["Balanced", "Low half of range", "Upper half of range"],
            ["Slow: high supply, long selling times", "Low end or just below", "Midpoint, with a cut planned"],
          ],
        },
      },
      {
        heading: "Why Overpricing Costs More Than It Gains",
        paragraphs: [
          "The first two weeks bring the most attention: saved-search alerts fire and active buyers tour new listings first. An overpriced launch wastes that window on buyers who would have paid a fair price. Later, the days-on-market count itself becomes a signal, and buyers start asking what is wrong with the home.",
          "There is also the appraisal ceiling. A financed buyer may agree to your price, but the lender lends against appraised value. If the appraisal lands at the comparable range, the buyer must cover the gap in cash or renegotiate. Many overpriced sales die there, weeks in, and return to market with a stale label.",
        ],
      },
      {
        heading: "Set the Reduction Trigger Before Launch",
        paragraphs: [
          "Agree the review rule while you are calm: for example, if showings are thin after two weeks, or showings happen without offers, cut once by a meaningful amount rather than dripping small reductions. A cut should move you into a new search bracket or clearly below competing listings, or buyers will not notice it.",
          "Track feedback honestly. Repeated comments about price from buyers who liked the home are data. Silence is data too. The market is not insulting your home; it is pricing the alternatives your buyers can choose instead.",
        ],
        bullets: [
          "List with a written range and the sales that support it",
          "Review showings and offers at day 14, not day 40",
          "Cut once, meaningfully, if the trigger is hit",
          "Refresh photos and description with any relaunch",
          "Judge offers on net proceeds and certainty, not headline price",
        ],
      },
    ],
    checklist: [
      "Collect four to six recent sold comparables and adjust them",
      "Check pending, active and expired listings for context",
      "Read local days on market and months of supply",
      "Position the list price by pace and your deadline",
      "Agree a dated reduction trigger before launch",
    ],
    faqs: [
      { question: "Should I price below market value to start a bidding war?", answer: "It can work in a fast market with broad buyer demand, but it is not guaranteed. In a slow market it may simply sell cheap. Price from the comparable range and your deadline first." },
      { question: "How long should I wait before reducing the price?", answer: "Review at about two weeks. If showings are weak or offers absent while similar homes sell, a meaningful cut then beats waiting until the listing looks stale." },
      { question: "Are online home value estimates accurate for pricing?", answer: "They are a starting reference, not a valuation. They cannot see condition, renovations or layout, and they lag turning markets. Sold comparables carry more weight." },
      { question: "What is a comparative market analysis?", answer: "An agent report comparing your home with recently sold, pending and active similar homes, with adjustments, to support a list price range." },
      { question: "Can a buyer pay above appraised value?", answer: "Yes, if they cover the difference in cash. Many cannot or will not, which is why pricing far above the comparable range risks a failed sale." },
    ],
    internalLinks: [
      { label: "Selling Property hub", href: "/selling/" },
      { label: "What to fix before selling your house", href: "/guides/what-to-fix-before-selling-your-house/" },
      { label: "Selling cost calculator", href: "/calculators/selling-costs/" },
    ],
    sources: [
      { label: "National Association of Realtors", url: "https://www.nar.realtor" },
      { label: "Federal Housing Finance Agency", url: "https://www.fhfa.gov" },
    ],
  },
  {
    slug: "security-deposit-deductions-wear-and-tear",
    title: "Security Deposit Deductions: Wear and Tear vs Damage",
    seoTitle: "Security Deposit Deductions: Wear and Tear vs Damage",
    metaDescription: "What a landlord may deduct from a security deposit in the United States, what counts as normal wear and tear, and how partial charges are worked out.",
    categorySlug: "renting",
    subcategory: "Security Deposits",
    country: "United States",
    excerpt: "Deposit disputes are usually evidence disputes. The line between wear and damage, plus dated photos at move-in, decides most of them before any court does.",
    quickAnswer: "In the United States, a landlord may usually deduct unpaid rent, damage beyond normal wear and tear, and cleaning back to move-in condition, where state law and the lease allow. Faded paint, worn carpet paths and small nail holes are normal wear and are the landlord cost. Rules and return deadlines vary by state, so check your state statute.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-security-deposit-deductions-wear-and-tear.webp", alt: "Bright empty rental room with hardwood floors, grey walls and a large window" },
    sections: [
      {
        heading: "The Three Usual Deduction Categories",
        paragraphs: [
          "Most state frameworks allow the same core deductions: rent still owed, damage the tenant, household, guests or pets caused beyond ordinary wear, and cleaning needed to restore move-in cleanliness. Some states add unpaid utilities, late fees or re-renting costs where the lease provides. If your state lists permitted uses, treat that list as complete.",
          "Two things are almost never deductible: normal wear and tear, and damage that existed at move-in. Routine turnover work between tenants, such as touch-up paint and a standard clean of an already clean home, is a cost of renting. A lease clause cannot usually create a charge state law forbids.",
        ],
        table: {
          headers: ["Item", "Usually wear (landlord cost)", "Usually damage (deductible)"],
          rows: [
            ["Paint and walls", "Faded paint, light scuffs, a few small nail holes", "Large holes, marker or crayon, smoke staining, unapproved colours"],
            ["Carpet", "Worn traffic paths, sun fading, flattened pile", "Pet urine into the pad, burns, rips, permanent stains"],
            ["Hard floors", "Light scratches, dulled walkway finish", "Deep gouges, water damage, pet scratches through finish"],
            ["Blinds", "Sun fading, cords worn with use", "Bent, broken or missing slats"],
            ["Appliances", "Ageing, a part failing in ordinary use", "Broken shelves or handles from misuse"],
            ["Fixtures", "Loose handles from years of use", "Missing keys, broken locks, removed fittings"],
          ],
        },
      },
      {
        heading: "Ask the Careful-Tenant Question",
        paragraphs: [
          "A useful test for any mark: would it be there if a careful tenant had lived here for the same number of years? Faded paint after four years, yes. A hole from a door handle slammed through drywall, no. Length of tenancy matters: the same scuffed wall reads differently after six months and after six years.",
          "State definitions win over any general test. Several states define normal wear in statute and bar deductions for it expressly. Read your state landlord-tenant act before move-out day, not during the argument after it.",
        ],
      },
      {
        heading: "Charge for Lost Life, Not a New Item",
        paragraphs: [
          "When a tenant damages something old, the fair charge is the value of the life it had left, not the price of a brand new replacement. Illustrative example only: carpet with an assumed 10-year life is damaged beyond repair in year 8, and replacement costs 2,000 dollars. Two years of life remained, so a proportional charge is about 400 dollars, not 2,000 dollars.",
          "The same logic applies to paint, blinds and appliances. Keep the assumed life, age and arithmetic in the itemised statement. A deduction you can show your working for is far easier to defend, and far easier for a tenant to accept.",
        ],
      },
      {
        heading: "Evidence Beats Memory",
        paragraphs: [
          "Dated move-in photos and a signed condition checklist are the strongest evidence either side can hold. Photograph every room, floor, wall, appliance interior and meter reading at move-in and move-out, from the same angles. Some states now require move-in and move-out photos for most tenancies.",
          "Keep invoices or reasonable cost estimates for every deduction. A round-number charge with no paperwork invites a dispute. If you cannot show how the item looked at move-in and what the fix cost, the safe answer is not to deduct for it.",
        ],
        bullets: [
          "Signed move-in checklist with dated photos",
          "Same-angle move-out photos before cleaning or repairs",
          "Invoice or written estimate for each charge",
          "Useful-life arithmetic for any partial charge",
          "Itemised statement sent inside the state deadline",
        ],
      },
      {
        heading: "Deadlines and the Itemised Statement",
        paragraphs: [
          "Every state sets a deadline to return the deposit or send an itemised statement of deductions, and the window is often measured in weeks, not months. Missing it can cost the right to withhold anything in some states, and bad-faith withholding can carry penalties beyond the deposit itself.",
          "Tenants: give a forwarding address in writing and keep your move-in records. Landlords: calendar the deadline from the move-out date your state uses. If a deduction is disputed, a calm exchange of photos and invoices settles most cases; small claims court is the backstop, and the side with records usually fares better.",
        ],
      },
    ],
    checklist: [
      "Check your state deposit statute and return deadline",
      "Compare dated move-in and move-out photos room by room",
      "Sort each item into wear, damage or pre-existing",
      "Apply useful-life maths to any partial charge",
      "Send the itemised statement and balance on time",
    ],
    faqs: [
      { question: "What counts as normal wear and tear?", answer: "Deterioration from ordinary living: faded paint, light scuffs, small nail holes, carpet worn along walking paths. Damage from neglect, accidents, misuse or pets is different." },
      { question: "Can a landlord deduct for carpet cleaning?", answer: "Only where state law and the lease allow, and generally to restore move-in cleanliness or address tenant-caused staining. Routine cleaning between tenants is usually the landlord cost." },
      { question: "How long does a landlord have to return a deposit?", answer: "It depends on the state, commonly a few weeks after move-out. Missing the deadline can forfeit withholding rights in some states, so check your state statute." },
      { question: "Can a landlord charge full price for an old carpet?", answer: "Generally no. The charge should reflect the remaining useful life lost, not the cost of a new carpet. Show the age, assumed life and arithmetic." },
      { question: "What if damage existed at move-in?", answer: "It is not this tenant charge. Move-in checklists and photos exist precisely to prove what was already there." },
    ],
    internalLinks: [
      { label: "Renting hub", href: "/renting/" },
      { label: "How much rent can you afford", href: "/guides/how-much-rent-can-you-afford/" },
      { label: "Tenant screening checklist for landlords", href: "/guides/tenant-screening-checklist-for-landlords/" },
    ],
    sources: [
      { label: "USA.gov", url: "https://www.usa.gov" },
      { label: "Internal Revenue Service", url: "https://www.irs.gov" },
    ],
  },
  {
    slug: "cash-on-cash-return-rental-property",
    title: "Cash-on-Cash Return for Rental Property, Worked Through",
    seoTitle: "Cash-on-Cash Return: Formula and Rental Example",
    metaDescription: "Cash-on-cash return is annual pre-tax cash flow divided by total cash invested. Build both numbers honestly, with a worked rental example.",
    categorySlug: "investing",
    subcategory: "Real Estate ROI",
    country: "Global",
    excerpt: "Cash-on-cash return answers one narrow question well: what cash does this property pay me each year, per dollar of cash I put in? Build both sides honestly or the percentage lies.",
    quickAnswer: "Cash-on-cash return equals annual pre-tax cash flow divided by total cash invested, multiplied by 100. Cash flow is rent collected minus vacancy, operating costs and the full mortgage payment. Cash invested is the down payment plus closing costs plus up-front repairs. There is no official good figure; compare it with your alternatives and your risk.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-cash-on-cash-return-rental-property.webp", alt: "Investor holding a model house while using a calculator at a desk" },
    sections: [
      {
        heading: "The Formula, and What It Leaves Out",
        paragraphs: [
          "Cash-on-cash return is a one-year, pre-tax, cash-only measure. It counts money that moves: rent in, costs and loan payments out, against cash you paid to acquire the property. It deliberately excludes appreciation, loan principal paydown, depreciation and tax effects. Those matter to total return, but they are not cash in hand this year.",
          "That narrowness is the point. Two deals with the same price can return very different cash because financing differs. Cash-on-cash exposes the financing effect that price-based measures like cap rate hide.",
        ],
        table: {
          headers: ["Measure", "Question it answers", "Counts the loan?"],
          rows: [
            ["Cash-on-cash return", "Cash paid to me per dollar of my cash in", "Yes"],
            ["Cap rate", "Property income per dollar of price", "No"],
            ["Gross rental yield", "Rent per dollar of price, before costs", "No"],
            ["Total return", "Cash plus paydown, appreciation and tax effects", "Yes, over time"],
          ],
        },
      },
      {
        heading: "Build the Cash Flow Honestly",
        paragraphs: [
          "Start with a year of scheduled rent plus other income such as parking or laundry. Subtract a vacancy and credit-loss allowance, because no property collects every dollar every year. Subtract operating costs: taxes, insurance, repairs, management, owner-paid utilities and reserves for big items like roofs and heating systems. What remains is net operating income.",
          "Then subtract twelve months of debt service, principal and interest together, because both leave your account. The result is annual pre-tax cash flow. Skipping vacancy, management or reserves is how thin deals get dressed up as strong ones.",
        ],
      },
      {
        heading: "A Worked Example With Labelled Assumptions",
        paragraphs: [
          "Illustrative example only, in United States dollars. A rental collects 24,000 dollars a year in scheduled rent. Vacancy at 5 percent takes 1,200 dollars. Operating costs and reserves take 7,800 dollars. Net operating income is 15,000 dollars. Mortgage payments take 10,200 dollars a year, leaving cash flow of 4,800 dollars.",
          "Cash invested is a 60,000 dollar down payment, 4,000 dollars of closing costs and 6,000 dollars of up-front repairs: 70,000 dollars in total. Cash-on-cash return is 4,800 divided by 70,000, which is about 6.9 percent. The simple payback is 70,000 divided by 4,800, about 14.6 years of identical cash flow.",
        ],
        table: {
          headers: ["Line", "Illustrative amount"],
          rows: [
            ["Scheduled rent for a year", "24,000 dollars"],
            ["Less vacancy at 5 percent", "1,200 dollars"],
            ["Less operating costs and reserves", "7,800 dollars"],
            ["Net operating income", "15,000 dollars"],
            ["Less mortgage payments for a year", "10,200 dollars"],
            ["Annual pre-tax cash flow", "4,800 dollars"],
            ["Total cash invested", "70,000 dollars"],
            ["Cash-on-cash return", "About 6.9 percent"],
          ],
        },
      },
      {
        heading: "What Moves the Number",
        paragraphs: [
          "Leverage cuts both ways. A bigger loan shrinks cash invested, which can raise the percentage, but it also raises debt service, which shrinks cash flow. When loan rates sit above the property income yield, more borrowing can lower cash-on-cash return, not raise it. Run the same property at two loan sizes before assuming debt helps.",
          "Sensitivity matters more than precision. Test the deal with one month of vacancy, a repair year, and rent flat while costs rise. A return that survives those cases is sturdier than a higher return built on perfect occupancy.",
        ],
        bullets: [
          "Include vacancy, management and reserves even if you self-manage",
          "Count closing costs and up-front repairs in cash invested",
          "Test a vacancy month and a major repair year",
          "Compare against your actual alternative use of the cash",
          "Revisit after a year with real figures, not projections",
        ],
      },
      {
        heading: "What Is a Good Cash-on-Cash Return?",
        paragraphs: [
          "No official source sets a benchmark, and anyone quoting a universal good figure is selling something. The right comparison is personal: your borrowing cost, your other investment options, the effort and risk of this property, and how much cash reserve you keep outside the deal.",
          "Use cash-on-cash as a screening tool, not a verdict. A modest cash return with strong paydown and a sound location may beat a high cash return in a declining area with deferred maintenance. The metric tells you about cash this year. It does not tell you whether to buy.",
        ],
      },
    ],
    checklist: [
      "Write scheduled rent and other income for a full year",
      "Subtract vacancy, all operating costs and reserves",
      "Subtract twelve months of principal and interest",
      "Add down payment, closing costs and up-front repairs",
      "Divide, then stress-test vacancy and repair years",
    ],
    faqs: [
      { question: "What is a good cash-on-cash return?", answer: "There is no official benchmark. Judge it against your borrowing cost, alternative investments, effort and risk, and whether the cash flow survives a vacancy or repair year." },
      { question: "Is cash-on-cash return before or after tax?", answer: "Before income tax. Depreciation, interest deductions and your tax position change the after-tax result, which is a separate calculation." },
      { question: "How is cash-on-cash different from cap rate?", answer: "Cap rate divides property income by price and ignores financing. Cash-on-cash divides cash flow after loan payments by your cash invested, so financing changes it." },
      { question: "Does cash-on-cash include principal paydown?", answer: "No. Principal paid is equity building, not cash received. It belongs in total return, not in this cash-only measure." },
      { question: "What counts as total cash invested?", answer: "The down payment, closing costs you paid in cash, and up-front repairs or furnishing before renting. Costs rolled into the loan sit in the loan payment instead." },
    ],
    internalLinks: [
      { label: "Investing hub", href: "/investing/" },
      { label: "Rental yield explained", href: "/guides/rental-yield-explained/" },
      { label: "Cash flow calculator", href: "/calculators/cash-flow/" },
    ],
    sources: [
      { label: "Internal Revenue Service", url: "https://www.irs.gov" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "fixed-vs-adjustable-rate-mortgage",
    title: "Fixed vs Adjustable Rate Mortgage: Which Fits Your Plans?",
    seoTitle: "Fixed vs Adjustable Rate Mortgage: Caps and Worst Case",
    metaDescription: "A fixed rate buys payment certainty. An adjustable rate may start lower, then move within caps. Compare the worst case, not just the first payment.",
    categorySlug: "mortgages",
    subcategory: "Mortgage Types",
    country: "United States",
    excerpt: "The choice is not which loan is cheaper today. It is how long you will keep the loan, and whether you could carry the highest payment the contract allows.",
    quickAnswer: "In the United States, a fixed-rate mortgage keeps the same interest rate and principal-and-interest payment for the whole term. An adjustable-rate mortgage, or ARM, holds its starting rate for an initial period, then adjusts with an index plus a margin, within caps. The Consumer Financial Protection Bureau test is simple: only choose an ARM if you could afford the higher payments on today's income.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-fixed-vs-adjustable-rate-mortgage.webp", alt: "Agent explaining mortgage options and loan figures to clients in an office" },
    sections: [
      {
        heading: "The Trade in One Table",
        paragraphs: [
          "Many ARMs start at a lower rate than a comparable fixed loan. In exchange, you carry the risk of later adjustments. A fixed rate removes that risk for the price of a possibly higher starting rate. Taxes and insurance can still change your total monthly payment under either loan; it is the principal-and-interest part that is fixed or adjustable.",
        ],
        table: {
          headers: ["Feature", "Fixed-rate mortgage", "Adjustable-rate mortgage"],
          rows: [
            ["Interest rate", "Set at closing for the whole term", "Fixed for an initial period, then adjusts"],
            ["Principal and interest payment", "Stays the same", "Can rise or fall after the initial period"],
            ["What drives changes", "Nothing", "An index plus a set margin, within caps"],
            ["Total interest cost", "Known in advance", "Not known in advance"],
            ["Often considered when", "You want certainty or will stay long", "You may sell early and can afford the maximum"],
          ],
        },
      },
      {
        heading: "How an ARM Adjusts: Index, Margin, Caps",
        paragraphs: [
          "After the initial period, your rate is generally a market index, which moves, plus a margin, which the lender sets and usually keeps constant. A 5/6 ARM holds the starting rate for five years, then can adjust every six months. The first number is years fixed; the second is the adjustment rhythm.",
          "Caps limit how far the rate can move. The Consumer Financial Protection Bureau describes three kinds: an initial adjustment cap, commonly two or five percentage points; a subsequent cap for each later change, commonly one or two points; and a lifetime cap, most commonly five points above the starting rate. Your Loan Estimate shows the highest rate and payment your contract allows.",
        ],
      },
      {
        heading: "Run the Worst Case, With Numbers",
        paragraphs: [
          "Illustrative example only, not a rate quote. On a 300,000 dollar, 30-year loan, a fixed rate of 6.5 percent costs about 1,896 dollars a month in principal and interest. An ARM starting at 5.5 percent costs about 1,703 dollars, saving about 193 dollars a month during the initial period.",
          "Now the other side. If that ARM later rose to 8.5 percent on the remaining balance, the payment would climb well above the fixed payment, by several hundred dollars a month. The question is not whether that will happen. It is whether your budget survives it if it does, without depending on a sale or refinance that may not be available.",
        ],
      },
      {
        heading: "How Long Will You Really Keep the Loan?",
        paragraphs: [
          "An ARM can make sense when you are confident you will sell or pay off before adjustments bite, and you could still afford the maximum if plans change. Job moves, family changes and market falls all break confident timelines. The Consumer Financial Protection Bureau warns directly against assuming you can sell or refinance before the rate changes.",
          "A fixed rate fits long stays, tight budgets and anyone who sleeps better with a known payment. You can still refinance later if rates fall and you qualify, but that is an option, not a promise, under either loan.",
        ],
        bullets: [
          "Compare Loan Estimates, including the adjustable-rate table",
          "Note the index, margin and all three caps",
          "Budget at the maximum payment, not the starting payment",
          "Check whether points only buy down the initial period",
          "Be honest about how long you will keep the loan",
        ],
      },
      {
        heading: "A Decision You Can Defend",
        paragraphs: [
          "Write down three numbers: the fixed payment, the ARM starting payment, and the ARM maximum payment. If the maximum breaks your budget on today's income, the ARM is not cheaper; it is riskier. If the maximum is affordable and your horizon is short, the starting saving may be worth taking.",
          "This guide covers United States loans. The United Kingdom fixed-versus-variable system, with short fixed deals and tracker rates, works differently and should not be mixed with United States ARM rules.",
        ],
      },
    ],
    checklist: [
      "Get Loan Estimates for both loan types",
      "Record index, margin, caps and maximum payment",
      "Test your budget at the maximum ARM payment",
      "Estimate how long you will keep the loan, honestly",
      "Choose certainty if the worst case strains your budget",
    ],
    faqs: [
      { question: "What does 5/6 ARM mean?", answer: "The starting rate is fixed for five years, then the rate can adjust every six months, following an index plus a margin and subject to caps." },
      { question: "How high can an ARM rate go?", answer: "Up to the lifetime cap in your contract, most commonly five percentage points above the starting rate. Your Loan Estimate shows the highest possible rate and payment." },
      { question: "Can an adjustable rate go down?", answer: "Yes. If the index falls, the adjusted rate can fall too, subject to caps and any floor in the contract." },
      { question: "Is a fixed or adjustable rate better?", answer: "Neither in general. A fixed rate buys certainty. An ARM may save money over a short horizon if you can afford the maximum payment if plans change." },
      { question: "Should I plan to refinance before my ARM adjusts?", answer: "Do not depend on it. Refinancing needs qualifying income, equity and acceptable rates at that future date, none of which is guaranteed." },
    ],
    internalLinks: [
      { label: "Mortgages hub", href: "/mortgages/" },
      { label: "Mortgage discount points explained", href: "/guides/mortgage-discount-points-explained/" },
      { label: "Mortgage payment calculator", href: "/calculators/mortgage-payment/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
      { label: "Freddie Mac", url: "https://www.freddiemac.com" },
    ],
  },
  {
    slug: "how-much-do-property-managers-charge",
    title: "How Much Do Property Managers Charge? The Full Fee Stack",
    seoTitle: "How Much Do Property Managers Charge? Fees Explained",
    metaDescription: "Most United States residential managers charge 8 to 12 percent of collected rent, plus placement and other fees. See the full stack and compare quotes.",
    categorySlug: "property-management",
    subcategory: "Management Fees",
    country: "United States",
    excerpt: "The advertised percentage is only the first line. Placement fees, renewal fees and repair markups decide what management really costs over a tenancy.",
    quickAnswer: "Most United States residential property managers charge 8 to 12 percent of collected rent each month, a range the National Association of Residential Property Managers described as typical in an April 2026 comment to the Federal Trade Commission. Placement fees, renewal fees and maintenance markups come on top, so compare the full fee stack, not the headline rate.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-how-much-do-property-managers-charge.webp", alt: "Property professional handing house keys to a tenant indoors" },
    sections: [
      {
        heading: "The Monthly Fee: Percentage or Flat",
        paragraphs: [
          "Percentage of collected rent is the dominant model for houses and small multifamily buildings. Collected is the key word: the manager earns when rent arrives, and earns nothing during vacancy, which aligns their incentive with yours. A fee on scheduled rent, charged even when the home sits empty, aligns nothing.",
          "Flat fees per unit suit higher-rent homes, where a percentage would overpay for the same work. The risk is paying in full through vacancy. Whichever model you choose, ask what is included: rent collection, statements, inspections, court appearances and after-hours emergencies are not always in the base fee.",
        ],
        table: {
          headers: ["Fee", "Common United States range", "When you pay"],
          rows: [
            ["Monthly management", "8 to 12 percent of collected rent", "Every month rent is collected"],
            ["Tenant placement or leasing", "50 to 100 percent of one month rent", "When a tenant is placed"],
            ["Lease renewal", "A flat fee, often a few hundred dollars", "When a tenant renews"],
            ["Maintenance markup", "A percentage added to vendor invoices", "On each repair"],
            ["Setup or onboarding", "One-time flat fee at some firms", "At contract start"],
          ],
        },
      },
      {
        heading: "The Fees Behind the Headline",
        paragraphs: [
          "Placement fees reward filling the home, but they also reward turnover: a manager paid half a month rent per placement earns more from churn than from a quiet five-year tenancy. Renewal fees soften that, yet still charge you for keeping a good tenant. Ask for both figures together and think about which behaviour each one buys.",
          "Maintenance markups pay for coordinating vendors, which is real work, but an undisclosed markup on every invoice quietly taxes repairs. Ask whether the manager uses in-house staff, whether you see original invoices, and what approval limit applies before work proceeds without your sign-off.",
        ],
      },
      {
        heading: "A Worked Example Over One Tenancy",
        paragraphs: [
          "Illustrative example only. Rent is 1,800 dollars a month and the management fee is 10 percent of collected rent: 180 dollars a month, or 2,160 dollars over a full year. A placement fee of 50 percent of one month rent adds 900 dollars at the start. One renewal at 300 dollars and repairs of 1,200 dollars with a 15 percent markup, 180 dollars, complete the picture.",
          "Over a two-year tenancy, total management charges come to about 5,700 dollars on 43,200 dollars of scheduled rent, an effective rate near 13 percent. That effective rate, total charges divided by rent collected, is the only fair way to compare two quotes with different structures.",
        ],
      },
      {
        heading: "How Fees Vary by Property",
        paragraphs: [
          "Single-family homes and small buildings sit at the higher end of percentage ranges because the work per door is similar whatever the rent. Larger multifamily buildings negotiate lower percentages or flat per-unit fees. Short-term vacation rentals charge far more, reflecting cleaning, pricing and guest turnover work, and should never be compared with long-term management rates.",
          "Market matters too. In high-rent cities the same percentage yields more dollars per door, so percentages often run lower. In lower-rent areas, managers need a higher percentage or a minimum monthly fee to cover the same tasks.",
        ],
        bullets: [
          "Insist on collected rent as the fee basis",
          "Ask placement, renewal and markup figures in writing",
          "Set a repair approval limit and demand original invoices",
          "Check contract term, exit fees and notice period",
          "Confirm who holds deposits and how statements arrive",
        ],
      },
      {
        heading: "Is It Worth It?",
        paragraphs: [
          "Management buys time, tenant screening systems, legal-process knowledge and distance from 2 a.m. plumbing calls. It does not buy guaranteed rent or damage-free tenancies. Price it against your own hours honestly: a nearby landlord with one home and good systems may self-manage well; a distant owner with several doors usually cannot.",
          "Compare at least two full quotes on the effective-rate basis, read the management agreement for exit terms, and check licensing where your state requires it. The cheapest headline percentage with heavy placement fees and markups is rarely the cheapest manager.",
        ],
      },
    ],
    checklist: [
      "Get the full fee schedule in writing from two managers",
      "Confirm the fee is on collected, not scheduled, rent",
      "Work out the effective rate over a two-year tenancy",
      "Set repair approval limits and invoice transparency",
      "Read exit terms before signing the agreement",
    ],
    faqs: [
      { question: "What percentage do property managers charge?", answer: "Most United States residential managers charge 8 to 12 percent of collected rent. Larger buildings and high-rent markets often run lower; vacation rentals charge much more." },
      { question: "What is a tenant placement fee?", answer: "A one-time fee for marketing, screening and placing a tenant, commonly 50 to 100 percent of one month rent. It is separate from the monthly management fee." },
      { question: "Do property managers charge during vacancy?", answer: "On a collected-rent percentage, no rent means no management fee. Flat-fee contracts may still charge, so check the agreement." },
      { question: "What is a maintenance markup?", answer: "A percentage the manager adds to vendor repair invoices for coordination. Ask the rate, whether you see original invoices, and your approval limit." },
      { question: "How do I compare two management quotes?", answer: "Total every charge over a realistic two-year tenancy, including placement, renewal and markups, then divide by rent collected. Compare effective rates, not headline percentages." },
    ],
    internalLinks: [
      { label: "Property Management hub", href: "/property-management/" },
      { label: "Tenant screening checklist for landlords", href: "/guides/tenant-screening-checklist-for-landlords/" },
      { label: "Rental yield calculator", href: "/calculators/rental-yield/" },
    ],
    sources: [
      { label: "National Association of Residential Property Managers", url: "https://www.narpm.org" },
      { label: "Federal Trade Commission", url: "https://www.ftc.gov" },
    ],
  },
  {
    slug: "net-operating-income-explained",
    title: "Net Operating Income Explained: The Number Behind Value",
    seoTitle: "Net Operating Income (NOI): Formula and Example",
    metaDescription: "NOI is effective gross income minus operating expenses, before any loan. See what belongs in it, what sellers inflate, and how it sets value.",
    categorySlug: "commercial-real-estate",
    subcategory: "Commercial Valuation",
    country: "Global",
    excerpt: "Commercial value flows from income, and net operating income is that income, cleaned up. Get NOI wrong and every valuation built on it is wrong too.",
    quickAnswer: "Net operating income, or NOI, is effective gross income minus operating expenses. Effective gross income is potential rent plus other income, minus vacancy and credit loss. NOI sits before mortgage payments, income tax and depreciation. Divide NOI by price for the cap rate; divide NOI by a market cap rate for an income-based value.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-net-operating-income-explained.webp", alt: "Modern glass-fronted commercial office building exterior against a blue sky" },
    sections: [
      {
        heading: "Build NOI in Four Steps",
        paragraphs: [
          "Start with gross potential rent: every unit or suite leased at contract or market rent for a full year. Add other income such as parking, storage, signage and tenant expense recoveries. Subtract vacancy and credit loss to reach effective gross income, the amount you realistically expect to collect.",
          "Then subtract operating expenses: property taxes, insurance, utilities the owner pays, repairs, management, payroll and contracted services. The result is NOI. United States bank regulator guidance for commercial real estate lending uses this same structure, with interest, principal and income taxes left out.",
        ],
        table: {
          headers: ["Line", "Meaning"],
          rows: [
            ["Gross potential rent", "Rent if fully leased for a year"],
            ["Plus other income", "Parking, storage, recoveries, fees"],
            ["Less vacancy and credit loss", "Empty space and unpaid rent allowance"],
            ["Effective gross income", "Income you expect to collect"],
            ["Less operating expenses", "Taxes, insurance, repairs, management, utilities"],
            ["Net operating income", "Income before loan, tax and depreciation"],
          ],
        },
      },
      {
        heading: "What Stays Out of NOI",
        paragraphs: [
          "Mortgage principal and interest stay out, because NOI measures the property, not your financing. Two buyers with different loans own the same NOI. Income tax and depreciation stay out for the same reason: they belong to the owner, not the building.",
          "Capital projects such as a new roof, tenant improvement allowances and leasing commissions also sit below NOI in most presentations, though careful buyers deduct reserves for them when judging cash flow. Always ask which convention a seller used before comparing two NOI figures.",
        ],
      },
      {
        heading: "A Worked Example",
        paragraphs: [
          "Illustrative example only, in United States dollars. A small retail building could collect 240,000 dollars of potential rent plus 12,000 dollars of recoveries and other income. Vacancy and credit loss at 6 percent of potential rent takes 14,400 dollars, giving effective gross income of 237,600 dollars.",
          "Operating expenses total 71,280 dollars, an expense ratio of 30 percent of effective gross income. NOI is 166,320 dollars. At an illustrative market cap rate of 7 percent, income-based value is 166,320 divided by 0.07, about 2.38 million dollars. Every extra dollar of durable NOI adds about 14 dollars of value at that cap rate, which is why NOI accuracy matters.",
        ],
      },
      {
        heading: "Where Seller NOI Goes Wrong",
        paragraphs: [
          "The classic inflations are quiet ones: no vacancy allowance, market rents instead of contract rents, owner-paid utilities forgotten, management charged at zero because the seller self-manages, and property taxes shown before a reassessment the buyer will trigger. Each one lifts NOI, and the cap rate then multiplies the error into price.",
          "Normalise before you compare. Apply a realistic vacancy rate, market management fee and current tax and insurance quotes to every property, including the one you already like. Ask for the rent roll, leases and two years of operating statements, and tie the numbers to bank deposits where you can.",
        ],
        bullets: [
          "Rebuild NOI from the rent roll, not the brochure",
          "Apply vacancy even if the building is full today",
          "Charge a market management fee in your model",
          "Quote taxes and insurance at your ownership, not the seller history",
          "Separate one-off income from durable income",
        ],
      },
      {
        heading: "From NOI to Value and Loans",
        paragraphs: [
          "Cap rate is NOI divided by price. Value is NOI divided by the market cap rate for similar properties, drawn from comparable sales. Direct capitalisation suits stabilised income; a building mid-lease-up or facing major lease expiries needs a year-by-year cash flow view instead.",
          "Lenders look at NOI against annual debt service, the debt service coverage ratio, to size loans. A strong NOI with weak coverage still fails. NOI is the engine of commercial analysis, but lease quality, location and capital needs decide whether that engine keeps running.",
        ],
      },
    ],
    checklist: [
      "Rebuild potential rent from the rent roll and leases",
      "Add other income, subtract realistic vacancy",
      "Normalise taxes, insurance and management costs",
      "Confirm what the seller left below NOI",
      "Value with a market cap rate from comparable sales",
    ],
    faqs: [
      { question: "What expenses are included in NOI?", answer: "Operating expenses: property taxes, insurance, owner-paid utilities, repairs, management, payroll and services. Loan payments, income tax, depreciation and capital projects stay out." },
      { question: "Is NOI before or after the mortgage?", answer: "Before. NOI measures the property income. Subtract debt service afterwards to get cash flow, or compare NOI with debt service for coverage." },
      { question: "How does NOI relate to cap rate?", answer: "Cap rate is NOI divided by price or value. Turned around, value equals NOI divided by the market cap rate." },
      { question: "What is a good expense ratio?", answer: "It varies by property type and lease structure. Triple-net leases push costs to tenants and lower the ratio; full-service buildings run higher. Compare like with like." },
      { question: "Should reserves be deducted from NOI?", answer: "Conventions differ. Many presentations show NOI before reserves, then deduct reserves for cash flow. State your convention and apply it consistently." },
    ],
    internalLinks: [
      { label: "Commercial Real Estate hub", href: "/commercial-real-estate/" },
      { label: "Triple-net lease explained", href: "/guides/triple-net-lease-explained/" },
      { label: "Cap rate calculator", href: "/calculators/cap-rate/" },
    ],
    sources: [
      { label: "Office of the Comptroller of the Currency", url: "https://www.occ.gov" },
      { label: "Freddie Mac", url: "https://www.freddiemac.com" },
    ],
  },
  {
    slug: "duplex-vs-single-family-home",
    title: "Duplex vs Single-Family Home: Money, Privacy, Resale",
    seoTitle: "Duplex vs Single-Family Home: Costs and Financing",
    metaDescription: "A duplex adds a tenant and rental income to your home purchase. Compare financing, monthly cost, privacy, maintenance and resale in the United States.",
    categorySlug: "residential-real-estate",
    subcategory: "Multifamily Homes",
    country: "United States",
    excerpt: "A single-family home is simpler. A duplex hands part of your payment back each month, in exchange for becoming a landlord next door. Which trade suits you?",
    quickAnswer: "A duplex is one building with two separate homes on one lot and one deed. In the United States, one-to-four-unit properties use residential financing, so an owner-occupant can often buy a duplex with the same loan programmes as a house. The tenant rent offsets your payment, but you gain landlord duties, shared-structure maintenance and a narrower resale pool.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-duplex-vs-single-family-home.webp", alt: "Renovated Craftsman duplex with two separate porches and entrances" },
    sections: [
      {
        heading: "The Structural Difference",
        paragraphs: [
          "A duplex holds two dwelling units in one building, side by side or stacked, each with its own entrance, kitchen and bathroom, on a single parcel with a single deed. A single-family home holds one household. That unit count drives financing, insurance, tax treatment and who your future buyers are.",
          "Do not confuse a duplex with a townhouse or condo. Townhouses are separately owned homes in a row, each on its own lot. A condo unit sits inside a jointly owned building. A duplex owner owns the whole building and the land under it.",
        ],
        table: {
          headers: ["Factor", "Single-family home", "Duplex, live in one unit"],
          rows: [
            ["Units and deed", "One home, one lot", "Two homes, one lot, one deed"],
            ["Financing class (United States)", "Residential", "Residential, one-to-four-unit"],
            ["Monthly cost", "You carry the full payment", "Tenant rent offsets part of it"],
            ["Privacy", "No shared walls", "Shared wall or floor with your tenant"],
            ["Maintenance", "One kitchen, one bath set", "Two of everything, one roof"],
            ["Resale buyers", "Owner-occupants mainly", "Owner-occupants plus investors"],
          ],
        },
      },
      {
        heading: "Financing: The Duplex Surprise",
        paragraphs: [
          "Many first-time buyers assume a duplex needs a commercial loan. In the United States it does not: properties with one to four units sit in the residential lending bucket, with standard long-term fixed-rate products. Five or more units crosses into commercial terms.",
          "Owner-occupant programmes can allow low down payments on a duplex you live in, and lenders may count part of the other unit rent toward qualifying income, with a haircut for vacancy and repairs. Rules differ by programme, and three and four-unit properties face extra tests. Confirm current terms with your lender before shopping, because programme rules change.",
        ],
      },
      {
        heading: "The Monthly Maths, Illustrative Only",
        paragraphs: [
          "Illustrative example only, in United States dollars. Suppose a duplex payment with taxes and insurance is 2,600 dollars a month, and the second unit rents for 1,400 dollars. Before repairs and vacancy, your net housing cost is 1,200 dollars a month. A comparable single-family payment of 2,200 dollars leaves you carrying all of it.",
          "Now subtract honestly: vacancy between tenants, repairs in two units, higher insurance, and your time. The duplex still often wins on monthly cost, which is why house hacking starts here. It wins by less than the brochure maths, and only if the rent is real for that street.",
        ],
      },
      {
        heading: "Privacy, Tenants and the Landlord Job",
        paragraphs: [
          "Your tenant is your neighbour. Sound travels through shared walls and floors, parking and garden use need clear rules, and a late-night repair call comes to your door, not a manager office. Screening standards, a written lease and local landlord law apply in full, even when you live steps away.",
          "Vacancy risk halves in one sense: an empty unit loses half the rent, not all of it. But turnover, eviction rules and fair-housing law are now part of your home life. Buyers who want a quiet, private home and no tenants should believe that preference and buy the house.",
        ],
        bullets: [
          "Verify both units are legal under local zoning",
          "Check separate meters and who pays which utility",
          "Price insurance as a two-unit owner-occupied property",
          "Screen tenants to the same standard as any landlord",
          "Keep reserves for two kitchens, two bathrooms, one roof",
        ],
      },
      {
        heading: "Resale and the Exit",
        paragraphs: [
          "Single-family homes sell to the widest buyer pool in most markets. Duplexes sell to owner-occupants who want rental help plus investors who price on income, a smaller but motivated pool. In streets where duplexes are common, that pool is deep; where yours is the only one, expect a longer sale.",
          "The duplex also gives you an exit the house does not: move out, rent both units, and keep it as an investment. That option has real value if the numbers work at market rents. Decide with both lives in mind, the home you live in now and the asset you may hold later.",
        ],
      },
    ],
    checklist: [
      "Confirm both units are legal and separately metered",
      "Verify owner-occupant loan terms for two units",
      "Underwrite rent from comparable local leases",
      "Budget vacancy, repairs and two-unit insurance",
      "Check duplex resale depth in that neighbourhood",
    ],
    faqs: [
      { question: "Can you buy a duplex with a residential mortgage?", answer: "Yes, in the United States one-to-four-unit properties use residential financing. Five or more units generally means commercial loan terms." },
      { question: "Can rent from the other unit help me qualify?", answer: "Often, lenders may count a portion of projected or actual rent from the non-owner unit, with a discount for vacancy and repairs. Programme rules vary, so ask your lender." },
      { question: "Is a duplex harder to maintain than a house?", answer: "You maintain two kitchens, two bathrooms and shared structure, but one roof and one lot. Budget more for interiors and appliances than a single home." },
      { question: "Is a duplex harder to sell?", answer: "The buyer pool is smaller: owner-occupants open to tenants plus investors. Where duplexes are common locally, demand can still be strong." },
      { question: "What happens when I move out of a duplex?", answer: "You can rent both units and keep it as an investment, subject to loan occupancy terms, insurance changes and local rental rules." },
    ],
    internalLinks: [
      { label: "Residential Real Estate hub", href: "/residential-real-estate/" },
      { label: "Townhouse vs condo ownership", href: "/guides/townhouse-vs-condo-ownership/" },
      { label: "House hacking for beginners", href: "/guides/house-hacking-for-beginners/" },
    ],
    sources: [
      { label: "Fannie Mae", url: "https://www.fanniemae.com" },
      { label: "U.S. Department of Housing and Urban Development", url: "https://www.hud.gov" },
    ],
  },
  {
    slug: "median-home-price-explained",
    title: "Median Home Price Explained: What the Headline Hides",
    seoTitle: "Median Home Price: What It Means and Why It Misleads",
    metaDescription: "The median is the middle sale, not the average home. See how sales mix moves it, with a five-sale example, and how to read any headline figure.",
    categorySlug: "market-insights",
    subcategory: "House Price Trends",
    country: "Global",
    excerpt: "A median can fall while every home in town gains value. Once you see the mix effect with five sales, you will never read a price headline the same way.",
    quickAnswer: "The median home price is the middle sale price in a period and area: half of sales were above it, half below. It describes the homes that sold, not the value of all homes. When the mix of sold homes shifts toward cheaper or dearer properties, the median moves even if no individual home changed value.",
    readingMinutes: 6,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-median-home-price-explained.webp", alt: "Row of suburban houses on a residential street under a partly cloudy sky" },
    sections: [
      {
        heading: "Middle Sale, Not Average Home",
        paragraphs: [
          "Line up every sale in a place and period from cheapest to dearest. The median is the price in the middle. It is preferred over the average because a handful of very expensive sales cannot drag it upward; the average would describe almost nobody in a market with a long expensive tail.",
          "Publishers define the set differently. In the United States, the Census Bureau publishes a median for newly built houses sold, while the National Association of Realtors publishes one for existing homes. Those are different baskets, so their medians are not two estimates of one number.",
        ],
        table: {
          headers: ["Measure", "What it is", "Weakness"],
          rows: [
            ["Median sale price", "Middle transaction in the set", "Moves with sales mix"],
            ["Average sale price", "Total value divided by sales count", "Dragged by expensive outliers"],
            ["Repeat-sales index", "Price change of the same homes over time", "Misses homes that never resell"],
            ["Price per square foot or metre", "Price scaled by size", "Ignores location and condition"],
          ],
        },
      },
      {
        heading: "The Mix Effect in Five Sales",
        paragraphs: [
          "Illustrative example only, in dollars. In month one, five homes sell for 300,000, 350,000, 400,000, 450,000 and 500,000 dollars. The median is 400,000 dollars. In month two, every home in town is worth 5 percent more, but the five sales happen to be smaller homes: 315,000, 330,000, 345,000, 470,000 and 525,000 dollars. The median is now 345,000 dollars.",
          "The headline says prices fell about 14 percent. No home lost value. The mix changed: more lower-priced homes sold, so the middle sale was a cheaper home. The reverse also happens when a new luxury development or a wave of large-home sales lifts the median without lifting your street.",
        ],
      },
      {
        heading: "Small Samples and Boundaries",
        paragraphs: [
          "A median needs sales behind it. In a suburb with eight sales in a year, the median is simply the fourth or fifth sale, and one unusual transaction swings it. Always ask how many sales sit behind a local median before treating a jump as a trend.",
          "Boundaries matter as much as periods. A city median, a suburb median and a postcode median describe different baskets. Seasonality adds another wobble: the homes that sell in spring differ from those that sell in winter, so month-to-month median moves often reflect the calendar.",
        ],
        bullets: [
          "Ask: which homes, which area, which period?",
          "Ask how many sales sit behind the figure",
          "Compare the same property type, year on year",
          "Pair the median with a repeat-sales index where available",
          "Never price your own home from a median",
        ],
      },
      {
        heading: "Why Indexes Exist",
        paragraphs: [
          "Repeat-sales indexes, such as the Federal Housing Finance Agency House Price Index in the United States, track price changes when the same properties sell again. That strips out most mix effects, because the basket is the same homes. The trade-off is coverage: new homes and homes that never resell are missing.",
          "Use each tool for its job. The median tells you the price level of a typical transaction, useful for affordability talk. The index tells you the direction and pace of values. A market report that gives you both, with sales counts, is giving you the full picture.",
        ],
      },
      {
        heading: "Reading a Headline Like an Analyst",
        paragraphs: [
          "When a headline says the median rose or fell, run four checks: same area, same property types, enough sales, and what the index says. If the median and the index disagree, mix is the first suspect, not a conspiracy and not a crash.",
          "For your own decisions, go narrower: recent sold comparables near your home, days on market for your price band, and months of supply. The national median sets the weather report. Your street sets your price.",
        ],
      },
    ],
    checklist: [
      "Identify the publisher, area, period and property types",
      "Check the sales count behind the median",
      "Compare like with like, year on year",
      "Cross-check with a repeat-sales index",
      "Use local comparables for any personal decision",
    ],
    faqs: [
      { question: "Is the median home price the average?", answer: "No. The median is the middle sale when prices are lined up in order. The average adds all prices and divides by the count, so expensive outliers pull it up." },
      { question: "Why did the median fall if home values rose?", answer: "Sales mix. If more lower-priced homes sold this period, the middle sale is a cheaper home, so the median falls even while individual values rise." },
      { question: "Which is better, median price or a price index?", answer: "They answer different questions. The median shows the typical transaction price level; a repeat-sales index shows how values of the same homes changed." },
      { question: "Does the median tell me what my home is worth?", answer: "No. It describes other homes that sold. Your value comes from comparable recent sales of similar homes near yours, adjusted for condition." },
      { question: "Why do different publishers report different medians?", answer: "They count different baskets: new homes versus existing homes, different areas, different periods. Check the definition before comparing figures." },
    ],
    internalLinks: [
      { label: "Market Insights hub", href: "/market-insights/" },
      { label: "Months of supply in the housing market", href: "/guides/months-of-supply-housing-market/" },
      { label: "How to read housing market reports", href: "/guides/how-to-read-housing-market-reports/" },
    ],
    sources: [
      { label: "U.S. Census Bureau", url: "https://www.census.gov" },
      { label: "Federal Housing Finance Agency", url: "https://www.fhfa.gov" },
    ],
  },
  {
    slug: "title-insurance-explained",
    title: "Title Insurance Explained: Owner Policy vs Lender Policy",
    seoTitle: "Title Insurance Explained: Owner vs Lender Policy",
    metaDescription: "Title insurance covers ownership problems from before you bought. See how owner and lender policies differ, what is excluded, and how to shop for it.",
    categorySlug: "property-law",
    subcategory: "Property Title",
    country: "United States",
    excerpt: "Most insurance looks forward. Title insurance looks backward, at the ownership history you inherited on closing day. Two policies protect two different people.",
    quickAnswer: "In the United States, title insurance protects against ownership problems that existed before you bought, such as old liens or a missing heir claim. A lender policy protects the lender and is usually required for a mortgage. An owner policy protects your equity, is typically optional, and is bought with a one-time premium at closing.",
    readingMinutes: 7,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    featured: true,
    image: { src: "/images/article-title-insurance-explained.webp", alt: "Miniature wooden house with house keys resting on property contract documents" },
    sections: [
      {
        heading: "Insurance That Looks Backward",
        paragraphs: [
          "Before closing, a title search examines public records for liens, judgments, easements, ownership claims and recording errors. The search finds most problems so they can be fixed or priced. Title insurance covers the ones the search misses: a forged deed in the chain, an undisclosed heir, an old mortgage never properly released, unpaid taxes or contractor liens.",
          "That backward look is why you pay once, at closing, rather than monthly. The risk insured is history, and history does not change after you buy. The American Land Title Association publishes the standard policy forms most of the industry uses.",
        ],
        table: {
          headers: ["Feature", "Lender policy", "Owner policy"],
          rows: [
            ["Protects", "The lender lien and its priority", "Your ownership and equity"],
            ["Required?", "Usually required for a mortgage", "Typically optional"],
            ["Policy amount", "The loan amount", "The purchase price"],
            ["Duration", "Until the loan is paid off", "While you or your heirs hold an interest"],
            ["Premium", "One-time, at closing", "One-time, at closing"],
          ],
        },
      },
      {
        heading: "The Lender Policy Does Not Protect You",
        paragraphs: [
          "The Consumer Financial Protection Bureau is blunt on this point: lender title insurance protects the lender against title problems and does not protect your investment in the home. If a covered claim wipes out value, the lender is made whole up to the loan amount. Your down payment and equity need their own policy.",
          "On your Loan Estimate, the lender policy appears with title services, while an owner policy the lender does not require is labelled optional. Optional describes the lender requirement, not the risk. Decide based on your equity at stake and the property history, not the label.",
        ],
      },
      {
        heading: "Read the Commitment, Especially Exceptions",
        paragraphs: [
          "Before closing you receive a title commitment: the insurer offer to issue a policy, with requirements to meet and exceptions it will not cover. Schedule B exceptions are where easements, restrictions and specific recorded matters are listed. That page tells you what you are actually buying, including rights others hold over your land.",
          "Ask questions while exceptions can still be addressed: Can an old lien be released? Is that easement where the survey shows it? Does an enhanced owner policy, such as the ALTA Homeowner Policy where offered, add coverage worth its price for this property? Enhanced forms can cover some post-closing forgery and permit issues that standard forms exclude.",
        ],
        bullets: [
          "Read every Schedule B exception before closing",
          "Match easements on paper to the survey on the ground",
          "Ask what an enhanced owner policy adds, in writing",
          "Confirm who pays which premium in your contract",
          "Keep the final policy with your deed records",
        ],
      },
      {
        heading: "Cost, Custom and Shopping",
        paragraphs: [
          "Premiums are one-time and based mainly on price or loan amount, but rates, who customarily pays, and whether rates are state-set vary widely by state. Some states regulate premiums; in others, shopping matters. When both policies come from the same insurer at the same closing, a simultaneous-issue rate often makes the second policy much cheaper than buying it alone.",
          "Illustrative logic only: if an owner policy alone were 2,000 dollars and a lender policy alone 1,200 dollars, a simultaneous rate might price the pair well below 3,200 dollars. Your figures will differ; the structure is the lesson. Title services are among the largest shoppable closing costs, and your lender must give you a list of local providers for services you can shop for.",
        ],
      },
      {
        heading: "Deciding on the Owner Policy",
        paragraphs: [
          "Weigh three things: equity at risk, property history complexity, and premium size. A cash buyer has no lender policy at all, so the owner policy is the only title protection. Inherited properties, long chains of ownership, recent renovations and boundary questions all raise the value of cover.",
          "Other countries run different title systems, including state-guaranteed registration, so this United States product does not transplant. Where you buy, ask the local version of the same question: if an old claim surfaces, who pays to defend my ownership?",
        ],
      },
    ],
    checklist: [
      "Read the title commitment and Schedule B exceptions",
      "Confirm owner and lender policy amounts",
      "Ask about simultaneous-issue pricing for both policies",
      "Compare title providers where rates are shoppable",
      "File the final owner policy with your deed",
    ],
    faqs: [
      { question: "Is owner title insurance optional?", answer: "Typically yes; lenders usually require only their own policy. Optional means not required by the lender, not that the risk is imaginary. Your equity is unprotected without it." },
      { question: "What does title insurance cover?", answer: "Covered losses and defence costs from title defects that existed before you bought, such as undisclosed liens, missing heirs, forged documents and recording errors, subject to policy exceptions." },
      { question: "How long does an owner policy last?", answer: "For as long as you or your heirs hold an interest in the property, under standard forms. A lender policy ends when the loan is paid off." },
      { question: "Can I choose my title insurance company?", answer: "Usually yes for shoppable services, and federal law bars a seller from requiring a particular title company. Your lender provides a list of local providers." },
      { question: "Who pays for title insurance?", answer: "Custom and contract decide, and both vary by state. The buyer commonly pays for the lender policy; the owner policy payer differs by market and negotiation." },
    ],
    internalLinks: [
      { label: "Property Law hub", href: "/property-law/" },
      { label: "What is an easement", href: "/guides/what-is-an-easement/" },
      { label: "Closing cost calculator", href: "/calculators/closing-costs/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
      { label: "American Land Title Association", url: "https://www.alta.org" },
    ],
  },
];
