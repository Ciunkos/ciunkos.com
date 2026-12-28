import React from 'react'

import NamePronunciation from '../NamePronunciation'

export const page = {
  title: 'Przemysław Zalewski: full-stack and AI engineer, remote from Poland',
  description:
    'Przemysław Zalewski (Ciunkos), senior full-stack and AI engineer in Wrocław, Poland: web apps and AI agents for UK, EU and US clients, free tools and a blog.'
}

export const hero = {
  // Senior Forward Deployed Engineer at Nomtek since December 2026
  nomtek: {
    lead: 'I work with Nomtek now.',
    cta: 'Contact them about your app'
  },
  title: (
    <>
      Przemysław{' '}
      <span className="HomeSurname">
        Zalewski
        <NamePronunciation />,
      </span>{' '}
      senior full-stack engineer
    </>
  ),
  paragraphs: [
    'I build web apps, SaaS products and AI agents in TypeScript, React and Node.js. I work from Wrocław, Poland, for clients in the US, UK and EU.',
    'Here you will find the free tools I run in 2026, my apps from 2007 to 2017 and a blog about JavaScript, React and app development.'
  ],
  note: ({ aboutLink, outboundLink }) => (
    <>
      If you have ever wondered, the {aboutLink('guy on the left it’s me')} and{' '}
      {outboundLink('the dog on the right is Ares 🐶')}
    </>
  )
}
export const recent = {
  hire: 'Hire me',
  services: 'Services',
  shop: 'Shop: AI at a fixed price',
  shopPath: '/shop',
  title: 'What I build now, in 2026',
  more: 'All 2026 apps and free tools',
  nowLead:
    'Small tools and pages I built and run on Cloudflare in 2026. All free, no account needed.',
  watchPath: '/watch',
  rosePath: '/rose-and-felix',
  memelibHref: 'https://ciunkos.com/memelib',
  nowTools: 'Smaller free tools:',
  nowNote:
    'Below: the apps from my first decade, as this page showed them in 2017.',
  apps: {
    memelib: ['Memelib', 'My collection of memes and reaction GIFs'],
    codewarriors: ['CodeWarriors', 'Coding arena with an RPG skin'],
    avatar: ['Przemo Call', 'Practise English on a video call with AI me'],
    watch: [
      'Calm scenes for your TV',
      'A fireplace, rain, an aquarium, no ads'
    ],
    radar: ['Radar', 'Point your phone at the sky, see which plane it is'],
    riddle: ['You 🤝 Przemysław?', 'Riddle me this: a hire page'],
    przemo: ['Przemo', 'Flack: DM the AI me, it always replies'],
    migawki: ['Migawki', 'Started as a song, ended as a game'],
    rose: ['Rose & Felix', 'A bedtime 3D platformer for one or two'],
    puzzle: ['Sliding Puzzle', 'A wooden 15-puzzle you can hear'],
    whiteScreen: ['White screen', 'See every speck while you clean'],
    jwtDecoder: ['JWT decoder', 'Read and verify a token, privately'],
    charCounter: ['Character counter', 'Characters, words and limits'],
    base64: ['Base64', 'Encode and decode, text and files'],
    fileConverter: ['File converter', 'MOV to GIF, HEIC to JPG, no upload'],
    bimi: ['BIMI checker', 'Will Gmail show your logo?'],
    estimator: ['Software cost estimator', '125 real projects'],
    buildorbuy: ['Build or buy', 'SaaS vs your own app'],
    store: ['App store ready', 'Web app to the stores'],
    runbook: ['Runbook generator', 'For a system only you know'],
    sla: ['SLA calculator', 'Internal apps, fee and times'],
    llm: ['Local model or API?', 'Hardware, speed, cost'],
    legacy: ['Legacy rewrite estimate', 'Delphi, Access, old PHP'],
    vitalsDesk: ['Vitals Desk', 'Daily Core Web Vitals'],
    seoDesk: ['SEO Desk', 'Domain Rating and AI check'],
    emailTest: ['Email Test', 'Spam and unsubscribe test'],
    phishingChecker: ['Phishing email checker', 'Is this email a scam?'],
    signatureDesk: ['Signature Desk', 'Team email signatures'],
    dashboardDesk: ['Dashboard Desk', 'PostHog growth dashboard'],
    evalDesk: ['Eval Desk', 'Test your AI prompt'],
    listDesk: ['List Desk', 'Clean an email list'],
    jobFinder: ['Job Finder AI', 'Offers from your CV'],
    aiVisibility: ['AI Visibility Desk', 'Does AI recommend you?'],
    quoteDesk: ['Quote Desk', 'Inquiry to draft quote'],
    tenant: ['Multi-tenant SaaS calculator', 'Company tool to SaaS'],
    mcp: ['OpenAPI to MCP tools', 'Your API in Claude and ChatGPT'],
    ksef: ['KSeF invoice validator', 'FA(3) in your browser'],
    rfq: ['Quoting time calculator', 'Inquiries to quotes'],
    skills: ['Agent skills', '/przemo, /indexnow and more, free'],
    posthogBlocker: ['PostHog Blocker ⛔🦔', 'Keep your visits out of PostHog'],
    validator: ['Business idea validator', 'AI report, free'],
    dns: ['SPF, DKIM, DMARC checker', 'Email DNS grade'],
    configurator: ['Engagement configurator', 'Hours and price range'],
    glossary: ['Glossary', 'AI, email, analytics'],
    kalkulator: ['B2B vs UoP calculator', 'Polish contracts, 2026'],
    korpo: ['Korpo Tłumacz', 'Corporate speak into plain words'],
    wyrocznia: ['Wyrocznia', 'Ask Klaudia anything, she says yes or no']
  },
  long: {
    watch:
      'Quiet videos that fill the TV and repeat by themselves: a fireplace, rain on a window, an aquarium, a night in space, a Bethlehem stable. Open the page in the TV’s own browser and press OK on the remote.',
    radar:
      'An AR sky viewer in the browser. Point your phone up and it names the plane overhead: type, photo, route, civil or military. At night it names the stars, and a map shows the traffic over all of Poland.',
    codewarriors:
      'A coding arena with an RPG skin: bug hunts, code reviews, projects on existing code checked by Playwright and axe, an interview simulator and live duels.',
    avatar:
      'A video call with an AI avatar of me. Small talk that fixes your English in passing, a C1/C2 speaking exam, the worst job interview of your life, or a roast of every sentence.',
    memelib:
      'My collection of memes and reaction GIFs. Search in Polish or English, browse reactions, and copy or download a favorite for the conversation.',
    migawki:
      'It began as a song from an EP called Migawki and ended as an abstract browser game in a rainy night city. All you see are snapshots.',
    rose: 'A 3D platformer in the browser: a brother and sister fall asleep to Mom’s stories and step inside them. For one or two players, with a gamepad, a keyboard or a phone. In English and Polish.',
    puzzle:
      'A 3D wooden sliding puzzle with pictures, sound and music. No sign-up: your game is saved in the link, so it continues on any device.',
    przemo:
      'Flack, as in the Flak Cannon: a meme Slack where the only chat that works is a DM with me as an AI agent. It started as Przemo, a bot of me for the team chat, and it replies the way I do, typos included.',
    riddle:
      'A hire page shaped like a film about the Riddler: two quizzes, a coin toss and an AI agent that answers questions about me.',
    kalkulator:
      'Compares a Polish B2B contract with employment for a whole year, with taxes, leave, sick days and costs.',
    wyrocznia: 'Ask Klaudia anything. She answers only yes or no.',
    korpo:
      'Translates corporate speak into plain Polish and back, with a dictionary of buzzwords.',
    bimi: 'Checks the BIMI record, DMARC, the SVG Tiny PS logo and the VMC or CMC certificate, previews the logo in inboxes and fixes the SVG.',
    estimator:
      'Places your project among 125 real products, with honest ranges and an AI-agent multiplier.',
    buildorbuy:
      'A SaaS subscription against your own app over 1, 3 or 5 years, with the payback month and the reasons to build that are not about money.',
    store:
      'Paste a web app address: what is missing for the App Store and Google Play, TWA or Capacitor, and files to copy.',
    runbook:
      'Answer a few questions about a system you built yourself and get a RUNBOOK.md and a to-do list. Nothing leaves your browser.',
    sla: 'A monthly fee, response times per priority, a downtime budget and contract clauses for the apps a company runs on.',
    llm: 'Does a model like Bielik fit in your hardware, how fast it answers, what it costs against an API and where the data lives.',
    legacy:
      'Lines of code and language to function points, hours and cost of a rewrite, with and without coding agents.',
    seoDesk:
      'Type a domain: Ahrefs Domain Rating (the DR4 preview and the current DR3), Majestic, Tranco and Chrome ranks, domain age and what AI models know about the site. Weekly tracking. Free.',
    vitalsDesk:
      'A daily Core Web Vitals check of your pages on a throttled phone: LCP, CLS and TBT with a screenshot, an email when a page gets slower, and a badge for your footer. Free.',
    emailTest:
      'Send one email to a test address and get a report: one-click unsubscribe, SPF, DKIM, DMARC, Gmail and Yahoo rules, spam signals and an AI panel of three models. Free.',
    phishingChecker:
      'Forward a suspicious email or upload the .eml file: three AI models and technical checks say if it looks like spam or phishing, and what to do. Free.',
    signatureDesk:
      'Company email signatures for the whole team: one template, the legal footer, Outlook-safe HTML for Gmail, Outlook and Apple Mail. Free, in your browser.',
    dashboardDesk:
      'A growth dashboard created in your own PostHog: channels incl. AI assistants, funnel, activation, retention, errors, plus what your tracking is missing. Free, runs in your browser.',
    evalDesk:
      'Test cases for an AI assistant, run after every prompt change: what regressed, what got fixed, which cases are unstable. Free, Claude models.',
    listDesk:
      'An email list checked in your browser: dead domains, null MX, disposable providers, typos and duplicates. Addresses never leave the page. Free.',
    jobFinder:
      'Upload a CV and get IT job offers that match it, each checked against its source so closed postings drop out. Then tailor the list with an assistant. Nothing is stored. Free.',
    aiVisibility:
      'Your buyers’ questions asked to an AI assistant every week with web search on: whether your brand is named, who is named instead, which pages are cited. Free.',
    quoteDesk:
      'A customer inquiry (email, PDF, Excel or a photo of a handwritten list) matched to your own price list, unclear lines flagged, exported to Excel. Free.',
    tenant:
      'For a system built for one company and now sold to others: which multi-tenant model, the work per release and the weeks to get there.',
    mcp: 'Paste an OpenAPI spec and get narrow MCP tools, with the irreversible ones flagged, plus a TypeScript server skeleton.',
    ksef: 'Checks a Polish FA(3) e-invoice against the official schema in your browser, with errors in plain words and a readable preview.',
    rfq: 'Counts the hours spent turning customer inquiries into quotes and when an agent that drafts them would pay off.',
    skills:
      'Skills for Claude Code, Codex and ChatGPT: /przemo does the work and talks like me on Slack, /indexnow asks Google Search Console to index your pages every day, plus the business idea validator. Free, MIT.',
    posthogBlocker:
      'A browser extension that stops PostHog on every site, including first-party proxies, renamed SDK files and SDKs bundled into the app, so your own visits stay out of your project. Free, MIT.',
    validator:
      'Ten rubrics scored by AI with quotes from your idea, a fixed-rule verdict and three cheap experiments.',
    dns: 'Grades a domain’s email DNS: SPF with nested lookups, DKIM, DMARC, MTA-STS, TLS-RPT, BIMI and DNSSEC.',
    configurator:
      'Pick the kind of work and its size, see hours and a reference price range.',
    glossary:
      'AI engineering, software projects, email, product analytics and AI search in plain English, each term with one thing to do in practice.'
  },
  note: 'The rest of this page is kept exactly as it was in 2017, on purpose: compare it with the tiles above to see how far things have come.'
}
export const readStories = 'Read the stories'
export const readMore = 'Read more'

export default {
  page,
  hero,
  recent,
  readStories,
  readMore
}
