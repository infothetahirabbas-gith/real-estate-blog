export interface CorePage { slug: string; title: string; description: string; body: { heading: string; paragraphs: string[] }[] }
const P = (slug: string, title: string, description: string, body: [string, string[]][]): CorePage =>
  ({ slug, title, description, body: body.map(([heading, paragraphs]) => ({ heading, paragraphs })) });
export const corePages: CorePage[] = [
  P("about", "About Us", "What this publication is, who it serves and how it works.", [
    ["A knowledge platform, not a listings site", ["We publish educational real estate content for buyers, sellers, renters, landlords, investors and professionals across the United States, United Kingdom, Canada and Australia. We do not sell property, arrange mortgages or process transactions, and nothing here is financial, legal or tax advice for your situation."]],
    ["How we work", ["Every guide is labelled by jurisdiction where rules differ. Figures are either sourced, dated and attributed, or clearly shown as worked examples with round numbers. We do not invent statistics, author credentials, testimonials or market forecasts."]],
    ["Working title", ["The publication is being built under a working title while the final brand name is confirmed by the publisher. The editorial standards on this site apply from day one, whatever the masthead becomes."]],
  ]),
  P("advertise", "Advertise With Us", "Advertising and partnership options, with editorial independence protected.", [
    ["Options", ["Display advertising, clearly labelled sponsored content, newsletter sponsorship and research partnerships are planned as the audience grows. Sponsored material is always labelled, and advertisers never approve editorial conclusions."]],
    ["Enquiries", ["Use the contact page with the subject line Advertising. We reply with current formats and rates only when they genuinely exist; we do not sell placements we cannot deliver."]],
  ]),
  P("write-for-us", "Write for Us", "Contributor guidelines for real estate writers and practitioners.", [
    ["What we publish", ["Original, practical, jurisdiction-labelled guides that help a reader make a better decision. We do not publish rewritten competitor articles, keyword-stuffed posts or promotional copy dressed as advice."]],
    ["Standards", ["Cite official or primary sources for legal, tax and mortgage claims. State your real experience and qualifications; profiles are published only with verified details. Disclose conflicts of interest."]],
    ["Pitching", ["Send a short pitch through the contact page: topic, country, reader, and why you are qualified to write it."]],
  ]),
  P("editorial-policy", "Editorial Policy", "Our editorial standards, independence and content update policy.", [
    ["Independence", ["Editorial decisions are made for readers. Commercial relationships, including advertising and affiliate links where present, are disclosed and never determine conclusions."]],
    ["Accuracy", ["Legal, tax, mortgage and insurance content is educational, jurisdiction-labelled and checked against official sources at publication. Articles carry published and updated dates."]],
    ["Updates", ["Guides are reviewed when rules change or readers report problems. Material changes update the article date; corrections follow the corrections policy."]],
  ]),
  P("fact-checking-policy", "Fact-Checking Policy", "How claims, figures and sources are verified before publication.", [
    ["Sources", ["We prefer official government, regulator and primary data sources. Every statistic needs a source, a date and a geography, or it does not publish."]],
    ["Worked examples", ["Calculator and guide examples use round illustrative numbers, labelled as examples, never presented as current market rates or official tax bands."]],
  ]),
  P("corrections-policy", "Corrections Policy", "How to report an error and how corrections are handled.", [
    ["Reporting", ["Tell us through the contact page which page and which claim is wrong, with a source if you have one."]],
    ["Handling", ["Verified errors are corrected promptly, the updated date changes, and significant corrections are noted on the article."]],
  ]),
  P("review-policy", "Review Policy", "How products, services and tools are reviewed, and how affiliate relationships are disclosed.", [
    ["Method", ["Reviews state their criteria and limitations. We do not publish fake ratings, invented test results or paid rankings presented as independent."]],
    ["Disclosure", ["Affiliate and sponsored relationships are disclosed on the page where they appear."]],
  ]),
  P("authors", "Authors and Contributors", "Transparent authorship: who writes here and how bylines work.", [
    ["Editorial byline", ["Guides currently carry a transparent editorial byline rather than invented author personas. We do not fabricate names, photographs, qualifications or expert endorsements."]],
    ["Contributor profiles", ["As verified contributors join, each profile will show real experience, areas of expertise and published articles. Reviewer profiles will show real credentials and review responsibilities."]],
    ["Write for us", ["Practitioners with verifiable experience can pitch through the write for us page."]],
  ]),
  P("privacy-policy", "Privacy Policy", "What data we collect, why, and your rights.", [
    ["What we collect", ["Newsletter email addresses with consent records, contact form messages, and standard server logs. Analytics, when connected, will be listed here with its provider before it runs."]],
    ["Your rights", ["You can unsubscribe from email at any time and request access to or deletion of your data through the contact page. Applicable law depends on your country: GDPR and UK GDPR, US state privacy laws, Canadian privacy legislation and the Australian Privacy Act are the frameworks we design for."]],
    ["Sharing", ["We do not sell personal data. Processors are used only to operate the site and email."]],
  ]),
  P("terms", "Terms and Conditions", "Terms for using this website and its educational content.", [
    ["Educational use", ["Content is general educational information, not financial, legal, tax or investment advice. Property decisions should use qualified local professionals and official sources."]],
    ["Acceptable use", ["Do not misuse the site, attempt unauthorised access, or republish content as your own."]],
    ["Liability", ["We work for accuracy but cannot guarantee that every rule summary fits your circumstances or stays current after publication. Check the updated date and official source."]],
  ]),
  P("cookie-policy", "Cookie Policy", "Cookies and similar technologies used on this site.", [
    ["Essential cookies", ["The admin area uses a session cookie for signed-in editors. Country preference is stored in your browser."]],
    ["Analytics and advertising", ["No analytics or advertising cookies run until those integrations are connected and listed here with consent controls where required."]],
  ]),
  P("disclaimer", "Disclaimer", "Important limitations on the information published here.", [
    ["Not advice", ["Nothing on this site is financial, legal, tax, insurance or investment advice, a valuation, or an offer to buy, sell or lend."]],
    ["Jurisdiction", ["Rules differ by country, state, province and municipality, and change over time. The jurisdiction label on each guide shows its scope; verify current rules with official sources."]],
    ["Examples", ["Worked examples and calculator outputs are estimates from numbers you enter. They may not reflect your circumstances, lender criteria or official tax bands."]],
  ]),
  P("accessibility", "Accessibility Statement", "Our accessibility approach and how to report barriers.", [
    ["Approach", ["We build towards WCAG 2.2 AA: semantic HTML, keyboard navigation, visible focus, labelled forms, sufficient contrast and reduced-motion support."]],
    ["Feedback", ["If any page is hard to use with assistive technology, tell us through the contact page and we will prioritise a fix."]],
  ]),
  P("newsletter", "Newsletter", "Country editions and topic briefings, consent based.", [
    ["Editions", ["USA Real Estate Weekly, UK Property Weekly, Canada Real Estate Weekly, Australia Property Weekly, plus investment, mortgage, research and homeownership topics. Choose your edition and topics when you subscribe."]],
    ["Consent", ["We only email people who consent. Every email carries an unsubscribe link, and preferences can be changed at any time."]],
  ]),
  P("research", "Research and Market Reports", "Original research standards: methodology first, figures sourced.", [
    ["Our standard", ["Each report states its research question, methodology, data source, collection date, geographic scope, sample size where applicable, limitations, findings, author and publication date."]],
    ["Current status", ["The research hub structure is live. Reports publish only when the underlying data is verifiable; we do not publish fabricated market statistics to fill the section. Start with Market Insights guides on reading housing data properly."]],
  ]),
  P("resources", "Resources", "Guides, calculators, glossary and checklists in one place.", [
    ["Start here", ["Browse the guide library below, run the calculators, or look up a term in the glossary. Every resource is free and jurisdiction-labelled where it matters."]],
  ]),
];
export const corePageBySlug = (s: string) => corePages.find((p) => p.slug === s);
