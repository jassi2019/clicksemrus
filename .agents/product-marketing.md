# Product Marketing Context

**Document version:** v1
**Last updated:** 2026-12-14

> Auto-drafted from the codebase (`src/`, README) and the live site (https://clicksemrus.vercel.app, fetched 2026-12-14). Quotes in "double quotes" are verbatim site copy. Anything marked `[ASK USER: ...]` has no evidence yet and must not be filled by guessing.

## Product Overview
**One-liner:** "ClickSemrus is a digital marketing agency in India for SEO, Google & Meta ads, social media, content and websites that turn clicks into customers." (site description, `src/lib/site.ts:5-6`)
**Hero line (live):** "Make your brand impossible to ignore." / "SEO, social, ads, content and websites, built around one number: revenue. Reports in rupees, not likes."
**What it does:** A full-service digital marketing agency, founded 2024 and based in Delhi NCR. It sells monthly retainers across SEO, paid ads (Google, Meta, YouTube, LinkedIn, Amazon/Flipkart), social media and reels, content, web and Shopify/WooCommerce development, branding and creative, and WhatsApp/email/CRM automation. The site shows seven service families and 39 sub-services. Every engagement leads with conversion tracking and reports on leads, cost per lead and revenue rather than reach.
**Product category:** Digital marketing agency / performance marketing agency (the "shelf" buyers search: "digital marketing agency in India", "SEO services India", "Google Ads agency", "social media marketing agency").
**Product type:** Service (agency retainers plus fixed-price projects).
**Business model:** Monthly retainers billed in advance, plus quoted projects.
- Starter "from ₹15,000/month": "For small businesses starting with one channel: SEO, social media or ads." (1 channel; 12 posts or 8 keywords or 1 ad campaign; GA4 and conversion tracking; monthly report and call; WhatsApp support)
- Growth "from ₹40,000/month" (tagged "Most popular"): "For businesses that want leads now and organic growth for later." (2 channels; 20 posts + 4 reels; up to 3 ad campaigns with creatives; landing page CRO; live dashboard and weekly optimisation; dedicated growth manager)
- Scale "from ₹90,000/month": "The complete team: SEO, social, paid, content, email/WhatsApp and creative." (all channels; daily content and trend creatives in 24h; unlimited ad campaigns; influencer and WhatsApp automation; quarterly brand and website refresh; weekly strategy call)
- Add-ons: landing page from ₹15,000; reel shoot day from ₹12,000; extra ad campaign from ₹5,000/month; extra GBP location from ₹4,000/month; WhatsApp Business API setup from ₹10,000; website/Shopify build quoted per project.
- Other published prices: SEO retainers "from Rs 15,000"; logo and identity "from Rs 40,000"; nano/micro influencer campaigns "start from Rs 50,000"; recommended ad spend "at least Rs 30,000 per month ... per platform".
- Terms: "Prices exclude 18% GST and ad spend (paid directly to Google/Meta)." SEO plans need a 3-month initial commitment; ads and social are month to month. Projects are "50% to start and 50% on launch". Payment by bank transfer or UPI.
- Margins, average deal size and client count: [ASK USER: What is the average monthly retainer a client actually pays, and what gross margin do Starter, Growth and Scale run at?]

## Target Audience
**Target companies:** Indian SMBs and growing brands. The site names six industries: Retail & E-Commerce (D2C, marketplace sellers), Restaurants & Food, Healthcare & Clinics, Education & Coaching, Real Estate, Fashion & Beauty. The service pages also name B2B/SaaS/manufacturers. The Growth Score quiz budget bands run from "Under ₹25k / mo" to "₹2L+".
**Geography:** The stated goal is **pan-India and online, not city-specific**. Delhi NCR stays only in the address, LocalBusiness schema and the `/locations/*` pages (README "Targeting is pan-India (Nov 2026)"). Much of the on-page copy still says Delhi NCR (see the problems list in the report).
**Decision-makers:** Founders and owners, clinic owners/doctors, D2C founders and marketing heads. The reviews section says it covers "founders, doctors and store owners we work with".
**Primary use case:** Getting more enquiries and sales from search, social and ads, with clear proof of which spend produced them.
**Jobs to be done:**
- Get leads or calls this month (paid search and Meta, with tracking set up in week one).
- Build compounding organic and local visibility (SEO, Google Business Profile, Maps 3-pack).
- Have one accountable team run content, creative and the website, so the owner doesn't juggle freelancers.
**Use cases (from site copy):**
- Clinics: "Competitors outrank you on Google Maps for your own treatments"
- D2C: "Ad spend rising but ROAS flat or falling"
- Real estate: "Hundreds of leads, very few site visits"
- Restaurants: "Large commissions to delivery apps on every order"
- Coaching: "Enquiries spike only in admission season"
- Fashion/beauty: "Beautiful feed, no sales"
- Any business: "Teams running ads to a homepage ... wondering why cost per lead keeps climbing"
[ASK USER: Which 1-2 industries and which plan tier bring the most paying clients today? That should become the primary ICP.]

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| SMB founder / owner (decision maker and financial buyer) | Leads, cost per lead, cash out the door | Has paid agencies for "impressions up, reach up" reports with no link to customers | "Reports in rupees, not likes"; month to month after the SEO minimum; owns every account |
| Clinic owner / doctor | Patient enquiries, Maps ranking, reviews | "Competitors outrank you on Google Maps for your own treatments" | Local SEO, GBP, review workflow, WhatsApp appointment flows |
| D2C founder / marketing head (champion) | ROAS, creative velocity, store conversion | "Ad spend rising but ROAS flat or falling" | Weekly creative testing, CAPI tracking, retention flows |
| In-house marketer or sales lead (user) | Clean pipeline and attribution | "Teams running on spreadsheets and phone notes" | CRM, lead routing, a single dashboard |
[ASK USER: Confirm these personas. Who usually signs the contract, and who is the day-to-day contact?]

## Problems & Pain Points
**Core problem:** Businesses spend on marketing without knowing which spend brings customers. The founding story puts it this way: "Every month a beautiful PDF arrived: impressions up, reach up, engagement up. Every month the cost per lead quietly went up too, and nobody on the agency side could say which campaign had brought the last ten customers."
**Why alternatives fall short (as the site frames it):**
- Agencies report vanity metrics: "Most agencies send a PDF of impressions."
- Slow onboarding: "No month-long onboarding."
- Lock-in contracts: "We keep clients by performing, not by contract."
- Ad traffic sent to homepages: "Sending ad traffic to a homepage wastes money."
**What it costs them:** Rising cost per lead and wasted ad spend. [ASK USER: Any real rupee figures from clients, e.g. the wasted spend you typically find in an audit?]
**Emotional tension:** Distrust of agencies and fear of being locked in. "Leads go cold in minutes." [ASK USER: What do prospects say they are afraid of on the first call?]

## Competitive Landscape
**Direct:** dcrayon.com (Delhi; also publishes an /insights blog on the same digital-marketing topics). Facts from its homepage (fetched 2026-12-14):
- Positioning: "App, web and software development, and digital marketing", "Since 2016 - India, UK, US, UAE". Offices are in Delhi and Sheridan, Wyoming, with a team in London.
- Breadth: mobile apps, SaaS, AI, marketplaces (Amazon, Flipkart, Etsy, eBay), IT and cybersecurity, as well as SEO, paid and social.
- Pricing it publishes: "Retainers start at Rs 1.5 lakh per month in India and USD 3,500 internationally". Month-to-month contracts.
- Proof it shows: "Trusted by 485+ businesses worldwide", named client reviews marked "Verified on Clutch/GoodFirms", an Amazon case study ("Rs 1.82 crore to Rs 5.10 crore"), "31 months" average tenure, "Year-2 retention sits at 92%".
- It also offers AI search/LLM SEO ("DcrayonsAI") and runs a free audit/proposal funnel.
- Factual contrast: ClickSemrus's published entry price (₹15,000/month) is about one-tenth of Dcrayon's stated minimum retainer.
- Where it falls short for customers: [ASK USER: Have you lost or won deals against Dcrayon? What did the prospect say?]

**Other direct competitors:** [ASK USER: Which other agencies do prospects mention or compare you with (national agencies, local Delhi NCR shops)?]
**Secondary:** Freelancers and solo consultants for single channels (SEO, a reels editor, an ads freelancer). Weakness in sales: [ASK USER]
**Indirect:** Doing it in-house (an owner boosting posts, an in-house marketer), or relying on marketplaces and aggregators instead of owned channels. The site already argues against aggregator dependence ("Large commissions to delivery apps on every order"). Weakness in sales: [ASK USER]

## Differentiation
**Key differentiators (as claimed on the site):**
- "Reports in rupees, not impressions": "Every report starts with leads, cost per lead and revenue. Impressions and reach are footnotes."
- "7-day launch, no month-long onboarding."
- "No long lock-ins": month to month after the initial 3-month SEO commitment.
- "You own everything": "Ad accounts, pixels, domains and dashboards stay in your name."
- Low published entry price, with full public pricing, a feature comparison table and add-on prices ("Transparent packages. No hidden fees.").
- One team across ads, SEO, content, web build and automation ("Every channel, one team").
- Can build the product itself as well as market it: websites, Shopify stores, and iOS/Android apps (see the portfolio).
**How we do it differently:** "Tracking first, then the work"; a weekly written note ("What we changed, why, and what it did to cost per lead"); one named growth manager.
**Why that's better:** The client can see and own the numbers and leave at any time with everything intact.
**Why customers choose us:** [ASK USER: In your own words, why did your last 3 clients sign with you rather than someone else?]

## Objections
| Objection | Response |
|-----------|----------|
| [ASK USER: top objection heard in sales] | |
| [ASK USER: second objection] | |
| [ASK USER: third objection] | |

Objections the site already pre-empts in its FAQs (these are not confirmed as real sales objections):
| Likely objection | Site's answer (verbatim) |
|-----------|----------|
| "Do you guarantee #1 rankings?" | "No honest agency can. We guarantee a transparent process, monthly reporting and a strategy built around keywords that actually bring customers." |
| "Is ad spend included?" | "No. The prices are agency fees. Ad spend is paid directly to Google or Meta from your own account, so you always own your data." |
| "Is there a lock-in?" | "No long lock-ins. We work month to month after an initial 3-month commitment for SEO, because that is how long it takes to prove results." |
| "Is LinkedIn too expensive?" | "CPCs are higher than Google or Meta, but qualified B2B leads are often cheaper when measured against deal size." |

**Anti-persona (inferred from site copy, confirm):** Businesses that want guaranteed #1 rankings; advertisers below about ₹30,000/month in ad spend per platform; stores under about 10,000 sessions/month that want CRO testing; remarketing with fewer than "a few hundred visitors a month" ("We will tell you honestly if it is too early"). [ASK USER: Who do you turn away, or who has churned fastest?]

## Switching Dynamics
**Push:** Vanity-metric reporting, rising cost per lead, slow agencies, lock-in contracts (all from site copy). [ASK USER: confirm from real client conversations]
**Pull:** Rupee-based reporting, a 7-day launch, public pricing from ₹15k, account ownership, and one team for every channel.
**Habit:** [ASK USER: What keeps prospects with their current agency or freelancer: relationships, sunk setup, fear of losing ad history?]
**Anxiety:** [ASK USER: What worries prospects about switching: losing rankings during a site change, handing over ad-account access, a young agency founded in 2024?]

## Customer Language
**How they describe the problem:**
- [ASK USER: Paste 3-5 real phrases from WhatsApp enquiries, calls or lead-form "details" fields. The lead form collects these.]
**How they describe us:**
- [ASK USER: Real client quotes. Note: the 12 review cards on the homepage come from a seed file (`src/lib/reviews.ts`) and are not confirmed as real, so they must not be used as customer language.]
**Words to use (site vocabulary):** leads, enquiries, cost per lead, ROAS, "reports in rupees", growth audit, growth plan, growth manager, Google Maps / "near me", WhatsApp, reels, site visits (real estate), admissions (education), patient enquiries (clinics).
**Words to avoid:** "guarantee" about rankings or results (the site says no honest agency can); "Verified" on any testimonial not actually verified; "trending news" / "trend desk" in blog positioning, which conflicts with the digital-marketing-only blog rule since 26 Nov 2026. [ASK USER: any other words you dislike?]
**Glossary:**
| Term | Meaning |
|------|---------|
| Free Growth Audit | The main lead magnet: written review of site, SEO, social and ads plus a 90-day plan, promised "within 48 hours" |
| Growth Score | Three-question popup quiz (goal, budget, website) that scores out of 100 and hands off to the lead form |
| Growth manager | Named account owner (Growth and Scale plans) |
| CPL / ROAS | Cost per lead / return on ad spend, the core reporting metrics |
| GBP / GMB / Maps 3-pack | Google Business Profile and the top-3 local map results |
| CAPI | Meta Conversions API (server-side tracking) |
| ACoS / TACoS | Amazon ad cost of sale / total ad cost of sale |
| Semi | Name of the on-site chat assistant ("Semi · ClickSemrus Assistant") |

## Brand Values
These candidates are drawn from the About page's "Four rules we do not break" and the principles on the site. The user must confirm each one. Costs are left blank unless the codebase documents a real trade-off.

**1. Reports in rupees, not likes.** You see leads, cost per lead and revenue first; reach and followers are footnotes.
*Costs us:* [ASK USER: e.g. do you lose prospects who want big follower or impression numbers?]

**2. You own every account.** Ad accounts, pixels, domains and dashboards are created in your name, and ad spend goes straight from your card to Google or Meta.
*Costs us:* [ASK USER: e.g. no margin on media spend, easier for clients to leave]

**3. Earned month to month.** No long lock-ins beyond the 3-month SEO minimum.
*Costs us:* [ASK USER: churn you have accepted because of this]

**4. Live in 7 days.** Tracking, creatives and first campaigns go live within a week of signing.
*Costs us:* [ASK USER]

**5. Only what we know (proposed).** The blog publishes one digital-marketing article every other day and no off-topic trend news. This was decided on 26 Nov 2026 after the core-update drop.
*Costs us:* Gave up high-volume trend-news publishing (documented decision). [ASK USER: confirm this belongs as a value]

**Where each one is enforced:**
1. Published: home "Why ClickSemrus" (`src/app/page.tsx:49`), About values (`src/app/about/page.tsx:24`).
2. Published: pricing FAQ "Ad spend is paid directly to Google or Meta from your own account" (`src/app/pricing/page.tsx:102`); About principle "Your data stays yours" (`src/app/about/page.tsx:41`).
3. Published: pricing FAQ on minimum commitment (`src/app/pricing/page.tsx:105`).
4. Published only. [ASK USER: Is there an internal checklist or SLA that enforces this?]
5. Code: the cron writes one digital-marketing article when the last one is 40h+ old, and trend posts are noindexed (README "Publishing (owner's rule, 26 Nov 2026)"). Note: some off-topic posts are still live and indexable (see Learnings).

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| Numbers over adjectives | Claims carry a rupee figure, a timeline or a metric | Made-up stats or unsourced percentages | "Campaigns live in 7 days. Trend creatives in 24 hours. Replies within 2 business hours." |
| Anti-agency-theatre | Calls out decks, PDFs and onboarding bloat; plain-language proposals | Trash-talking named competitors | "Five minutes to read, no 40-slide deck." |
| Honest about limits | Says what it cannot promise and when it is too early | Hedging everything | "No honest agency can." / "We will tell you honestly if it is too early." |
| Owner-to-owner, rupee-practical | Talks like a peer about cost per lead, GST and UPI | Jargon walls or Hinglish slang in formal copy | "Monthly in advance by bank transfer or UPI against a GST invoice." |

**Tone by context:**
- Support: Answer first, plain steps; reply-time promise "within 2 business hours".
- Launch: Specifics: what's new, who it's for, one number. No superlatives.
- Errors: One line on what happened, one on the fix (e.g. "Enter a 10-digit Indian mobile number.").
- Sales: Peer-to-peer, one ask (free growth audit or 30-minute call), "no pitch deck".
- Social: Loosest register, reels-led. [ASK USER: share 3 of your best-performing ClickSemrus Instagram posts or captions to calibrate]
**Terms we own:** "Reports in rupees", "Free Growth Audit", "Growth Score", "growth manager", "Every channel, one team".
**Never use (and why):** "Guaranteed rankings" (contradicts the site's own FAQ); "Verified" on unverified reviews (misleading, and a Google review-schema risk); "#1 agency" or "best" without proof (no evidence on file).
[ASK USER: Share the founder's own writing (LinkedIn posts, WhatsApp pitch messages) so the voice can be built from it rather than only from site copy.]

## Proof Points
**Metrics:** No verified ClickSemrus metrics are on file. The site currently shows unverified numbers: "50+ brands scaled" and a "★ client rating" (home); a "Results" grid with "3.8x ROAS in 60 days", "74 calls per month from Google", "-52% cost per site visit", "210K followers in 8 months", "+312% organic traffic in 6 months" and "4.1% landing page conversion rate", labelled "Representative results" (`src/app/case-studies/page.tsx:17-24`); admin default stats "3.2x | Average ROAS", "180% | Average organic traffic growth" (not currently rendered). [ASK USER: Which of these numbers are real, from which client, and can they be named? Anything not real should be removed.]
**Customers (portfolio as shown on the site, `/case-studies`):**
- OneSearch: "a meta image search engine built from scratch". Result: "One search across 5 free image libraries, with AI suggestions and HD downloads"
- PUREXA Oral.Ai: "an AI oral-wellness app that sells products". Result: "Scan to score to routine to cart: an AI assessment that converts into product sales"
- Dr. Kathuria's Dentistry (South Delhi): "website + local SEO". Result: "Full backend + frontend ownership: faster site, cleaner server, better rankings"
- Smile Dental Care Centre (East of Kailash and Faridabad): "GMB + SEO + website". Result: "GMB ranking for East of Kailash and Faridabad, plus organic leads from the site"
- Dr. RA Garg's Smile Dental Expert: "NRI dental tourism landing site". Result: "Treatment-plan funnel for NRI patients: country, city, treatment, WhatsApp"
- PUREXA Oral Wellness: "PUREXA oral-care D2C store". Result: "End-to-end D2C store: build, handling and optimisation"
- Blameless Skincare India: "Performance + influencer + social, with content created in-house"
- Taiyari NEET Ki: "iOS + Android app and landing page". Result: "Live on the App Store and Google Play with a conversion-focused landing page"
- Reels portfolio on Instagram @clicksemrus ("Scripted, shot, edited and posted by ClickSemrus").

[ASK USER: For each portfolio client, is there one hard number you are allowed to publish (calls/month, rank, revenue, installs)?]
**Testimonials:** None verified. The 12 homepage review cards (`src/lib/reviews.ts:24-35`) are seed data shown as "Verified" Google reviews, with AggregateRating schema 5.0 / 12 live on the homepage. Do not quote them.
> [ASK USER: 2-3 real client quotes with name, business and permission, or the real Google Business Profile review link]
**Value themes:**
| Theme | Proof |
|-------|-------|
| Builds the asset, not just the ads | Live websites, a Shopify store and an App Store/Play Store app in the portfolio (open-able live previews) |
| Healthcare / clinic depth | 3 dental-clinic projects (local SEO, GBP, NRI funnel) |
| Transparent pricing | Full public price list, comparison table, add-ons and GST terms on `/pricing` |
| Results in rupees | [ASK USER: a real client report or dashboard excerpt that can be shown] |

## Goals
**Business goal:** Rank pan-India/online (not city-specific) for digital-marketing keywords. Target: **1,000 clicks and 100,000 impressions per month** from Google Search, turning that traffic into audit and strategy-call leads.
**Conversion action:** Primary: "Get a Free Growth Audit" lead form (name, +91 phone, email, service, consent) and "Book a free strategy call". Secondary: WhatsApp chat ("Chat with a strategist"), the Growth Score popup, newsletter signup.
**Contact:** marttech343@gmail.com · phone and WhatsApp shown on the site (+91 96503 03312) · Instagram @clicksemrus.
**Content engine:** ONE digital-marketing article every other day, interlinked to 2-3 service pages; no batches, no trend news.
**Current metrics:** Near 0 clicks after Google's November 2026 core update. Per the README, the site fell from about 1.5k impressions/day to about 5 around 21 Nov 2026, with no manual action. The likely cause is about 70 bulk, off-topic, auto-generated news posts on the agency domain; that publishing has stopped and trend posts are set to noindex. [ASK USER: current GSC clicks, impressions and leads per month, and the number of paying clients]

## Paid Ads (optional)
[ASK USER: Does ClickSemrus run paid ads for itself? If not, skip this section. The site has GTM (and optional GA4 and Meta Pixel) installed but no evidence of live campaigns.]
**Target CPA / ROAS:** [ASK USER]
**Hard floor:** [ASK USER]
**Monthly budget and daily variance:** [ASK USER]
**Conversions that count:**
| Action | Means | Value | Feeds bidding? |
|--------|-------|-------|----------------|
| Lead form submit (`/api/lead`) | Audit request | [ASK USER] | [ASK USER] |
| Growth Score submit | Quiz lead | [ASK USER] | [ASK USER] |
| WhatsApp click | Chat start | [ASK USER] | [ASK USER] |
**Known tracking weaknesses:** [ASK USER]
**Good lead vs. form fill:** [ASK USER: e.g. budget at or above ₹25k/month, has a website, decision-maker]
**Campaigns:** [ASK USER]
**Agent may:** read, compare, flag, draft, recommend
**Agent may not (without approval):** change budgets or bids, pause or launch, edit tracking, publish ads

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| 2026-12-09 | Google Indexing API is off; the owner requests indexing by hand in Search Console after each article | README, owner's call (quota ran out) | SEO, blog | active |
| 2026-11-26 | Blog publishes ONE digital-marketing article every other day, interlinked; no trend news, no batches, no extra manual posts | Owner's rule after the core-update drop | Blog, content, SEO | active |
| 2026-11-21 | Bulk off-topic auto news on an agency domain likely triggered a sitewide drop (~1.5k to ~5 impressions/day) in the Nov 2026 core update | GSC, README; no manual action | SEO, content | watch |
| 2026-11 | Targeting is pan-India: titles and descriptions say "in India"; Delhi NCR only in the address, schema and /locations pages | Owner decision (README) | All copy, SEO | active |

## Changelog
*Newest first. One line per revision: what changed and why.*
- v1 (2026-12-14) — Initial context, auto-drafted from the codebase and live site; gaps marked [ASK USER].
