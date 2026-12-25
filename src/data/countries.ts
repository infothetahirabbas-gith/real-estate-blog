export interface Place { name: string; slug: string; region: string }
export interface Country {
  slug: string; name: string; short: string; currencyNote: string;
  intro: string; terminology: string[]; keyTopics: string[];
  regionLabel: string; regionPath: string;
  regions: Place[]; cities: Place[];
}
const p = (name: string, region: string): Place => ({
  name, region,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
});
export const countries: Country[] = [
  {
    slug: "usa", name: "United States", short: "USA",
    currencyNote: "Prices and loans are discussed in US dollars where figures are given as worked examples.",
    intro: "The United States housing system is federal in finance and local in much of its law: mortgage products are broadly national, while property taxes, disclosure rules, landlord and tenant law and closing customs vary by state and sometimes by county. This hub keeps those layers separate, so a guide labelled United States explains the national concept and flags where state rules decide the detail.",
    terminology: ["Realtor and real estate agent", "Escrow and closing", "Down payment", "HOA (homeowners association)", "Property tax assessed by local government"],
    keyTopics: ["First-time home buyer process", "Mortgage pre-approval", "Home inspections and appraisals", "Closing costs", "Homeowners insurance basics"],
    regionLabel: "States", regionPath: "states",
    regions: ["California","New York","Florida","Texas","Washington","Illinois","Massachusetts","Georgia","Colorado","Arizona","Nevada","North Carolina","New Jersey","Pennsylvania"].map((n) => p(n, "United States")),
    cities: [["New York","New York"],["Los Angeles","California"],["Chicago","Illinois"],["Houston","Texas"],["Miami","Florida"],["San Francisco","California"],["Dallas","Texas"],["Austin","Texas"],["Seattle","Washington"],["Boston","Massachusetts"],["Atlanta","Georgia"],["Phoenix","Arizona"],["Denver","Colorado"],["San Diego","California"],["Washington DC","District of Columbia"]].map(([n, r]) => p(n, r)),
  },
  {
    slug: "uk", name: "United Kingdom", short: "UK",
    currencyNote: "Prices and loans are discussed in pounds sterling where figures are given as worked examples.",
    intro: "The United Kingdom has four nations and more than one property law tradition: England and Wales share a system built around freehold and leasehold, conveyancing and Stamp Duty Land Tax, while Scotland and Northern Ireland run their own processes and taxes. This hub labels every guide by nation where it matters and never presents an England rule as a UK-wide rule.",
    terminology: ["Estate agent", "Freehold and leasehold", "Conveyancing", "Stamp Duty Land Tax (England and Northern Ireland)", "EPC (Energy Performance Certificate)", "Council tax"],
    keyTopics: ["Freehold vs leasehold", "Conveyancing explained", "Stamp duty explained", "Buy-to-let basics", "Tenant rights basics", "First-time buyer schemes"],
    regionLabel: "Regions", regionPath: "regions",
    regions: ["England","Scotland","Wales","Northern Ireland"].map((n) => p(n, "United Kingdom")),
    cities: [["London","England"],["Manchester","England"],["Birmingham","England"],["Liverpool","England"],["Leeds","England"],["Bristol","England"],["Edinburgh","Scotland"],["Glasgow","Scotland"],["Nottingham","England"],["Sheffield","England"],["Cardiff","Wales"],["Newcastle","England"],["Oxford","England"],["Cambridge","England"]].map(([n, r]) => p(n, r)),
  },
  {
    slug: "canada", name: "Canada", short: "Canada",
    currencyNote: "Prices and loans are discussed in Canadian dollars where figures are given as worked examples.",
    intro: "Canadian real estate is provincial at its core: land transfer taxes, tenancy rules, property ownership law and much of the transaction process are set province by province, while mortgage qualification rules are federal. This hub separates the federal layer from the provincial layer, so readers in Ontario, British Columbia, Alberta and Quebec can see which rules actually apply to them.",
    terminology: ["Land transfer tax (provincial, plus municipal in Toronto)", "Mortgage stress test and qualification", "Condo and strata", "Closing costs", "Realtor and real estate salesperson"],
    keyTopics: ["Mortgage qualification in Canada", "Land transfer tax explained", "Provincial rental rules", "Condo ownership costs", "First-time buyer programmes"],
    regionLabel: "Provinces", regionPath: "provinces",
    regions: ["Ontario","British Columbia","Alberta","Quebec"].map((n) => p(n, "Canada")),
    cities: [["Toronto","Ontario"],["Vancouver","British Columbia"],["Montreal","Quebec"],["Calgary","Alberta"],["Ottawa","Ontario"],["Edmonton","Alberta"],["Winnipeg","Manitoba"],["Halifax","Nova Scotia"],["Quebec City","Quebec"],["Mississauga","Ontario"]].map(([n, r]) => p(n, r)),
  },
  {
    slug: "australia", name: "Australia", short: "Australia",
    currencyNote: "Prices and loans are discussed in Australian dollars where figures are given as worked examples.",
    intro: "Australian property law is state and territory law: stamp duty, land tax, rental regulation, first home owner grants and conveyancing practice differ between New South Wales, Victoria, Queensland, Western Australia and the other states and territories, while home loan regulation is national. This hub labels the jurisdiction on every guide and treats state differences as the main story, not a footnote.",
    terminology: ["Stamp duty (state based)", "Home loan", "Negative gearing", "Land tax (state based)", "First Home Owner Grant", "Strata and body corporate"],
    keyTopics: ["Stamp duty explained", "First Home Owner Grants", "Home loan basics", "Negative gearing explained", "Foreign ownership rules", "State rental regulations"],
    regionLabel: "States and Territories", regionPath: "states",
    regions: ["New South Wales","Victoria","Queensland","Western Australia","South Australia","Tasmania","Australian Capital Territory","Northern Territory"].map((n) => p(n, "Australia")),
    cities: [["Sydney","New South Wales"],["Melbourne","Victoria"],["Brisbane","Queensland"],["Perth","Western Australia"],["Adelaide","South Australia"],["Canberra","Australian Capital Territory"],["Gold Coast","Queensland"],["Newcastle","New South Wales"],["Hobart","Tasmania"],["Darwin","Northern Territory"]].map(([n, r]) => p(n, r)),
  },
];
export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);
