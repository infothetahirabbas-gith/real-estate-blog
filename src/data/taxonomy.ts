export interface Subcategory { name: string; slug: string }
export interface Category { slug: string; name: string; intro: string; color: string; subcategories: Subcategory[] }
export const categories: Category[] = [
  {
    "slug": "buying",
    "name": "Buying Property",
    "intro": "Buying a home is usually the largest purchase a household makes, so preparation matters more than speed. This hub explains the full buying journey in plain language: budgeting, pre-approval, inspections, appraisals, negotiation and closing, with jurisdiction labels wherever rules differ between the United States, United Kingdom, Canada and Australia.",
    "color": "#b45309",
    "subcategories": [
      {
        "name": "First-Time Home Buyers",
        "slug": "first-time-home-buyers"
      },
      {
        "name": "Home Buying Process",
        "slug": "home-buying-process"
      },
      {
        "name": "Buying a House",
        "slug": "buying-a-house"
      },
      {
        "name": "Buying an Apartment",
        "slug": "buying-an-apartment"
      },
      {
        "name": "Buying a Condo",
        "slug": "buying-a-condo"
      },
      {
        "name": "Buying Land",
        "slug": "buying-land"
      },
      {
        "name": "Buying New Construction",
        "slug": "buying-new-construction"
      },
      {
        "name": "Buying Property Abroad",
        "slug": "buying-property-abroad"
      },
      {
        "name": "Buying Investment Property",
        "slug": "buying-investment-property"
      },
      {
        "name": "Home Inspections",
        "slug": "home-inspections"
      },
      {
        "name": "Property Appraisals",
        "slug": "property-appraisals"
      },
      {
        "name": "Buyer Due Diligence",
        "slug": "buyer-due-diligence"
      },
      {
        "name": "Down Payments",
        "slug": "down-payments"
      },
      {
        "name": "Closing Costs",
        "slug": "closing-costs"
      },
      {
        "name": "Buyer Negotiations",
        "slug": "buyer-negotiations"
      },
      {
        "name": "Buyer Checklists",
        "slug": "buyer-checklists"
      }
    ]
  },
  {
    "slug": "selling",
    "name": "Selling Property",
    "intro": "Selling well is a project, not an event. These guides cover valuation, preparation, staging, photography, agent selection, selling costs and settlement, so sellers can judge offers on net proceeds and certainty rather than headline price alone.",
    "color": "#0f766e",
    "subcategories": [
      {
        "name": "Selling a House",
        "slug": "selling-a-house"
      },
      {
        "name": "Selling an Apartment",
        "slug": "selling-an-apartment"
      },
      {
        "name": "Selling a Condo",
        "slug": "selling-a-condo"
      },
      {
        "name": "Selling Land",
        "slug": "selling-land"
      },
      {
        "name": "Preparing a Home for Sale",
        "slug": "preparing-a-home-for-sale"
      },
      {
        "name": "Home Staging",
        "slug": "home-staging"
      },
      {
        "name": "Property Valuation",
        "slug": "property-valuation"
      },
      {
        "name": "Selling Costs",
        "slug": "selling-costs"
      },
      {
        "name": "Selling Without an Agent",
        "slug": "selling-without-an-agent"
      },
      {
        "name": "Choosing an Estate Agent or Realtor",
        "slug": "choosing-an-estate-agent-or-realtor"
      },
      {
        "name": "Property Photography",
        "slug": "property-photography"
      },
      {
        "name": "Selling Inherited Property",
        "slug": "selling-inherited-property"
      },
      {
        "name": "Selling Investment Property",
        "slug": "selling-investment-property"
      },
      {
        "name": "Closing and Settlement",
        "slug": "closing-and-settlement"
      }
    ]
  },
  {
    "slug": "renting",
    "name": "Renting and Leasing",
    "intro": "Renting suits many households and life stages, but the contract still deserves the same care as a purchase. Here tenants and landlords find clear explanations of agreements, deposits, rights, inspections, rent increases and affordability, labelled by country because tenancy law is local.",
    "color": "#1d4ed8",
    "subcategories": [
      {
        "name": "Renting a House",
        "slug": "renting-a-house"
      },
      {
        "name": "Renting an Apartment",
        "slug": "renting-an-apartment"
      },
      {
        "name": "Finding Rental Properties",
        "slug": "finding-rental-properties"
      },
      {
        "name": "Tenant Rights",
        "slug": "tenant-rights"
      },
      {
        "name": "Landlord Rights",
        "slug": "landlord-rights"
      },
      {
        "name": "Rental Agreements",
        "slug": "rental-agreements"
      },
      {
        "name": "Lease Agreements",
        "slug": "lease-agreements"
      },
      {
        "name": "Rental Applications",
        "slug": "rental-applications"
      },
      {
        "name": "Security Deposits",
        "slug": "security-deposits"
      },
      {
        "name": "Rent Increases",
        "slug": "rent-increases"
      },
      {
        "name": "Rental Inspections",
        "slug": "rental-inspections"
      },
      {
        "name": "Evictions",
        "slug": "evictions"
      },
      {
        "name": "Short-Term Rentals",
        "slug": "short-term-rentals"
      },
      {
        "name": "Long-Term Rentals",
        "slug": "long-term-rentals"
      },
      {
        "name": "Renting vs Buying",
        "slug": "renting-vs-buying"
      },
      {
        "name": "Rental Affordability",
        "slug": "rental-affordability"
      }
    ]
  },
  {
    "slug": "investing",
    "name": "Real Estate Investing",
    "intro": "Property investment rewards arithmetic and patience, not hype. This section teaches yield, cash flow, leverage, risk and portfolio thinking, from a first rental to REITs and crowdfunding, without promising returns or repeating unverified market claims.",
    "color": "#7c2d12",
    "subcategories": [
      {
        "name": "Beginner Investing",
        "slug": "beginner-investing"
      },
      {
        "name": "Residential Property Investment",
        "slug": "residential-property-investment"
      },
      {
        "name": "Commercial Property Investment",
        "slug": "commercial-property-investment"
      },
      {
        "name": "Rental Property Investment",
        "slug": "rental-property-investment"
      },
      {
        "name": "Buy-to-Let",
        "slug": "buy-to-let"
      },
      {
        "name": "Real Estate Investment Trusts",
        "slug": "real-estate-investment-trusts"
      },
      {
        "name": "Real Estate Crowdfunding",
        "slug": "real-estate-crowdfunding"
      },
      {
        "name": "Property Flipping",
        "slug": "property-flipping"
      },
      {
        "name": "House Hacking",
        "slug": "house-hacking"
      },
      {
        "name": "Multifamily Investing",
        "slug": "multifamily-investing"
      },
      {
        "name": "Passive Property Income",
        "slug": "passive-property-income"
      },
      {
        "name": "Investment Strategies",
        "slug": "investment-strategies"
      },
      {
        "name": "Property Portfolio Management",
        "slug": "property-portfolio-management"
      },
      {
        "name": "Investment Risk",
        "slug": "investment-risk"
      },
      {
        "name": "Real Estate ROI",
        "slug": "real-estate-roi"
      },
      {
        "name": "Capital Appreciation",
        "slug": "capital-appreciation"
      },
      {
        "name": "International Property Investment",
        "slug": "international-property-investment"
      }
    ]
  },
  {
    "slug": "mortgages",
    "name": "Mortgages and Financing",
    "intro": "A mortgage is a long contract with a price that changes over time. These guides explain mortgage types, eligibility, pre-approval, loan-to-value, refinancing and repayment strategy, so borrowers can compare total cost rather than a single headline rate.",
    "color": "#155e75",
    "subcategories": [
      {
        "name": "Mortgage Basics",
        "slug": "mortgage-basics"
      },
      {
        "name": "Mortgage Types",
        "slug": "mortgage-types"
      },
      {
        "name": "Fixed-Rate Mortgages",
        "slug": "fixed-rate-mortgages"
      },
      {
        "name": "Variable-Rate Mortgages",
        "slug": "variable-rate-mortgages"
      },
      {
        "name": "Mortgage Eligibility",
        "slug": "mortgage-eligibility"
      },
      {
        "name": "Mortgage Applications",
        "slug": "mortgage-applications"
      },
      {
        "name": "Mortgage Rates",
        "slug": "mortgage-rates"
      },
      {
        "name": "Mortgage Pre-Approval",
        "slug": "mortgage-pre-approval"
      },
      {
        "name": "Refinancing and Remortgaging",
        "slug": "refinancing-and-remortgaging"
      },
      {
        "name": "Down Payments",
        "slug": "down-payments"
      },
      {
        "name": "First-Time Buyer Mortgages",
        "slug": "first-time-buyer-mortgages"
      },
      {
        "name": "Mortgage Insurance",
        "slug": "mortgage-insurance"
      },
      {
        "name": "Home Equity",
        "slug": "home-equity"
      },
      {
        "name": "Loan-to-Value",
        "slug": "loan-to-value"
      },
      {
        "name": "Interest Rates",
        "slug": "interest-rates"
      },
      {
        "name": "Mortgage Repayment Strategies",
        "slug": "mortgage-repayment-strategies"
      }
    ]
  },
  {
    "slug": "property-management",
    "name": "Property Management",
    "intro": "Good management protects both income and the building itself. Landlords and managers will find practical systems for tenant care, maintenance planning, rent collection, inspections, fees and software, for single homes and multi-property portfolios.",
    "color": "#365314",
    "subcategories": [
      {
        "name": "Landlord Management",
        "slug": "landlord-management"
      },
      {
        "name": "Tenant Management",
        "slug": "tenant-management"
      },
      {
        "name": "Property Maintenance",
        "slug": "property-maintenance"
      },
      {
        "name": "Property Management Software",
        "slug": "property-management-software"
      },
      {
        "name": "Management Fees",
        "slug": "management-fees"
      },
      {
        "name": "Property Inspections",
        "slug": "property-inspections"
      },
      {
        "name": "Rent Collection",
        "slug": "rent-collection"
      },
      {
        "name": "Maintenance Planning",
        "slug": "maintenance-planning"
      },
      {
        "name": "Management Companies",
        "slug": "management-companies"
      },
      {
        "name": "Property Management Agreements",
        "slug": "property-management-agreements"
      },
      {
        "name": "Multi-Property Management",
        "slug": "multi-property-management"
      },
      {
        "name": "Vacation Rental Management",
        "slug": "vacation-rental-management"
      }
    ]
  },
  {
    "slug": "commercial-real-estate",
    "name": "Commercial Real Estate",
    "intro": "Offices, retail, industrial and mixed-use property follow different lease and valuation logic from homes. This hub explains commercial leasing, investment, finance and management for readers moving beyond residential property.",
    "color": "#334155",
    "subcategories": [
      {
        "name": "Office Properties",
        "slug": "office-properties"
      },
      {
        "name": "Retail Properties",
        "slug": "retail-properties"
      },
      {
        "name": "Industrial Properties",
        "slug": "industrial-properties"
      },
      {
        "name": "Warehouses",
        "slug": "warehouses"
      },
      {
        "name": "Commercial Leasing",
        "slug": "commercial-leasing"
      },
      {
        "name": "Commercial Investment",
        "slug": "commercial-investment"
      },
      {
        "name": "Commercial Mortgages",
        "slug": "commercial-mortgages"
      },
      {
        "name": "Commercial Valuation",
        "slug": "commercial-valuation"
      },
      {
        "name": "Mixed-Use Developments",
        "slug": "mixed-use-developments"
      },
      {
        "name": "Hospitality Real Estate",
        "slug": "hospitality-real-estate"
      },
      {
        "name": "Commercial Management",
        "slug": "commercial-management"
      },
      {
        "name": "Commercial Market Trends",
        "slug": "commercial-market-trends"
      }
    ]
  },
  {
    "slug": "residential-real-estate",
    "name": "Residential Real Estate",
    "intro": "From single-family homes to condominiums, student housing and waterfront property, each residential type carries different ownership rights, costs and resale dynamics. Compare property types here before you compare listings.",
    "color": "#9a3412",
    "subcategories": [
      {
        "name": "Single-Family Homes",
        "slug": "single-family-homes"
      },
      {
        "name": "Multifamily Homes",
        "slug": "multifamily-homes"
      },
      {
        "name": "Condominiums",
        "slug": "condominiums"
      },
      {
        "name": "Apartments",
        "slug": "apartments"
      },
      {
        "name": "Townhouses",
        "slug": "townhouses"
      },
      {
        "name": "Luxury Homes",
        "slug": "luxury-homes"
      },
      {
        "name": "New Developments",
        "slug": "new-developments"
      },
      {
        "name": "Manufactured Homes",
        "slug": "manufactured-homes"
      },
      {
        "name": "Student Housing",
        "slug": "student-housing"
      },
      {
        "name": "Senior Living",
        "slug": "senior-living"
      },
      {
        "name": "Vacation Homes",
        "slug": "vacation-homes"
      },
      {
        "name": "Waterfront Properties",
        "slug": "waterfront-properties"
      }
    ]
  },
  {
    "slug": "market-insights",
    "name": "Market Insights",
    "intro": "Housing data is easy to quote and easy to misuse. Market Insights explains how to read price, rent, supply and affordability indicators, what forecasts can and cannot tell you, and why every figure needs a source, a date and a geography.",
    "color": "#0e7490",
    "subcategories": [
      {
        "name": "Housing Market Trends",
        "slug": "housing-market-trends"
      },
      {
        "name": "Property Market Forecasts",
        "slug": "property-market-forecasts"
      },
      {
        "name": "Housing Market Reports",
        "slug": "housing-market-reports"
      },
      {
        "name": "House Price Trends",
        "slug": "house-price-trends"
      },
      {
        "name": "Rental Market Trends",
        "slug": "rental-market-trends"
      },
      {
        "name": "Interest Rate Impact",
        "slug": "interest-rate-impact"
      },
      {
        "name": "Housing Affordability",
        "slug": "housing-affordability"
      },
      {
        "name": "Property Demand",
        "slug": "property-demand"
      },
      {
        "name": "Supply and Demand",
        "slug": "supply-and-demand"
      },
      {
        "name": "Regional Market Analysis",
        "slug": "regional-market-analysis"
      },
      {
        "name": "Real Estate Statistics",
        "slug": "real-estate-statistics"
      },
      {
        "name": "Economic Indicators",
        "slug": "economic-indicators"
      },
      {
        "name": "Housing Policy",
        "slug": "housing-policy"
      }
    ]
  },
  {
    "slug": "property-law",
    "name": "Property Law",
    "intro": "Ownership, contracts, zoning, disclosure and disputes decide what a property purchase really gives you. These educational guides explain the legal concepts in plain language and point readers to qualified local advice for their own transaction.",
    "color": "#581c87",
    "subcategories": [
      {
        "name": "Ownership Laws",
        "slug": "ownership-laws"
      },
      {
        "name": "Landlord and Tenant Laws",
        "slug": "landlord-and-tenant-laws"
      },
      {
        "name": "Property Contracts",
        "slug": "property-contracts"
      },
      {
        "name": "Real Estate Regulations",
        "slug": "real-estate-regulations"
      },
      {
        "name": "Property Disclosure",
        "slug": "property-disclosure"
      },
      {
        "name": "Zoning Regulations",
        "slug": "zoning-regulations"
      },
      {
        "name": "Planning Permissions",
        "slug": "planning-permissions"
      },
      {
        "name": "Property Boundaries",
        "slug": "property-boundaries"
      },
      {
        "name": "Conveyancing",
        "slug": "conveyancing"
      },
      {
        "name": "Leasehold and Freehold",
        "slug": "leasehold-and-freehold"
      },
      {
        "name": "Property Disputes",
        "slug": "property-disputes"
      },
      {
        "name": "Inheritance and Property",
        "slug": "inheritance-and-property"
      },
      {
        "name": "Property Title",
        "slug": "property-title"
      },
      {
        "name": "Building Regulations",
        "slug": "building-regulations"
      }
    ]
  },
  {
    "slug": "property-taxes",
    "name": "Property Taxes",
    "intro": "Property taxes differ sharply by country, state and province, and the same words can mean different charges. This hub explains the concepts, from stamp duty and land transfer tax to capital gains and rental income tax, always labelled by jurisdiction and never with invented rates.",
    "color": "#854d0e",
    "subcategories": [
      {
        "name": "Property Tax Basics",
        "slug": "property-tax-basics"
      },
      {
        "name": "Capital Gains Tax",
        "slug": "capital-gains-tax"
      },
      {
        "name": "Stamp Duty",
        "slug": "stamp-duty"
      },
      {
        "name": "Land Transfer Tax",
        "slug": "land-transfer-tax"
      },
      {
        "name": "Rental Income Tax",
        "slug": "rental-income-tax"
      },
      {
        "name": "Property Tax Deductions",
        "slug": "property-tax-deductions"
      },
      {
        "name": "Tax Benefits for Investors",
        "slug": "tax-benefits-for-investors"
      },
      {
        "name": "Inheritance and Property Tax",
        "slug": "inheritance-and-property-tax"
      },
      {
        "name": "Tax Calculators",
        "slug": "tax-calculators"
      },
      {
        "name": "Tax Planning",
        "slug": "tax-planning"
      },
      {
        "name": "Non-Resident Property Tax",
        "slug": "non-resident-property-tax"
      }
    ]
  },
  {
    "slug": "home-improvement",
    "name": "Home Improvement",
    "intro": "Renovation budgets fail on scope, sequencing and surprises, rarely on paint colour. Practical guides here cover kitchens, bathrooms, roofing, flooring, extensions, energy efficiency and maintenance, with cost planning methods instead of invented price promises.",
    "color": "#166534",
    "subcategories": [
      {
        "name": "Home Renovation",
        "slug": "home-renovation"
      },
      {
        "name": "Kitchen Renovation",
        "slug": "kitchen-renovation"
      },
      {
        "name": "Bathroom Renovation",
        "slug": "bathroom-renovation"
      },
      {
        "name": "Flooring",
        "slug": "flooring"
      },
      {
        "name": "Roofing",
        "slug": "roofing"
      },
      {
        "name": "Painting",
        "slug": "painting"
      },
      {
        "name": "Home Extensions",
        "slug": "home-extensions"
      },
      {
        "name": "Interior Design",
        "slug": "interior-design"
      },
      {
        "name": "Landscaping",
        "slug": "landscaping"
      },
      {
        "name": "Energy Efficiency",
        "slug": "energy-efficiency"
      },
      {
        "name": "Home Repairs",
        "slug": "home-repairs"
      },
      {
        "name": "Renovation Costs",
        "slug": "renovation-costs"
      },
      {
        "name": "DIY Projects",
        "slug": "diy-projects"
      },
      {
        "name": "Home Maintenance",
        "slug": "home-maintenance"
      }
    ]
  },
  {
    "slug": "home-design",
    "name": "Home Design and Architecture",
    "intro": "Design shapes how a home feels, functions and ages. Explore modern, sustainable, smart and small-space design, interior and exterior ideas, layouts and outdoor living, with attention to light, storage and everyday use.",
    "color": "#be185d",
    "subcategories": [
      {
        "name": "Modern Home Design",
        "slug": "modern-home-design"
      },
      {
        "name": "Interior Design",
        "slug": "interior-design"
      },
      {
        "name": "Exterior Design",
        "slug": "exterior-design"
      },
      {
        "name": "Architecture",
        "slug": "architecture"
      },
      {
        "name": "Sustainable Homes",
        "slug": "sustainable-homes"
      },
      {
        "name": "Smart Homes",
        "slug": "smart-homes"
      },
      {
        "name": "Minimalist Homes",
        "slug": "minimalist-homes"
      },
      {
        "name": "Luxury Interiors",
        "slug": "luxury-interiors"
      },
      {
        "name": "Small Space Design",
        "slug": "small-space-design"
      },
      {
        "name": "Home Layouts",
        "slug": "home-layouts"
      },
      {
        "name": "Home Decor",
        "slug": "home-decor"
      },
      {
        "name": "Outdoor Living",
        "slug": "outdoor-living"
      }
    ]
  },
  {
    "slug": "real-estate-technology",
    "name": "Real Estate Technology",
    "intro": "PropTech is changing search, valuation, management and marketing. This section separates genuinely useful tools, from virtual tours to CRM and analytics, from automation claims that deserve scepticism.",
    "color": "#0369a1",
    "subcategories": [
      {
        "name": "PropTech",
        "slug": "proptech"
      },
      {
        "name": "Real Estate Software",
        "slug": "real-estate-software"
      },
      {
        "name": "Virtual Property Tours",
        "slug": "virtual-property-tours"
      },
      {
        "name": "AI in Real Estate",
        "slug": "ai-in-real-estate"
      },
      {
        "name": "Real Estate CRM",
        "slug": "real-estate-crm"
      },
      {
        "name": "Property Data Analytics",
        "slug": "property-data-analytics"
      },
      {
        "name": "Smart Property Technology",
        "slug": "smart-property-technology"
      },
      {
        "name": "Digital Property Marketing",
        "slug": "digital-property-marketing"
      },
      {
        "name": "Real Estate Automation",
        "slug": "real-estate-automation"
      },
      {
        "name": "Real Estate AI Tools",
        "slug": "real-estate-ai-tools"
      }
    ]
  },
  {
    "slug": "real-estate-careers",
    "name": "Real Estate Careers",
    "intro": "Agency, appraisal, management and development careers each have their own licensing and skills path, and requirements vary by jurisdiction. Start here to understand the roles, qualifications and business realities before committing to a course.",
    "color": "#a16207",
    "subcategories": [
      {
        "name": "Becoming a Real Estate Agent",
        "slug": "becoming-a-real-estate-agent"
      },
      {
        "name": "Licensing",
        "slug": "licensing"
      },
      {
        "name": "Real Estate Courses",
        "slug": "real-estate-courses"
      },
      {
        "name": "Certifications",
        "slug": "certifications"
      },
      {
        "name": "Real Estate Careers",
        "slug": "real-estate-careers"
      },
      {
        "name": "Property Appraiser Careers",
        "slug": "property-appraiser-careers"
      },
      {
        "name": "Property Management Careers",
        "slug": "property-management-careers"
      },
      {
        "name": "Real Estate Skills",
        "slug": "real-estate-skills"
      },
      {
        "name": "Real Estate Business",
        "slug": "real-estate-business"
      },
      {
        "name": "Professional Development",
        "slug": "professional-development"
      }
    ]
  },
  {
    "slug": "luxury-real-estate",
    "name": "Luxury Real Estate",
    "intro": "At the top of the market, privacy, provenance, architecture and location carry unusual weight, and so do running costs. Luxury coverage here looks past photography to ownership substance: penthouses, waterfront estates and high-end interiors.",
    "color": "#713f12",
    "subcategories": [
      {
        "name": "Luxury Homes",
        "slug": "luxury-homes"
      },
      {
        "name": "Luxury Apartments",
        "slug": "luxury-apartments"
      },
      {
        "name": "Penthouses",
        "slug": "penthouses"
      },
      {
        "name": "Luxury Property Investment",
        "slug": "luxury-property-investment"
      },
      {
        "name": "Waterfront Estates",
        "slug": "waterfront-estates"
      },
      {
        "name": "Luxury Architecture",
        "slug": "luxury-architecture"
      },
      {
        "name": "Luxury Property Markets",
        "slug": "luxury-property-markets"
      },
      {
        "name": "High-End Interior Design",
        "slug": "high-end-interior-design"
      }
    ]
  },
  {
    "slug": "property-development",
    "name": "Property Development",
    "intro": "Development turns land, planning consent, finance and construction into finished buildings, and feasibility decides whether it should happen at all. These guides explain land development, costs, finance and project management step by step.",
    "color": "#7f1d1d",
    "subcategories": [
      {
        "name": "Land Development",
        "slug": "land-development"
      },
      {
        "name": "Residential Development",
        "slug": "residential-development"
      },
      {
        "name": "Commercial Development",
        "slug": "commercial-development"
      },
      {
        "name": "Real Estate Construction",
        "slug": "real-estate-construction"
      },
      {
        "name": "Development Feasibility",
        "slug": "development-feasibility"
      },
      {
        "name": "Planning and Zoning",
        "slug": "planning-and-zoning"
      },
      {
        "name": "Development Finance",
        "slug": "development-finance"
      },
      {
        "name": "Construction Costs",
        "slug": "construction-costs"
      },
      {
        "name": "Sustainable Development",
        "slug": "sustainable-development"
      },
      {
        "name": "Project Management",
        "slug": "project-management"
      }
    ]
  },
  {
    "slug": "vacation-rentals",
    "name": "Vacation Rentals",
    "intro": "Short-term rentals blend hospitality with property ownership, and local rules decide where they are allowed at all. Learn how holiday lets work, what management involves, and which regulations to check before buying for rental income.",
    "color": "#0f766e",
    "subcategories": [
      {
        "name": "Airbnb Property Investment",
        "slug": "airbnb-property-investment"
      },
      {
        "name": "Holiday Homes",
        "slug": "holiday-homes"
      },
      {
        "name": "Vacation Rental Management",
        "slug": "vacation-rental-management"
      },
      {
        "name": "Short-Term Rental Laws",
        "slug": "short-term-rental-laws"
      },
      {
        "name": "Vacation Rental Income",
        "slug": "vacation-rental-income"
      },
      {
        "name": "Furnished Rentals",
        "slug": "furnished-rentals"
      },
      {
        "name": "Holiday Let Management",
        "slug": "holiday-let-management"
      },
      {
        "name": "Short-Term Rental Regulations",
        "slug": "short-term-rental-regulations"
      }
    ]
  },
  {
    "slug": "property-insurance",
    "name": "Property Insurance",
    "intro": "Insurance is the quiet line in every property budget until the day it matters most. Understand homeowners, landlord, renters, building, contents and flood cover, what drives cost, and how claims work, labelled by country.",
    "color": "#1e40af",
    "subcategories": [
      {
        "name": "Homeowners Insurance",
        "slug": "homeowners-insurance"
      },
      {
        "name": "Landlord Insurance",
        "slug": "landlord-insurance"
      },
      {
        "name": "Renters Insurance",
        "slug": "renters-insurance"
      },
      {
        "name": "Building Insurance",
        "slug": "building-insurance"
      },
      {
        "name": "Contents Insurance",
        "slug": "contents-insurance"
      },
      {
        "name": "Flood Insurance",
        "slug": "flood-insurance"
      },
      {
        "name": "Property Insurance Costs",
        "slug": "property-insurance-costs"
      },
      {
        "name": "Commercial Property Insurance",
        "slug": "commercial-property-insurance"
      },
      {
        "name": "Insurance Claims",
        "slug": "insurance-claims"
      },
      {
        "name": "Property Risk Protection",
        "slug": "property-risk-protection"
      }
    ]
  },
  {
    "slug": "news",
    "name": "Real Estate News",
    "intro": "Property news moves fast and context moves slower. Our news hub organises coverage by country and theme, housing policy, mortgages, investment, commercial property and technology, and explains how to judge a headline before acting on it.",
    "color": "#991b1b",
    "subcategories": [
      {
        "name": "USA Real Estate News",
        "slug": "usa-real-estate-news"
      },
      {
        "name": "UK Property News",
        "slug": "uk-property-news"
      },
      {
        "name": "Canada Real Estate News",
        "slug": "canada-real-estate-news"
      },
      {
        "name": "Australia Property News",
        "slug": "australia-property-news"
      },
      {
        "name": "Housing Policy News",
        "slug": "housing-policy-news"
      },
      {
        "name": "Mortgage News",
        "slug": "mortgage-news"
      },
      {
        "name": "Investment News",
        "slug": "investment-news"
      },
      {
        "name": "Commercial Property News",
        "slug": "commercial-property-news"
      },
      {
        "name": "Industry News",
        "slug": "industry-news"
      },
      {
        "name": "Real Estate Technology News",
        "slug": "real-estate-technology-news"
      }
    ]
  }
];
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const navItems = [
  { label: "Home", href: "/", categorySlug: "" },
  { label: "Buying", href: "/buying/", categorySlug: "buying" },
  { label: "Selling", href: "/selling/", categorySlug: "selling" },
  { label: "Renting", href: "/renting/", categorySlug: "renting" },
  { label: "Investing", href: "/investing/", categorySlug: "investing" },
  { label: "Mortgages", href: "/mortgages/", categorySlug: "mortgages" },
  { label: "Property Types", href: "/residential-real-estate/", categorySlug: "residential-real-estate" },
  { label: "Property Management", href: "/property-management/", categorySlug: "property-management" },
  { label: "Market Insights", href: "/market-insights/", categorySlug: "market-insights" },
  { label: "News", href: "/news/", categorySlug: "news" },
  { label: "Resources", href: "/resources/", categorySlug: "" },
];
