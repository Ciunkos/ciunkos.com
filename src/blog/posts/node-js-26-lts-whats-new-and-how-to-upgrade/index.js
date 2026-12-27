import cover from './cover.jpg'
import shareImage from './share.jpg'
import source from './index.md'
import images from './images'

// ./images/<file-name>.jpg in the markdown points at the built (hashed) image;
// the auto-index names each import in camelCase (supportTimeline for support-timeline.jpg)
const kebab = name => name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)
const markdown = Object.entries(images).reduce(
  (text, [name, url]) => text.split(`./images/${kebab(name)}.jpg`).join(url),
  source
)

const sum = (a, b) => a + b
const readingTime = str =>
  Math.round(
    str
      .split(' ')
      .map(() => 1)
      .reduce(sum, 0) / 200.0
  )

export default {
  name: "Node.js 26 is LTS: what's new since Node.js 24 and how to upgrade",
  metaTitle: 'Node.js 26 LTS vs 24 and 22 – EOL dates and upgrade guide',
  slug: 'node-js-26-lts-whats-new-and-how-to-upgrade',
  date: '2026-10-30',
  updated: '2026-12-26',
  bylineLabel: 'Written, edited and reviewed by',
  authors: [
    { id: 'przemyslaw', role: 'Edited and reviewed' },
    {
      id: 'claude',
      role: 'Researched, tested and drafted',
      description:
        'AI model by Anthropic. Researched the Node.js release notes, changelogs and docs, tested the code samples on Node.js 26.13.0 and drafted the text.'
    },
    {
      id: 'chatgpt',
      role: 'Edited and reviewed',
      description:
        'AI assistant by OpenAI. Performed an adversarial technical review, edited the upgrade guidance, checked official sources and ran the comparison on Node.js 24.22.0 and 26.13.0.'
    }
  ],
  cover,
  // phones show only part of the width; keep the gravestone and the LTS badge in view
  coverPosition: '80% 20%',
  shareImage,
  markdown,
  metaDescription:
    'Compare Node.js 26, 24 and 22 LTS support dates. Save EOL dates to your calendar, run eight checks and fix Corepack, libatomic and native addon errors.',
  description:
    'Node.js 26 replaced 24 as the Active LTS line in October 2026 and is supported until April 2029. It turns on Temporal, adds new JavaScript from V8 14.6 and removes APIs deprecated for years. Here is what you gain, what breaks on the way up from Node.js 24 and how to fix it.',
  readingTime: readingTime(markdown)
}
