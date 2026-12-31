import type { Article } from "./articles-types";

// Day 2 of the daily 10 articles programme, 31 Dec 2026, Batch B.
// Research sheets: goal hidden_files/research/2026-12-31.md.
export const articles20261231: Article[] = [
  {
    slug: "how-property-taxes-are-calculated",
    title: "How Property Taxes Are Calculated, Step by Step",
    seoTitle: "How Are Property Taxes Calculated? Formula and Example",
    metaDescription: "Property tax in the United States comes from assessed value, exemptions and the combined local rate. See the formula, a worked example and what you can appeal.",
    categorySlug: "property-taxes",
    subcategory: "Property Tax Basics",
    country: "United States",
    excerpt: "Your property tax bill is not one decision. It is a value estimate, a taxable share, your exemptions and several local levies added together. Once you see the parts, you can check the maths yourself.",
    quickAnswer: "In most United States jurisdictions, property tax equals taxable value multiplied by the combined local tax rate, plus any flat charges. Taxable value is the assessed value minus exemptions you qualify for. A rate of 18 mills means 18 dollars per 1,000 dollars of taxable value, or 1.8 percent.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-how-property-taxes-are-calculated.webp", alt: "Tax paperwork and a phone calculator on a desk, used to check a property tax bill" },
    sections: [
      {
        heading: "The Formula Behind Almost Every Bill",
        paragraphs: [
          "Property tax is an ad valorem tax, which means it is charged according to value. The details vary by state and county, but the structure is widely shared. An assessor estimates what your property is worth. The law decides what share of that value is taxable. Exemptions reduce the taxable amount for some owners. Then each local taxing body applies its own rate, and the bill adds those levies together.",
          "That is why two similar homes in different towns can carry very different bills, and why a bill can rise even when no single rate changed. If values rise faster than a taxing body cuts its rate, revenue rises. If your assessment rises faster than your neighbours, your share rises too.",
        ],
        table: {
          headers: ["Step", "What happens", "Who decides it"],
          rows: [
            ["Market value estimate", "Assessor estimates what the property would sell for on a set date", "County or city assessor"],
            ["Assessed value", "Market value multiplied by the assessment ratio in local law", "State law sets the ratio"],
            ["Taxable value", "Assessed value minus exemptions you qualify for", "Exemption rules in state and local law"],
            ["Tax", "Taxable value multiplied by the combined rate, plus flat charges", "County, city, school district and special districts"],
          ],
        },
      },
      {
        heading: "Assessed Value Is Not Always Market Value",
        paragraphs: [
          "Assessors usually value homes in bulk, using sales of similar properties, property records and models that adjust for size, age, condition and location. They rarely walk through every home each year. Records can be wrong: a finished basement that does not exist, an extra bathroom, or a lot size copied incorrectly can all push a value up.",
          "Some jurisdictions assess at full market value. Others tax only a fraction, called the assessment ratio. A low ratio does not automatically mean a low bill, because the rate can be higher to raise the same revenue. Compare places by the effective rate instead: annual tax divided by realistic market value. That single figure cuts through different ratios and rate formats.",
        ],
      },
      {
        heading: "Mills, Levies and the Combined Rate",
        paragraphs: [
          "Rates are often quoted in mills. One mill is one dollar of tax per 1,000 dollars of taxable value, which is 0.1 percent. So 18 mills is 1.8 percent, and 25 mills is 2.5 percent. The same rate may also appear as dollars per 100 dollars of value, or as a plain percentage. All three describe the same charge.",
          "Your combined rate is a stack. A typical address sits inside a county, a city or town, a school district and one or more special districts for fire, library, water or similar services. Each body adopts a budget and sets a levy. Voter-approved bond levies can add a further line. Flat charges for services such as stormwater or refuse may sit on the same bill but are not based on value.",
        ],
        bullets: [
          "Check every levy line, not only the total",
          "Convert mills to a percentage by dividing by 10, so 18 mills becomes 1.8 percent",
          "Separate value-based tax from flat service charges before comparing bills",
          "Use the effective rate, tax divided by market value, to compare towns fairly",
        ],
      },
      {
        heading: "A Worked Example With Round Numbers",
        paragraphs: [
          "Suppose a home has an assessed market value of 350,000 dollars, the jurisdiction assesses at full value, and the owner qualifies for a 50,000 dollar homestead exemption. Taxable value is 300,000 dollars. At a combined rate of 18 mills, the value-based tax is 300,000 multiplied by 18, divided by 1,000, which equals 5,400 dollars a year. Flat charges, if any, are added on top.",
          "Spread over twelve months, that is 450 dollars a month before flat charges. This monthly figure matters because many owners pay property tax through a mortgage escrow account. When the tax bill rises, the servicer recalculates the escrow portion of the monthly payment, so the payment can jump even though the loan rate never changed.",
        ],
      },
      {
        heading: "Exemptions, Caps and Why Bills Jump After a Sale",
        paragraphs: [
          "Exemptions reduce taxable value, not the tax directly. Common examples include homestead exemptions for a main home and additional relief for some seniors, veterans and people with disabilities, where local law provides it. You usually must apply, and deadlines matter. Missing an exemption you qualify for is one of the few bill errors fully in your control.",
          "Some states cap how fast assessed value can rise while you own the home. Caps protect long-term owners in rising markets, but they also mean a new buyer can face a much higher assessment than the seller paid on the same home. Before buying, ask what the tax would be at your purchase price and your exemption status, not what the seller currently pays.",
        ],
      },
      {
        heading: "What You Can Appeal, and What You Cannot",
        paragraphs: [
          "You generally cannot appeal the rate. Rates apply to everyone in the district and are set through budgets and elections. You can usually appeal your value, or correct factual errors in the property record. Strong appeals show evidence: recent sales of similar homes at lower prices, a record error, or a condition problem the model missed.",
          "Deadlines are short and local. Read the assessment notice as soon as it arrives, note the appeal window, and check the record details first. A simple record correction can be faster than a formal value appeal, and it helps every future year as well.",
        ],
      },
    ],
    checklist: [
      "Read the assessment notice and note the appeal deadline",
      "Check the property record for size, rooms, lot and condition errors",
      "Confirm every exemption you qualify for is applied",
      "Convert the combined mill rate to a percentage and check the maths",
      "Budget the monthly escrow effect before buying or refinancing",
    ],
    faqs: [
      { question: "What is a mill rate?", answer: "One mill is one dollar of tax per 1,000 dollars of taxable value, equal to 0.1 percent. A combined rate of 18 mills is 1.8 percent of taxable value." },
      { question: "Is assessed value the same as market value?", answer: "Not always. Some jurisdictions assess at full market value, others tax a fraction set by law. Caps can also hold assessed value below market value for long-term owners." },
      { question: "Why did my property tax rise if the rate stayed the same?", answer: "Because the value side moved. If assessed values rise and rates are not cut to match, bills rise. Your bill also rises if your assessment grew faster than the district average." },
      { question: "Can I appeal my property tax bill?", answer: "You can usually appeal your assessed value or correct record errors within a local deadline. The tax rate itself is set for the whole district and is not appealed property by property." },
      { question: "Does a homestead exemption reduce my tax directly?", answer: "It reduces taxable value. The saving equals the exemption amount multiplied by your combined rate, so the same exemption is worth more where rates are higher." },
    ],
    internalLinks: [
      { label: "Property Taxes hub", href: "/property-taxes/" },
      { label: "Land transfer tax in Canada: a general guide", href: "/guides/land-transfer-tax-canada-general-guide/" },
      { label: "Closing cost calculator", href: "/calculators/closing-costs/" },
    ],
    sources: [
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
      { label: "Internal Revenue Service", url: "https://www.irs.gov" },
    ],
  },
  {
    slug: "how-to-plan-a-kitchen-renovation",
    title: "How to Plan a Kitchen Renovation in the Right Order",
    seoTitle: "How to Plan a Kitchen Renovation: Layout, Aisles, Steps",
    metaDescription: "Plan a kitchen renovation from the floor plan up: measure, choose a layout, place sink, hob and fridge, check aisle widths, then pick cabinets and finishes.",
    categorySlug: "home-improvement",
    subcategory: "Kitchen Renovation",
    country: "Global",
    excerpt: "Most kitchen regrets are layout regrets, not colour regrets. Plan in this order: measure the room, fix the layout, place the three work centres, check clearances, and only then choose cabinets and finishes.",
    quickAnswer: "Measure the room and its services first. Choose a layout the walls allow, place the sink, hob and fridge so the work triangle legs run 4 to 9 feet each and 26 feet or less in total, and keep work aisles at least 42 inches for one cook. Pick appliances before cabinets, because their size and venting decide the cabinetry.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-how-to-plan-a-kitchen-renovation.webp", alt: "Modern renovated kitchen with an island, pendant lights and dark wood cabinets" },
    sections: [
      {
        heading: "Start With How You Cook, Then Measure",
        paragraphs: [
          "Write down how the kitchen is used on a normal weekday and on its busiest day. How many people cook at once? Does anyone work or do homework there? How much food storage do you need? These answers decide aisle widths, seating and storage long before style does.",
          "Then measure properly. Record every wall at floor level and at worktop height, the ceiling height, and the position of doors, windows, radiators and services: water supply, waste pipe, gas line, electrical panel and extraction duct. A plan drawn from real measurements is the document every contractor should quote from, so quotes compare like with like.",
        ],
      },
      {
        heading: "Choose the Layout Your Room Allows",
        paragraphs: [
          "Room shape and door positions usually narrow the choice to one or two layouts. A single-wall kitchen suits studios and open plans but gives little counter. A galley uses two facing runs and is efficient if the aisle is wide enough. An L-shape works in many sizes and leaves room for a table or island. A U-shape gives storage and counter on three sides but needs width. An island adds counter and seating only when clearances around it stay comfortable.",
          "Be honest about traffic. If the main route through the home crosses the cooking area, every meal becomes a negotiation. Where possible, keep through traffic outside the work zone, even if that means a slightly smaller island or none at all.",
        ],
        table: {
          headers: ["Layout", "Shape", "Watch out for"],
          rows: [
            ["Single wall", "Everything on one run", "Little counter, long walks between centres"],
            ["Galley", "Two parallel runs", "Aisle width decides comfort"],
            ["L-shaped", "Cabinets on two adjoining walls", "Corner cabinet access must be planned"],
            ["U-shaped", "Cabinets on three sides", "Needs a wider room, can feel enclosed"],
            ["Island", "Extra run in the middle", "Clearances on every side, services in the floor"],
          ],
        },
      },
      {
        heading: "Place the Sink, Hob and Fridge First",
        paragraphs: [
          "The classic work triangle joins the sink, the hob and the fridge. National Kitchen and Bath Association planning guidelines suggest each leg should run between 4 and 9 feet, with the three legs totalling 26 feet or less, no leg cutting through an island by more than 12 inches, and no tall unit separating two centres. These are design guidelines, not building code, and local rules govern safety work.",
          "Modern kitchens also work as zones: preparation near the sink, cooking at the hob, cleaning at the sink and dishwasher, storage at the fridge and pantry, and serving near the table or island seats. Plan zones when more than one person cooks, because two cooks need counter and aisle space at the same time, not just a tidy triangle.",
          "Moving a work centre is the biggest cost decision. A moved sink needs new supply, waste and venting. A moved hob needs new gas or a new circuit, and its extraction duct moves too. Keeping services where they are can fund better cabinets and appliances instead.",
        ],
      },
      {
        heading: "Check Aisles and Landing Space",
        paragraphs: [
          "Clearances are where renovated kitchens succeed or annoy. Widely used NKBA guidelines put a work aisle at 42 inches minimum for one cook and 48 inches for two or more, with walkways at 36 inches. Measure between counter fronts, tall cabinets and appliances, not between walls, because handles and open doors eat space.",
          "Landing space matters just as much. Keep counter beside the sink, beside the hob and near the fridge so hot pans and shopping bags have somewhere to land. A clear preparation area next to the sink, around 36 inches wide in the guidelines, is the counter you will use most. Protect it from small appliances.",
        ],
        bullets: [
          "Work aisle: 42 inches for one cook, 48 inches for two",
          "Walkway with no work area: 36 inches",
          "Work triangle: each leg 4 to 9 feet, total 26 feet or less",
          "Landing counter beside sink and hob, plus a clear prep area",
          "Open dishwasher, oven and fridge doors on the plan before ordering",
        ],
      },
      {
        heading: "Appliances Before Cabinets, Services Before Finishes",
        paragraphs: [
          "Choose appliance models, or at least exact sizes, fuel and venting, before cabinets are drawn. A wider fridge, a range cooker or an integrated dishwasher changes cabinet widths, filler panels and electrical points. Extraction deserves early attention too: a ducted hood vented outside removes moisture and cooking particles far better than recirculation, and the duct route can decide where the hob can go.",
          "Plan lighting in layers: general light for the room, task light over every work surface, and softer light for seating. Plan sockets where small appliances will live, not only where they are easy to wire. Confirm permits and inspections for structural, gas and electrical work under your local rules before demolition starts.",
        ],
      },
      {
        heading: "Order of Work, and Common Mistakes",
        paragraphs: [
          "A sensible sequence is: brief and measurements, layout, appliances, cabinet design, services plan, itemised quotes, permits where needed, long-lead orders, then demolition. Reversing that order, for example ordering cabinets before appliances are fixed, is how expensive filler panels and returned items happen.",
          "Other common mistakes: an island squeezed into a room that cannot take it, no landing space beside the hob, one ceiling light for the whole room, storage planned by cabinet count instead of by what you own, and no contingency for what demolition reveals. Price the plan you measured, keep a contingency, and let the layout earn the finishes.",
        ],
      },
    ],
    checklist: [
      "Measure walls, ceiling, doors, windows and every service point",
      "Choose the layout the room allows before choosing finishes",
      "Place sink, hob and fridge, then test the triangle and zones",
      "Check aisles, landing space and door swings on a scaled plan",
      "Fix appliance sizes and extraction route before cabinet order",
      "Confirm permits, itemised quotes and contingency before demolition",
    ],
    faqs: [
      { question: "What is the kitchen work triangle?", answer: "It is the path between the sink, hob and fridge. NKBA guidelines suggest each leg of 4 to 9 feet and a total of 26 feet or less, with through traffic kept outside it." },
      { question: "How wide should a kitchen aisle be?", answer: "Guidelines suggest at least 42 inches for one cook and 48 inches where two people cook, measured between counter fronts and appliances. Walkways need about 36 inches." },
      { question: "Should I move the sink or hob in a remodel?", answer: "Only if the layout gain is worth new plumbing, waste, power or gas work and a new extraction route. Keeping services in place often saves enough to upgrade cabinets and appliances." },
      { question: "Are NKBA guidelines building code?", answer: "No. They are widely used planning recommendations. Local building, electrical and gas codes govern safety work and can be stricter." },
      { question: "What should I choose first, cabinets or appliances?", answer: "Appliances, or their exact sizes and venting. Cabinet widths, fillers and service points all depend on the appliances they must fit around." },
    ],
    internalLinks: [
      { label: "Home Improvement hub", href: "/home-improvement/" },
      { label: "Renovation budget planning", href: "/guides/renovation-budget-planning/" },
      { label: "Small space home design", href: "/guides/small-space-home-design/" },
    ],
    sources: [
      { label: "National Kitchen and Bath Association", url: "https://nkba.org" },
      { label: "U.S. Department of Energy", url: "https://www.energy.gov" },
    ],
  },
  {
    slug: "open-plan-kitchen-living-room-layout",
    title: "Open-Plan Kitchen and Living Room: Layout, Pros and Cons",
    seoTitle: "Open-Plan Kitchen Living Room Layout: Pros, Cons, Zoning",
    metaDescription: "Open-plan living brings light and company, plus noise, smells and visible mess. Compare open, closed and broken-plan layouts and learn how to zone without walls.",
    categorySlug: "home-design",
    subcategory: "Home Layouts",
    country: "Global",
    excerpt: "An open plan makes a home feel larger and keeps the cook in the conversation. It also shares every noise and cooking smell with the sofa. The right answer depends on zoning, extraction and one room with a door.",
    quickAnswer: "Open plan suits households that entertain, watch children while cooking, or need daylight to travel further. Its costs are noise, cooking smells, low privacy and visible kitchen mess. A broken-plan layout with a peninsula, glass partition or sliding doors keeps most of the light while solving the worst complaints.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-open-plan-kitchen-living-room-layout.webp", alt: "Open-plan apartment with a blue sofa, kitchen island and dining stools in one space" },
    sections: [
      {
        heading: "What Open Plan Really Changes",
        paragraphs: [
          "An open-plan layout combines kitchen, dining and living areas in one continuous space without full-height walls between them. Removing walls changes four things at once: light travels further, people can talk across zones, sound travels just as freely, and cooking smells and mess join the living area.",
          "That trade is the whole decision. Households that cook socially and entertain often love it. Households with different schedules, a home worker, or a keen cook who fries often may prefer separation. Neither answer is a design failure. It is a lifestyle fit question, and it should be answered before walls come down, because putting them back costs more.",
        ],
        table: {
          headers: ["Factor", "Open plan", "Closed kitchen"],
          rows: [
            ["Socialising", "Cook stays in the conversation", "Cook works apart from guests"],
            ["Daylight", "Light flows across the whole space", "Limited to the kitchen window"],
            ["Noise", "Appliances and dishes heard everywhere", "Noise mostly contained"],
            ["Smells", "Spread into living areas without strong extraction", "Contained and easier to vent"],
            ["Mess", "Always on display", "Hidden behind a door"],
            ["Storage walls", "Fewer walls for cabinets and shelves", "More wall space for storage"],
            ["Privacy", "Low on the main floor", "A room to retreat to"],
          ],
        },
      },
      {
        heading: "Layouts That Work, and the Space They Need",
        paragraphs: [
          "Common arrangements include a linear plan with kitchen, dining and living in a row; an L-shape with dining in the corner; and an island hub where the island forms the boundary between cooking and sitting. Each works when zones are clear and the main walkway does not cut through the kitchen work area.",
          "Size helps but zoning decides. A modest open space with a defined sofa zone, a dining zone and a kitchen that keeps its work triangle clear feels calm. A large open space with furniture pushed to the edges feels like a hall. Plan furniture at real sizes on the floor plan, including chair pull-out space and walkways of about 36 inches.",
        ],
      },
      {
        heading: "Zone Without Walls",
        paragraphs: [
          "Zoning uses furniture, rugs, lighting and ceiling treatment to mark areas without building. A rug under the sofa defines the living zone. A sofa back or console table creates a soft boundary. Pendant lights over an island or dining table signal where to gather, while lamps make the sitting area feel separate in the evening.",
          "Flooring can help or hurt. One continuous floor makes the space feel larger and is easy to clean, but hard surfaces everywhere reflect sound. Add softness where people sit: rugs, curtains, upholstered seating and cushions absorb noise that walls no longer block.",
        ],
        bullets: [
          "Rugs sized to the furniture group, not floating in the middle",
          "Lighting on separate switches or dimmers for each zone",
          "Island or peninsula as a buffer between work and social zones",
          "Closed storage to replace the wall cabinets you removed",
          "Soft surfaces in the living zone to absorb sound",
        ],
      },
      {
        heading: "Solve Smells and Noise at the Source",
        paragraphs: [
          "Extraction is not optional in an open plan. A ducted range hood vented outside, sized for the hob and used from the moment cooking starts, keeps moisture and particles out of soft furnishings. Recirculating hoods filter some odour but do not remove moisture, so they are a weaker answer where ducting is possible.",
          "Choose quiet appliances where the budget allows, especially the dishwasher and hood, because they run while people talk and watch television. Put the cooking zone as far from the sofa as the plan allows, and keep a window or cross ventilation path in mind when the layout is drawn.",
        ],
      },
      {
        heading: "Broken Plan: The Middle Ground",
        paragraphs: [
          "Broken plan keeps visual connection while adding partial separation. Options include sliding or pocket doors that close for cooking and open for entertaining, glass partitions that pass light but block noise and smells, half walls or peninsulas that add counter, and open shelving dividers that suggest a boundary.",
          "A small scullery or back kitchen is the strongest version: messy preparation, small appliances and dirty dishes live behind a door, while the main kitchen stays presentable. Where space is tight, even a tall bank of closed cabinets can hide the working mess from the sofa view.",
        ],
      },
      {
        heading: "Check Structure, Heating and Resale Before You Commit",
        paragraphs: [
          "Removing a wall can mean a steel beam, new supports and building approval if the wall carries load. Heating and cooling one large volume needs planning too, because a system sized for separate rooms may leave the open space uneven. Get structural advice before pricing the pretty parts.",
          "For resale, open plan remains popular in many markets, but buyers also ask where they would work, take calls or put a teenager with a games console. Keeping at least one closable room on the main floor, or a broken-plan option, protects both daily life and the future buyer pool.",
        ],
      },
    ],
    checklist: [
      "Decide based on cooking, entertaining and work patterns, not photos",
      "Draw zones and furniture at real sizes before removing walls",
      "Specify ducted extraction and quiet appliances early",
      "Replace lost wall storage with closed cabinets or a pantry",
      "Consider broken-plan partitions for noise, smell and privacy",
      "Confirm structure, approvals and heating with qualified advice",
    ],
    faqs: [
      { question: "What are the main downsides of open plan?", answer: "Noise, cooking smells, visible kitchen mess and low privacy. Good extraction, zoning, soft surfaces and a closable room reduce most of them." },
      { question: "What is a broken-plan layout?", answer: "A semi-open layout using partial dividers such as glass partitions, sliding doors, half walls or a peninsula to keep light and connection while limiting noise and smells." },
      { question: "How do I zone an open-plan space without walls?", answer: "Use rugs, furniture placement, lighting layers and ceiling or flooring changes to define kitchen, dining and living zones, and keep walkways clear of the work area." },
      { question: "Does open plan hurt resale?", answer: "It depends on the market and the home. Many buyers like open living, but a home with no closable main-floor room can lose buyers who work from home." },
      { question: "Can I remove a kitchen wall myself?", answer: "Not safely without checking whether it is load-bearing and what approvals apply. Structural changes need qualified advice and often a beam and inspection." },
    ],
    internalLinks: [
      { label: "Home Design hub", href: "/home-design/" },
      { label: "Small space home design", href: "/guides/small-space-home-design/" },
      { label: "How to plan a kitchen renovation", href: "/guides/how-to-plan-a-kitchen-renovation/" },
    ],
    sources: [
      { label: "National Kitchen and Bath Association", url: "https://nkba.org" },
      { label: "U.S. Department of Energy", url: "https://www.energy.gov" },
    ],
  },
  {
    slug: "how-ai-is-used-in-real-estate",
    title: "How AI Is Used in Real Estate, and Where Humans Must Check",
    seoTitle: "How Is AI Used in Real Estate? Uses, Limits and Risks",
    metaDescription: "AI drafts listings, answers buyer questions, estimates values and stages photos. See what it does well, where it fails, and the human checks that keep it honest.",
    categorySlug: "real-estate-technology",
    subcategory: "AI in Real Estate",
    country: "Global",
    excerpt: "Most AI in real estate is unglamorous: drafting text, summarising documents and answering routine questions. The value is speed. The risk is confident errors, biased wording and photos that promise more than the home delivers.",
    quickAnswer: "Agents mainly use AI to draft listing descriptions, social posts and emails. Buyers meet it in search chat and value estimates. Portals use models to estimate prices and rents. In every case a human must check facts, fair housing wording and altered images before anything reaches a client.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-how-ai-is-used-in-real-estate.webp", alt: "Real estate professional working on a laptop in a bright office" },
    sections: [
      {
        heading: "Two Kinds of AI, Two Different Jobs",
        paragraphs: [
          "Generative AI writes and edits: listing descriptions, emails, social posts, summaries of long documents and answers in chat. Predictive AI estimates: likely price, rent, demand or risk from past data. Both are called AI in headlines, but they fail in different ways. Generative tools invent plausible detail. Predictive models repeat the patterns, and the blind spots, of their training data.",
          "Knowing which kind you are looking at tells you what to check. Drafted text needs fact checking against the property file. An estimate needs a reality check against recent comparable sales, condition and local knowledge that no model can see from a database.",
        ],
        table: {
          headers: ["Job", "What AI does", "Human check that matters"],
          rows: [
            ["Listing copy and emails", "Drafts descriptions, posts and follow-ups", "Facts, tone and fair housing wording"],
            ["Home search chat", "Answers questions about listings and areas", "Verify schools, safety and price claims from data"],
            ["Valuation estimate", "Estimates price or rent from past sales", "Appraisal, condition and local comparables"],
            ["Virtual staging", "Adds furniture, removes clutter, changes finishes", "Label altered images, keep originals"],
            ["Leasing and management", "Answers enquiries, books viewings, suggests rents", "Screening fairness and local pricing rules"],
            ["Document summary", "Summarises contracts, disclosures and calls", "Read the source before relying on a summary"],
          ],
        },
      },
      {
        heading: "Where Agents Actually Use It",
        paragraphs: [
          "Industry surveys consistently put writing at the top: listing descriptions first, then social media and client emails, with market summaries and document review behind. That makes sense. Real estate runs on text, and a first draft in seconds is genuinely useful when an agent then edits it against the facts.",
          "The time saved only becomes value if it goes into pricing advice, negotiation and client care. A faster listing description does not sell a home by itself. Buyers still tour, inspect, finance and negotiate with people, and the agent remains responsible for every claim in the marketing, whoever or whatever drafted it.",
        ],
      },
      {
        heading: "What Buyers and Renters Meet",
        paragraphs: [
          "Buyers increasingly start with conversational search: describing a budget, commute and must-haves in plain words and getting a shortlist back. That is convenient, and it can surface homes a filter search would miss. It can also narrow the shortlist around wrong assumptions, so treat the first answer as a starting point and widen the criteria once.",
          "Value estimates deserve the same caution. An automated estimate is a model output from recorded sales and property data. It does not know about the new roof, the noisy road, the unpermitted extension or the neighbour dispute. Use it to frame questions, then price with comparable sales and, where money depends on it, a professional appraisal.",
        ],
      },
      {
        heading: "Photos, Staging and Honest Disclosure",
        paragraphs: [
          "AI staging can furnish an empty room, declutter a counter or repaint a wall in seconds. Used openly, it helps buyers imagine scale and layout. Used silently, it misleads: a room looks larger, brighter or newer than it is, and trust collapses at the viewing.",
          "The safe practice is simple. Label staged or altered images, keep an unedited set available, and never alter structure, views or condition. Some jurisdictions now require disclosure of altered listing images by law, and the direction of travel is clear even where no rule exists yet. If a photo would surprise a buyer at the door, it should not be in the listing unlabelled.",
        ],
      },
      {
        heading: "Fair Housing and Privacy Risks",
        paragraphs: [
          "In the United States, fair housing law bans discrimination in housing based on protected characteristics, and AI can break it without intent. A draft that describes an ideal buyer, a chat answer that steers people toward or away from an area, or an ad tool that quietly excludes groups can all create liability. Describe the property, not the people. Route neighbourhood opinion questions to objective data sources.",
          "Privacy is the quieter risk. Pasting client documents, identification or financial details into a consumer chatbot sends that data to a vendor. Brokerages should approve tools, set rules for client data, and train agents before use spreads through personal accounts that the firm cannot see or control.",
        ],
        bullets: [
          "Ban prompts and outputs that describe an ideal buyer or tenant",
          "Fact check every drafted claim against the property file",
          "Label altered images and keep the originals",
          "Use approved tools only for client documents and data",
          "Never generate reviews or testimonials with AI",
        ],
      },
      {
        heading: "Will AI Replace Estate Agents?",
        paragraphs: [
          "The pattern so far is task replacement, not job replacement. Drafting, summarising and routine follow-up get faster. Pricing judgement in a thin market, negotiation, spotting the problem in a disclosure pack and keeping a chain together remain human work, and they are the parts clients pay for when a transaction gets difficult.",
          "For consumers, the practical takeaway is to ask direct questions. Was this description checked? Is this photo staged? How was this estimate produced, and what comparable sales support it? A good agent answers plainly. Evasion is information too.",
        ],
      },
    ],
    checklist: [
      "Identify whether a tool drafts text or estimates numbers",
      "Check drafted claims against the property file before publishing",
      "Label virtual staging and keep unedited photos available",
      "Describe the property, never an ideal buyer or tenant",
      "Keep client data inside approved tools only",
      "Support any AI estimate with comparable sales or an appraisal",
    ],
    faqs: [
      { question: "How do real estate agents use AI most?", answer: "Mainly for writing: listing descriptions, social posts and emails, plus summaries and routine follow-up. Pricing and negotiation remain human-led." },
      { question: "Can AI value my home accurately?", answer: "It can estimate from past sales and property data, but it cannot see condition, improvements or local quirks. Treat it as a starting point, not an appraisal." },
      { question: "Is virtual staging misleading?", answer: "It can be if unlabelled. Label altered images, keep originals, and never change structure, views or condition in listing photos." },
      { question: "What is the biggest compliance risk with AI in real estate?", answer: "Fair housing. Drafts, chat answers and ad targeting must describe the property and avoid steering or excluding people based on protected characteristics." },
      { question: "Should I paste client documents into a chatbot?", answer: "Only into tools your brokerage has approved for client data. Consumer chatbots send data to a vendor, which creates privacy and confidentiality risk." },
    ],
    internalLinks: [
      { label: "Real Estate Technology hub", href: "/real-estate-technology/" },
      { label: "Virtual tours in real estate", href: "/guides/virtual-tours-in-real-estate/" },
      { label: "Becoming a real estate agent", href: "/guides/becoming-a-real-estate-agent/" },
    ],
    sources: [
      { label: "National Association of REALTORS", url: "https://www.nar.realtor" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "how-to-become-a-real-estate-appraiser",
    title: "How to Become a Real Estate Appraiser in the United States",
    seoTitle: "How to Become a Real Estate Appraiser: License Steps",
    metaDescription: "Appraisers qualify through education, supervised experience and a national exam, licensed by their state. See the credential levels and the order of steps.",
    categorySlug: "real-estate-careers",
    subcategory: "Property Appraiser Careers",
    country: "United States",
    excerpt: "Appraising is a licensed profession, not a side job for agents. The path runs through qualifying education, supervised experience and a national exam, with your state issuing the credential.",
    quickAnswer: "Talk to your state appraiser licensing agency first. Then complete qualifying education, gain supervised experience or an approved alternative such as PAREA or practicum courses, pass the national exam, and apply for your state credential. National minimums come from the Appraiser Qualifications Board, and states can add requirements.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-how-to-become-a-real-estate-appraiser.webp", alt: "Two professionals measuring the floor of an empty room during a property appraisal" },
    sections: [
      {
        heading: "What an Appraiser Does, and Why Licensing Exists",
        paragraphs: [
          "A real property appraiser estimates the value of land and buildings for lenders, courts, tax appeals, estates and buyers or sellers who need an independent opinion. The work mixes inspection, measurement, comparable sales analysis and report writing. Accuracy and independence matter more than speed, because other people lend and settle money based on the report.",
          "Federal law requires a state licensed or certified appraiser for appraisals in federally related transactions, such as many bank loans. That is why the credential exists and why it takes longer than an agent licence. You are being trusted to be neutral in transactions where everyone else has an interest.",
        ],
      },
      {
        heading: "The Credential Levels",
        paragraphs: [
          "Credentials rise with scope. A trainee works only under a supervisory appraiser. A licensed residential appraiser can value many one to four unit homes independently within limits. A certified residential appraiser can value one to four unit homes of any value or complexity. A certified general appraiser can value all property types, including commercial, and needs a bachelor's degree under national criteria.",
          "Not every state issues every level, and some have phased out the licensed residential tier. Education and experience requirements rise at each level, and college requirements apply at the certified levels with several routes to meet them at certified residential. Because criteria are revised from time to time, confirm the current figures with your state agency before enrolling anywhere.",
        ],
        table: {
          headers: ["Credential", "Scope in brief", "Key gates"],
          rows: [
            ["Trainee", "Works under a supervisory appraiser only", "Qualifying education, supervisor course"],
            ["Licensed Residential", "Many 1 to 4 unit homes, within value limits", "More education, supervised experience, national exam"],
            ["Certified Residential", "1 to 4 unit homes of any value or complexity", "More education and experience, college requirement, exam"],
            ["Certified General", "All real property, including commercial", "Highest education and experience, bachelor's degree, exam"],
          ],
        },
      },
      {
        heading: "Step One: Check Your State Before Buying Courses",
        paragraphs: [
          "The Appraisal Foundation itself advises talking to the state agency early. States turn national minimums into their own rules, approve education providers, and decide which experience routes they accept. A course that counts in one state may not count in another, and education usually must be recent when you apply.",
          "Ask the agency four questions: which credentials it issues, which education providers it approves, which experience routes it accepts, and what background or application requirements apply. Ten minutes of checking can save a year of unusable coursework.",
        ],
      },
      {
        heading: "Step Two: Qualifying Education, Including USPAP",
        paragraphs: [
          "Qualifying education covers appraisal principles and procedures, valuation methods, report writing, and the Uniform Standards of Professional Appraisal Practice, known as USPAP. The national USPAP course is a required part of becoming an appraiser, and ethics and bias training now sit alongside the technical subjects.",
          "Choose approved providers and keep certificates for everything. Education hours are verified by the state before you can sit the exam, so tidy records are part of the qualification, not paperwork for later.",
        ],
      },
      {
        heading: "Step Three: Experience, the Hard Part",
        paragraphs: [
          "Experience is where most candidates stall, because the classic route needs a credentialed appraiser willing to supervise you. The Foundation does not match trainees with supervisors, so candidates network through local appraiser groups, firms, lenders and state agency guidance. Expect to bring value: measurement, research, photography and draft sections under review.",
          "Two alternatives now exist alongside supervision. Practicum courses use approved simulated assignments that can count toward experience. PAREA, the Practical Applications of Real Estate Appraisal programme, is a virtual, competency based route. States decide which routes they accept and how much experience each can replace, so confirm before paying.",
        ],
        bullets: [
          "Supervisor and trainee route on real assignments",
          "Practicum courses with approved simulated work",
          "PAREA virtual competency based programme",
          "State acceptance decides which routes count for you",
        ],
      },
      {
        heading: "Step Four: Exam, Credential and First Work",
        paragraphs: [
          "After the state verifies education and experience, you sit the National Uniform Licensing and Certification Examination for your level. Pass, apply for the credential, and keep up continuing education and USPAP updates to renew. Many appraisers then work for firms, lender panels, government or their own practice, specialising by property type and area.",
          "Plan finances for a long runway. Education, exam and application fees, software, data subscriptions and a slow first year of panel work all cost money before income steadies. The reward is a portable, defensible skill: every mortgage, estate and dispute needs someone neutral who can prove a value.",
        ],
      },
    ],
    checklist: [
      "Contact your state appraiser agency before enrolling in courses",
      "Confirm which credentials and experience routes your state accepts",
      "Complete approved qualifying education, including USPAP",
      "Secure supervised experience, practicum or PAREA as accepted",
      "Pass the national exam after state verification",
      "Budget for fees, software, data and a slow first year",
    ],
    faqs: [
      { question: "Do I need a degree to become an appraiser?", answer: "Not to start. Trainee and licensed residential levels have no national degree requirement. Certified residential has a college requirement with several routes, and certified general requires a bachelor's degree." },
      { question: "How do I find a supervisory appraiser?", answer: "Network locally through appraiser groups, firms and your state agency. The Appraisal Foundation does not match trainees with supervisors, so bring useful skills to the conversation." },
      { question: "What is PAREA?", answer: "Practical Applications of Real Estate Appraisal, a virtual competency based programme that can provide experience credit where your state accepts it." },
      { question: "What is USPAP?", answer: "The Uniform Standards of Professional Appraisal Practice, the ethics and performance standards appraisers must follow. A national USPAP course is part of qualifying education." },
      { question: "Can an estate agent also appraise homes?", answer: "Only with an appraiser credential where one is required, and never as a neutral appraiser in a deal where they have an interest. The roles and licences are separate." },
    ],
    internalLinks: [
      { label: "Real Estate Careers hub", href: "/real-estate-careers/" },
      { label: "Becoming a real estate agent", href: "/guides/becoming-a-real-estate-agent/" },
      { label: "Home inspection checklist", href: "/guides/home-inspection-checklist-what-inspectors-look-for/" },
    ],
    sources: [
      { label: "The Appraisal Foundation", url: "https://www.appraisalfoundation.org" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "penthouse-vs-luxury-apartment",
    title: "Penthouse vs Luxury Apartment: What the Premium Buys",
    seoTitle: "Penthouse vs Luxury Apartment: Difference and Costs",
    metaDescription: "A penthouse is defined by top-floor position, outdoor space, privacy and scarcity, not just price. Compare it with a luxury apartment before paying the premium.",
    categorySlug: "luxury-real-estate",
    subcategory: "Penthouses",
    country: "Global",
    excerpt: "Every building has one top floor, and usually one or a handful of penthouses. That scarcity, plus terraces, views and privacy, is what the premium buys. It also buys higher running costs and a thinner resale market.",
    quickAnswer: "A penthouse sits on the top floor or floors, is usually larger than standard units below, and typically offers private outdoor space, higher ceilings, better views and more private access. A luxury apartment can match the finishes on any floor. Pay the penthouse premium only for features lower floors cannot copy, and budget for higher service charges and slower resale.",
    readingMinutes: 6,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-penthouse-vs-luxury-apartment.webp", alt: "Luxury penthouse living room at night with floor to ceiling windows over a city" },
    sections: [
      {
        heading: "What Counts as a Penthouse",
        paragraphs: [
          "There is no universal legal definition, which is why marketing stretches the word. In serious use, a penthouse is the top-floor residence, or one of a small number on the top floors, larger than the standard units below and distinguished by features lower floors cannot offer: a private terrace, higher or double-height ceilings, glazing on several sides, and often private lift access or a dedicated lobby.",
          "A top-floor flat with standard size, standard ceilings and a small balcony is a top-floor flat, however the brochure describes it. A large luxury apartment mid-building with superb finishes is a luxury apartment. The distinction matters because the premium should follow the scarce features, not the label.",
        ],
        table: {
          headers: ["Feature", "Penthouse", "Luxury apartment"],
          rows: [
            ["Position", "Top floor or floors", "Any floor"],
            ["Outdoor space", "Private terrace is typical", "Balcony or none"],
            ["Ceilings and glazing", "Often higher, views on several sides", "Standard building specification"],
            ["Access", "Private lift or dedicated lobby in premium buildings", "Shared corridor and lifts"],
            ["Scarcity", "One or a handful per building", "Many comparable units"],
            ["Running costs", "Higher service charges, terrace upkeep", "Lower than penthouse in same building"],
            ["Resale pool", "Thin, price-sensitive at the top", "Wider buyer pool"],
          ],
        },
      },
      {
        heading: "Why the Premium Exists",
        paragraphs: [
          "Scarcity is the engine. A developer can build many luxury apartments, but only one top floor. Buyers who want the view, the terrace and the privacy compete for very few units, and per square foot prices reflect that competition. Premiums vary widely by city, building and market cycle, so any single percentage quoted as universal should be treated as marketing.",
          "The features also cost more to build and maintain. Terraces need waterproofing, drainage and structure. Large glazing needs cleaning and eventual replacement. Private lift access and concierge services sit inside service charges that every owner funds, with the largest units usually paying the largest share.",
        ],
      },
      {
        heading: "The Costs Brochures Underplay",
        paragraphs: [
          "Service charges are the first surprise. Penthouses often carry the highest share of building costs, and amenities such as pools, gyms and concierge desks are funded whether you use them or not. Ask for several years of service charge history, the reserve fund position and any planned major works before offering.",
          "Terraces and roof-level exposure bring their own maintenance: waterproofing renewal, drainage clearance, wind damage to planting and furniture, and heat gain through large glass in summer. Top floors can also be warmer, and lift dependence is total. Check lift redundancy, backup power arrangements and how deliveries and furniture reach the unit.",
        ],
        bullets: [
          "Service charge history and reserve fund health",
          "Terrace waterproofing age and who pays to renew it",
          "Glazing cleaning and replacement responsibility",
          "Lift count, backup arrangements and furniture access",
          "Heat, glare and noise at roof level in summer and storms",
        ],
      },
      {
        heading: "Resale and Liquidity: The Honest Trade",
        paragraphs: [
          "The same scarcity that supports the premium narrows the exit. Fewer buyers can or will pay penthouse prices in a given building, comparable sales are rare, and valuation ranges widen. In a soft market, a penthouse can sit longer and negotiate harder than a well-priced luxury apartment below it.",
          "That does not make penthouses bad purchases. It makes them lifestyle purchases first. Buyers who will use the terrace, value the privacy and plan a long hold usually judge the premium well spent. Buyers who need a quick, predictable exit should weigh a luxury apartment with a deeper buyer pool.",
        ],
      },
      {
        heading: "How to Compare Two Units Fairly",
        paragraphs: [
          "Compare total cost, not only price per square foot. Add service charges over your expected hold, terrace and glazing upkeep, insurance differences and any fit-out the unit needs. Then compare what each unit gives you that the other cannot: outdoor space, view protection, privacy, ceiling height and access.",
          "Check view protection in writing. A view over a site with planning consent for a taller building is a temporary view. Check lease length or title structure, parking and storage rights, short-let restrictions and building insurance. At this level, documents matter as much as finishes.",
        ],
      },
    ],
    checklist: [
      "Test the penthouse label against terrace, ceilings, access and scarcity",
      "Compare total cost including service charges over your hold period",
      "Review reserve fund, major works plans and charge history",
      "Check terrace waterproofing, glazing duties and lift arrangements",
      "Confirm view protection, title, parking, storage and letting rules",
      "Plan for a thinner resale pool and longer selling time",
    ],
    faqs: [
      { question: "What makes an apartment a penthouse?", answer: "Top-floor position plus scarce features: larger size, private terrace, higher ceilings, wide views and often private access. Price alone does not make a penthouse." },
      { question: "Why do penthouses cost more per square foot?", answer: "Scarcity and uncopyable features. There is one top floor per building, and terraces, views and privacy cannot be replicated below. Premiums vary by market." },
      { question: "Are penthouses harder to resell?", answer: "Usually yes. The buyer pool is thinner and comparable sales are rare, so selling can take longer, especially in soft markets." },
      { question: "What extra costs come with a penthouse?", answer: "Higher service charges, terrace and glazing maintenance, and sometimes higher insurance. Ask for charge history and planned major works before buying." },
      { question: "Is a penthouse a good investment?", answer: "It is primarily a lifestyle purchase with scarcity support, not a guaranteed return. Long holds and genuine use of the space make the premium easier to justify." },
    ],
    internalLinks: [
      { label: "Luxury Real Estate hub", href: "/luxury-real-estate/" },
      { label: "Luxury property investment considerations", href: "/guides/luxury-property-investment-considerations/" },
      { label: "Condo vs house: how to choose", href: "/guides/condo-vs-house-how-to-choose/" },
    ],
    sources: [
      { label: "National Association of REALTORS", url: "https://www.nar.realtor" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "outline-vs-full-planning-permission-england",
    title: "Outline vs Full Planning Permission in England",
    seoTitle: "Outline vs Full Planning Permission: England Guide",
    metaDescription: "Full permission approves the whole scheme. Outline permission settles the principle and leaves reserved matters for later. Compare routes, time limits and risks in England.",
    categorySlug: "property-development",
    subcategory: "Planning and Zoning",
    country: "United Kingdom",
    excerpt: "This guide covers England only. Full planning permission approves a complete scheme as drawn. Outline permission approves the principle of development and leaves the detail, called reserved matters, for a second approval. You cannot build on outline alone.",
    quickAnswer: "Choose full permission when the scheme is designed and you want one decision on everything. Choose outline when you need to prove the principle first, for example before buying or selling land, accepting a second reserved matters stage. Permission in principle is a third, smaller route for minor housing in England and is not itself a planning permission.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-outline-vs-full-planning-permission-england.webp", alt: "New apartment buildings under construction with excavators on a development site" },
    sections: [
      {
        heading: "England Only: Why the Label Matters",
        paragraphs: [
          "Planning is devolved. England, Wales, Scotland and Northern Ireland run different systems, and even where statutes are shared, procedure and policy differ. Everything in this guide describes England. If your site is elsewhere in the United Kingdom, take local advice before relying on any route, deadline or term used here.",
          "Within England, the local planning authority decides most applications against the local plan and national policy. Permission can be granted with conditions, and some conditions must be discharged before work starts. A grant is therefore the start of compliance, not the end of process.",
        ],
      },
      {
        heading: "Full Planning Permission: Everything Decided Once",
        paragraphs: [
          "A full application asks the authority to approve the whole scheme in detail: layout, scale, appearance, access and landscaping, supported by drawings and reports. If granted, you can build the approved scheme once any pre-commencement conditions are discharged. Nothing of substance is left for a second planning stage.",
          "Full permission normally must be begun within three years of the grant in England, unless the authority sets a different period. Decision targets are eight weeks for most applications and thirteen weeks for major development, although extensions are commonly agreed in writing. Fees change over time, so check the current national fee schedule rather than relying on figures in older articles.",
        ],
      },
      {
        heading: "Outline Permission and Reserved Matters",
        paragraphs: [
          "Outline permission establishes the principle that development of the kind proposed is acceptable on the site. Detail is deliberately left for later. The reserved matters in England are access, appearance, landscaping, layout and scale. You can fix one or more matters at outline stage, commonly access, and reserve the rest.",
          "You cannot build until reserved matters are approved. Reserved matters must be applied for within three years of the outline grant, and development must then begin within two years of the final reserved matters approval, under the standard time limits. Outline suits land sales, options and phased schemes where proving the principle unlocks value before design money is spent.",
        ],
        table: {
          headers: ["Route", "What it decides", "Can you build on it"],
          rows: [
            ["Full permission", "The whole scheme in detail", "Yes, once pre-commencement conditions are discharged"],
            ["Outline plus reserved matters", "Principle first, reserved detail later", "No, reserved matters approval must come first"],
            ["Permission in principle plus technical details consent", "Location, land use and amount only, then detail", "No, technical details consent is the permission"],
          ],
        },
      },
      {
        heading: "Permission in Principle: The Small-Site Route",
        paragraphs: [
          "Permission in principle is an England-only route for minor housing-led development. It decides only location, land use and the amount of development. It is not a planning permission. A second stage, technical details consent, must follow, and that consent is the actual permission to build.",
          "The route can test whether a small site is suitable in principle with less upfront design. It does not remove the need for detailed design, reports or conditions at stage two, and eligibility limits apply. Treat it as a principle test for small sites, not a shortcut around design.",
        ],
      },
      {
        heading: "Choosing the Route: Risk, Cost and Timing",
        paragraphs: [
          "Ask what decision you need. If you own the site, have a designed scheme and want certainty to build or fund, full permission gives one complete answer. If the principle itself is doubtful, or a land deal depends on proving development is acceptable, outline or permission in principle limits early spend while the big question is answered.",
          "Weigh the second stage honestly. Outline defers design cost but adds a second application, a second fee and a second chance for detail to be refused or conditioned. Conditions, planning obligations and infrastructure requirements can attach at either stage and change viability, so test them in the feasibility appraisal before committing.",
        ],
        bullets: [
          "Principle in doubt or land deal pending: outline or permission in principle",
          "Scheme designed and funding ready: full permission",
          "Phased or large site: outline with phased reserved matters",
          "Small housing site: check permission in principle eligibility",
          "Always price conditions and obligations into feasibility",
        ],
      },
      {
        heading: "Refusal, Appeal and Starting Work Lawfully",
        paragraphs: [
          "If an application is refused, options include revising and reapplying or appealing to the Planning Inspectorate within the relevant deadline. Appeals test the decision against policy and evidence; they are not a second chance to submit a different scheme. Pre-application advice from the authority, while not binding, can surface principle problems before fees are spent.",
          "Before starting, discharge pre-commencement conditions, confirm building control arrangements, and check whether the permission is still in time. Starting outside the time limit, or building something materially different from the approved drawings, can make the development unlawful and hard to sell or finance.",
        ],
      },
    ],
    checklist: [
      "Confirm the site is in England before using this guide",
      "Decide whether you need principle, full detail, or both in stages",
      "List which reserved matters you will fix and which you will reserve",
      "Diarise time limits for reserved matters and starting work",
      "Price conditions and obligations into the feasibility appraisal",
      "Discharge pre-commencement conditions before starting on site",
    ],
    faqs: [
      { question: "Can I build with outline planning permission?", answer: "No. Outline permission approves the principle only. Reserved matters must be approved before building, and pre-commencement conditions discharged." },
      { question: "What are reserved matters?", answer: "In England they are access, appearance, landscaping, layout and scale. Matters not fixed at outline stage are decided through reserved matters applications." },
      { question: "How long does full planning permission last in England?", answer: "Development normally must begin within three years of the grant, unless the authority sets a different period on the decision notice." },
      { question: "What is permission in principle?", answer: "An England-only route for minor housing that decides location, land use and amount of development. It is not a planning permission; technical details consent must follow." },
      { question: "Does this guide apply in Scotland or Wales?", answer: "No. Planning is devolved and systems differ. This guide covers England only; take local advice for sites elsewhere in the United Kingdom." },
    ],
    internalLinks: [
      { label: "Property Development hub", href: "/property-development/" },
      { label: "Property development feasibility basics", href: "/guides/property-development-feasibility-basics/" },
      { label: "Property Law hub", href: "/property-law/" },
    ],
    sources: [
      { label: "GOV.UK", url: "https://www.gov.uk" },
    ],
  },
  {
    slug: "how-vacation-rental-income-works",
    title: "How Vacation Rental Income Works: Rate, Occupancy, Costs",
    seoTitle: "How Vacation Rental Income Works: ADR and Occupancy",
    metaDescription: "Vacation rental income is nightly rate times booked nights, minus platform fees, cleaning and running costs. Learn ADR, occupancy, RevPAR and break-even occupancy.",
    categorySlug: "vacation-rentals",
    subcategory: "Vacation Rental Income",
    country: "Global",
    excerpt: "A high nightly rate means little on its own. Income depends on how many nights you actually book, what the platform and cleaners take, and what the property costs to run all year.",
    quickAnswer: "Gross booking revenue equals average daily rate multiplied by booked nights. Booked nights equal available nights multiplied by occupancy rate. Net income is what remains after platform fees, cleaning, utilities, insurance, taxes, maintenance and management. Cleaning fees collected from guests usually offset cleaning costs rather than adding profit.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-how-vacation-rental-income-works.webp", alt: "Holiday rental infinity pool and deck overlooking a valley at sunset" },
    sections: [
      {
        heading: "The Three Numbers That Decide Gross Income",
        paragraphs: [
          "Average daily rate, or ADR, is booking revenue divided by booked nights: what guests actually pay per night they stay. Occupancy rate is booked nights divided by available nights. Available nights are the nights you offer for sale, which is the calendar year minus personal use, maintenance blocks and any nights local rules prevent you letting.",
          "Multiply ADR by booked nights and you get gross booking revenue. A useful combined figure is RevPAR, revenue per available night, which equals ADR multiplied by occupancy. RevPAR stops a common self-deception: raising the nightly rate while occupancy collapses can leave RevPAR, and income, lower than before.",
        ],
        table: {
          headers: ["Measure", "Formula", "What it tells you"],
          rows: [
            ["ADR", "Booking revenue divided by booked nights", "Price achieved per booked night"],
            ["Occupancy rate", "Booked nights divided by available nights", "How much offered inventory sold"],
            ["RevPAR", "ADR multiplied by occupancy rate", "Revenue per night offered, booked or not"],
            ["Gross revenue", "ADR multiplied by booked nights", "Top line before fees and costs"],
          ],
        },
      },
      {
        heading: "Seasonality Beats Annual Averages",
        paragraphs: [
          "Vacation demand is seasonal in most markets. Peak weeks can carry high rates and near-full occupancy while shoulder and low seasons discount heavily. A single annual average hides that shape and can flatter a property whose peak is short.",
          "Build the estimate season by season instead. For each period, estimate available nights, realistic occupancy and achievable rate from comparable listings nearby that have traded through a full year. Add the seasons. Then test the total at lower occupancy, because the year you underwrite should survive a weak season, not require a perfect one.",
        ],
      },
      {
        heading: "Fees and Cleaning: Gross Is Not Payout",
        paragraphs: [
          "Guests pay a total that can include the nightly rate, cleaning fee, platform service fee and taxes. The host payout is what remains after the platform share and adjustments. Platform fee models change over time and differ by platform and host settings, so check the current terms for your listing rather than relying on percentages in older guides.",
          "Treat cleaning fees consistently. If you count the cleaning fee as revenue, count the cleaner cost as an expense. Many hosts find the two roughly cancel, which is fine: the fee exists to fund turnover, not to create margin. Short stays raise turnover cost per booked night, so average stay length belongs in every estimate.",
        ],
      },
      {
        heading: "Running Costs Owners Forget",
        paragraphs: [
          "Operating costs include utilities and internet, supplies and laundry, insurance that actually covers short-term letting, property and lodging taxes where they apply, licences and permits, software, repairs, and a reserve for furniture and appliance replacement. If a manager runs the property, management fees come out before owner income. Mortgage payments sit below operating income but decide cash flow.",
          "Furnishing is a real upfront cost with a short life in guest use. Budget replacement cycles for mattresses, sofas, linens and kitchen kit. A property that looks profitable only because nothing is ever replaced is borrowing from its future reviews.",
        ],
        bullets: [
          "Platform fees and payment adjustments",
          "Cleaning, laundry and consumables per stay",
          "Utilities, internet, insurance and local taxes or licences",
          "Maintenance, repairs and furniture replacement reserve",
          "Management fees if you do not self-manage",
          "Mortgage or rent, for cash flow after operating income",
        ],
      },
      {
        heading: "A Worked Example and Break-Even Occupancy",
        paragraphs: [
          "Suppose a property offers 300 nights a year after personal use, achieves 60 percent occupancy, and averages 180 dollars a booked night. Booked nights are 180, and gross booking revenue is 32,400 dollars. That is the top line, before platform fees, cleaning, utilities, insurance, taxes, maintenance and any management or mortgage cost.",
          "Break-even occupancy is the occupancy at which contribution from booked nights covers fixed costs. It is the single most useful stress test before buying or signing a lease. If break-even needs occupancy your comparable set rarely achieves outside peak season, the deal depends on hope. Walk away or reprice.",
        ],
      },
      {
        heading: "Rules and Tax Can End the Model",
        paragraphs: [
          "Income maths assumes you may legally let. Local permits, night caps, zoning, building rules, mortgage terms and insurance conditions can all limit or ban short-term letting, and they change. Check them before purchase, not after furnishing. Our short-term rental rules guide lists what to verify locally.",
          "Tax treatment also varies by country and by how much you use the property yourself. Rental income is generally taxable, platforms may report payments, and lodging taxes may need collecting and remitting. Take local tax advice for your situation; this guide explains the income model, not your tax return.",
        ],
      },
    ],
    checklist: [
      "Count available nights after personal use and legal limits",
      "Estimate ADR and occupancy by season from real comparables",
      "Separate cleaning fees from profit and cost the cleaner honestly",
      "List every running cost, including replacement reserves",
      "Calculate break-even occupancy and test a weak year",
      "Verify permits, building rules, mortgage and insurance first",
    ],
    faqs: [
      { question: "How is vacation rental income calculated?", answer: "Gross revenue is average daily rate multiplied by booked nights. Net income subtracts platform fees, cleaning, utilities, insurance, taxes, maintenance, management and financing costs." },
      { question: "What is RevPAR?", answer: "Revenue per available night: ADR multiplied by occupancy rate. It shows what each offered night earns on average, booked or not." },
      { question: "Are cleaning fees profit?", answer: "Usually not. Cleaning fees collected from guests generally fund the cleaner. Count both the fee and the cost, or neither, but be consistent." },
      { question: "What occupancy rate is good for a vacation rental?", answer: "It depends on market, season and rate. Judge occupancy with ADR through RevPAR, and compare against similar local listings over a full year." },
      { question: "What costs do new hosts forget?", answer: "Furniture replacement, higher utilities, short-let insurance, licences, lodging taxes, software and the cost of short stays with frequent cleaning." },
    ],
    internalLinks: [
      { label: "Vacation Rentals hub", href: "/vacation-rentals/" },
      { label: "Short-term rental rules: check local law", href: "/guides/short-term-rental-rules-check-local-law/" },
      { label: "Rental yield calculator", href: "/calculators/rental-yield/" },
    ],
    sources: [
      { label: "Internal Revenue Service", url: "https://www.irs.gov" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
  {
    slug: "renters-insurance-explained",
    title: "Renters Insurance Explained: What It Covers and Excludes",
    seoTitle: "What Does Renters Insurance Cover? HO-4 Guide",
    metaDescription: "Renters insurance covers your belongings, liability and extra living costs, not the building. See the coverage parts, exclusions and how to choose limits.",
    categorySlug: "property-insurance",
    subcategory: "Renters Insurance",
    country: "United States",
    excerpt: "Your landlord's policy covers the building, not your furniture, electronics or liability. A renters policy, often called HO-4 in the United States, fills that gap for the tenant.",
    quickAnswer: "A standard renters policy has three core parts: personal property cover for your belongings after a covered event, personal liability cover if you injure someone or damage their property, and additional living expenses if a covered loss makes the home unlivable. Flood damage is generally excluded and needs separate cover.",
    readingMinutes: 6,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-renters-insurance-explained.webp", alt: "Renters carrying moving boxes into a new apartment with house plants" },
    sections: [
      {
        heading: "The Gap Renters Insurance Fills",
        paragraphs: [
          "When you rent, two different interests need cover. The landlord insures the building and their own liability. You own everything inside and carry your own liability. If a fire destroys your belongings, the landlord policy does not replace them. If your overflowing bath damages the flat below, the landlord policy does not defend you.",
          "Renters insurance is the tenant policy for that gap. In the United States it is commonly written on the HO-4 form. Landlords increasingly require it in the lease, often with a minimum liability limit, because it protects both sides when something goes wrong.",
        ],
        table: {
          headers: ["Coverage part", "What it pays for", "How the limit is set"],
          rows: [
            ["Personal property", "Belongings damaged, destroyed or stolen by a covered cause", "Limit you choose, with sub-limits for some items"],
            ["Personal liability", "Injury or property damage you are legally responsible for, plus defence", "Limit you choose; higher limits cost relatively little"],
            ["Additional living expenses", "Extra cost of living elsewhere after a covered loss", "Often a percentage of property limit or a time limit"],
            ["Medical payments to others", "Small medical bills for guests hurt in your home, fault aside", "Small fixed amount in the policy"],
          ],
        },
      },
      {
        heading: "Personal Property: Covered Causes and Sub-Limits",
        paragraphs: [
          "Personal property cover pays when belongings are damaged or stolen by a cause the policy lists, such as fire, smoke, lightning, theft, vandalism, explosion, windstorm and certain water damage like a burst pipe. Many policies also cover belongings away from home, for example items stolen from a car, subject to terms and limits.",
          "Watch sub-limits. Categories such as jewellery, cash, firearms or business equipment often have internal caps far below your overall limit. Expensive items may need scheduled cover, sometimes called a rider or floater, with proof of value. An inventory with photos, receipts and serial numbers makes any claim faster and harder to dispute.",
        ],
      },
      {
        heading: "Liability: The Part That Prevents Ruin",
        paragraphs: [
          "Liability cover responds when you are legally responsible for injuring someone or damaging their property: a candle fire that spreads, a dog bite, a guest fall caused by a hazard you created. It pays damages up to the limit and typically provides legal defence, which can cost more than the claim itself.",
          "Because liability claims are the ones that can reach life-changing amounts, buy a limit with headroom rather than the minimum a lease demands. The price difference between modest and stronger liability limits is usually small compared with the protection bought. Medical payments cover sits alongside it for small guest injuries regardless of fault.",
        ],
      },
      {
        heading: "What Renters Insurance Does Not Cover",
        paragraphs: [
          "Flood is the big exclusion. Standard renters and homeowners policies generally exclude flood damage, and earthquake is commonly excluded too. Separate flood cover for belongings exists through the National Flood Insurance Program and some private insurers. If your area floods, price it before you need it, noting waiting periods can apply.",
          "Other gaps include damage to your own belongings caused by your children or pets, intentional acts, business liability from home-based work, and wear and tear. Roommates are not automatically covered by your policy unless named. Read exclusions before buying, not after a loss.",
        ],
        bullets: [
          "Flood and often earthquake: separate cover needed",
          "Roommates not named on the policy",
          "Business activity liability from the home",
          "Intentional damage and ordinary wear and tear",
          "High-value items above sub-limits without scheduled cover",
        ],
      },
      {
        heading: "Choosing Limits: Inventory First, Then Quotes",
        paragraphs: [
          "Start with a room-by-room inventory and estimate replacement cost, not what you paid years ago. Most people undercount clothes, kitchen kit and electronics. Then choose replacement cost cover where offered: actual cash value pays depreciated worth, while replacement cost pays toward a new item of like kind, subject to policy terms.",
          "Set the deductible at an amount you could pay tomorrow without borrowing. A higher deductible lowers premium but leaves small claims with you. Compare quotes on identical limits and deductibles, check insurer complaint and financial strength information, and keep the policy and inventory stored outside the home, for example in cloud storage.",
        ],
      },
    ],
    checklist: [
      "Inventory belongings room by room with photos and receipts",
      "Choose property limits from replacement cost, not guesswork",
      "Buy liability headroom above any lease minimum",
      "Check sub-limits and schedule high-value items",
      "Price separate flood cover if your area is at risk",
      "Store the policy and inventory outside the home",
    ],
    faqs: [
      { question: "Does my landlord's insurance cover my belongings?", answer: "No. The landlord policy covers the building and the landlord liability. Your belongings and your liability need your own renters policy." },
      { question: "Does renters insurance cover flood?", answer: "Generally no. Flood is excluded from standard renters policies. Separate flood cover for belongings is available and worth pricing in flood-prone areas." },
      { question: "What is the difference between actual cash value and replacement cost?", answer: "Actual cash value pays depreciated worth at the time of loss. Replacement cost pays toward a new item of like kind, subject to policy terms and limits." },
      { question: "How much liability cover do I need?", answer: "More than the lease minimum if you can. Liability claims and legal defence can be large, and higher limits usually cost relatively little extra." },
      { question: "Are roommates covered by my policy?", answer: "Not automatically. Roommates generally need to be named on the policy or hold their own cover for their belongings and liability." },
    ],
    internalLinks: [
      { label: "Property Insurance hub", href: "/property-insurance/" },
      { label: "Homeowners insurance basics in the United States", href: "/guides/homeowners-insurance-basics-united-states/" },
      { label: "Tenant rights basics in the United Kingdom", href: "/guides/tenant-rights-basics-united-kingdom/" },
    ],
    sources: [
      { label: "National Association of Insurance Commissioners", url: "https://www.naic.org" },
      { label: "Insurance Information Institute", url: "https://www.iii.org" },
    ],
  },
  {
    slug: "what-moves-mortgage-rates",
    title: "What Moves Mortgage Rates: A News Reader's Guide",
    seoTitle: "What Moves Mortgage Rates? Bonds, the Fed and You",
    metaDescription: "The Federal Reserve does not set mortgage rates. Bond yields, mortgage-backed securities, lender pricing and your credit profile do. Here is how to read rate news.",
    categorySlug: "news",
    subcategory: "Mortgage News",
    country: "United States",
    excerpt: "Headlines say rates jumped after a central bank decision, then fall when the opposite happens. The machinery is layered: bond markets set the base, lenders build rate sheets, and your file decides your quote.",
    quickAnswer: "Long-term mortgage rates in the United States are shaped mainly in bond markets, especially the 10-year Treasury yield and mortgage-backed securities, plus a spread for mortgage risk. The Federal Reserve sets an overnight rate and influences expectations, but it does not set your mortgage rate. Your credit, deposit, loan type and term then move your personal quote.",
    readingMinutes: 7,
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    featured: true,
    image: { src: "/images/article-what-moves-mortgage-rates.webp", alt: "Hands reviewing a printed table of mortgage rates by decade with a calculator" },
    sections: [
      {
        heading: "Layer One: The Bond Market Sets the Base",
        paragraphs: [
          "Most mortgages are bundled into mortgage-backed securities and sold to investors, often with guarantees from Fannie Mae, Freddie Mac or Ginnie Mae. The price investors will pay for those securities sets the base for lender rate sheets. When bond prices rise, yields fall and mortgage rates tend to ease. When bond prices fall, rates tend to rise.",
          "The 10-year Treasury yield is the usual benchmark because most borrowers sell or refinance long before a 30-year term ends, so investors treat the loan as roughly a decade-long commitment. Mortgage rates sit above that yield by a spread that pays for prepayment risk, guarantee fees, servicing and lender costs. The spread widens and narrows, which is why mortgage rates do not move in lockstep with Treasuries.",
        ],
        table: {
          headers: ["Layer", "What moves it", "Effect on your quote"],
          rows: [
            ["Treasury yields", "Growth and inflation expectations, investor demand", "Sets the benchmark direction"],
            ["Mortgage-backed securities", "Investor demand, prepayment risk, volatility", "Widens or narrows the spread"],
            ["Guarantee and lender pricing", "Guarantee fees, lender capacity and margin", "Rate sheet differences between lenders"],
            ["Your file", "Credit, deposit, loan type, term, property", "Your personal price within the market"],
          ],
        },
      },
      {
        heading: "Inflation Is the Bond Market's Obsession",
        paragraphs: [
          "A bond investor receives fixed payments. Inflation makes those payments worth less, so when inflation is high or expected to rise, investors demand higher yields and mortgage rates tend to climb. When inflation cools and growth fears rise, money often moves into bonds, yields fall and rates ease.",
          "That is why employment reports, inflation data and central bank speeches move mortgage pricing on the day, sometimes within hours. Markets trade expectations, not only decisions. By the time a widely expected policy move happens, bond prices may already reflect it, and rates can move the other way on the announcement.",
        ],
      },
      {
        heading: "What the Federal Reserve Does and Does Not Do",
        paragraphs: [
          "The Federal Reserve sets a target range for the federal funds rate, an overnight rate banks charge each other. That directly affects short-term borrowing such as credit cards and some home equity lines. It does not set 30-year mortgage rates, which answer to long-term bond markets.",
          "The Fed still matters indirectly. Its decisions, guidance and balance sheet actions shape expectations for inflation, growth and future short rates, and those expectations feed long-term yields. So a Fed cut can coincide with rising mortgage rates if investors expect stronger growth or stickier inflation, and a Fed hold can coincide with falling rates. The headline and your quote live in different markets.",
        ],
      },
      {
        heading: "Layer Two: Your File Decides Where You Land",
        paragraphs: [
          "The market sets the starting point for everyone on a given day. Your quote then depends on credit score tier, deposit size, loan type, term, property type and occupancy, among other factors. Two lenders can quote differently for the same borrower on the same day because their rate sheets, capacity and margins differ.",
          "This is the part you control. Improving credit tier, increasing deposit to the next pricing threshold, choosing a shorter term, or shopping several lenders can move your rate more than a week of market news. Compare quotes on the same day, with the same points and fees, using the Loan Estimate rather than advertised headline rates.",
        ],
        bullets: [
          "Credit score tier and recent credit history",
          "Deposit size and loan-to-value band",
          "Loan type, term and property type",
          "Points paid or lender credits taken",
          "Rate lock period and lender pricing that day",
        ],
      },
      {
        heading: "Reading Rate News Without Being Misled",
        paragraphs: [
          "Ask four questions of any rate headline. Which rate is quoted: a national average, a lender advertisement, or an actual quote with points? Over what period did it move, and from what level? Did bond yields move, or only the spread? And does the story confuse the overnight policy rate with long-term mortgage pricing?",
          "Averages also lag and blend. A weekly national average describes loans already locked by other borrowers with other files. Your decision needs same-day quotes for your file, a clear lock deadline, and a payment you can afford if rates rise while you wait. Floating in hope of a better headline is speculation with your completion date.",
        ],
      },
      {
        heading: "Lock or Float: A Practical Frame",
        paragraphs: [
          "A rate lock fixes your rate for a set period while the loan completes. Floating leaves you exposed to market moves, up and down. The right choice depends on your completion timeline, payment headroom and tolerance for a worse outcome, not on a forecast nobody can guarantee.",
          "If a small rise would break your budget or approval, lock when the quote works. If you have headroom and time, floating is a calculated risk with a hard deadline to lock. Either way, agree the trigger in advance with your lender, in writing, so a volatile news day does not make the decision for you.",
        ],
      },
    ],
    checklist: [
      "Separate the overnight policy rate from long-term mortgage pricing",
      "Watch the 10-year Treasury yield and the mortgage spread",
      "Compare same-day Loan Estimates with identical points and fees",
      "Improve the file factors you control before shopping",
      "Set a lock trigger and deadline in writing with your lender",
      "Budget for the payment if rates rise while you wait",
    ],
    faqs: [
      { question: "Does the Federal Reserve set mortgage rates?", answer: "No. The Fed sets an overnight target rate. Long-term mortgage rates are shaped in bond markets, mainly Treasury yields and mortgage-backed securities, plus lender and borrower pricing." },
      { question: "Why did mortgage rates rise after a Fed cut?", answer: "Because bond investors may expect stronger growth or higher inflation, pushing long-term yields up even as the overnight rate falls. Markets also price expected moves in advance." },
      { question: "What is the mortgage spread?", answer: "The gap between mortgage rates and a benchmark such as the 10-year Treasury yield. It covers prepayment risk, guarantee fees, servicing and lender costs, and it widens and narrows over time." },
      { question: "Why do lenders quote different rates on the same day?", answer: "Each lender builds its own rate sheet from bond prices, guarantee fees, capacity and margin, then prices your credit, deposit, loan type and term." },
      { question: "Should I lock or float my rate?", answer: "Lock if a rise would break your budget or timeline. Float only with payment headroom, time, and a written deadline and trigger agreed with your lender." },
    ],
    internalLinks: [
      { label: "Real Estate News hub", href: "/news/" },
      { label: "Mortgage discount points explained", href: "/guides/mortgage-discount-points-explained/" },
      { label: "How much house can you afford", href: "/guides/how-much-house-can-you-afford/" },
    ],
    sources: [
      { label: "Federal Reserve", url: "https://www.federalreserve.gov" },
      { label: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov" },
    ],
  },
];
