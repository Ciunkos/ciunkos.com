import React from 'react'
import { Scrollbars } from 'react-custom-scrollbars-2'

import styled from 'styled'
import { Page, Section, ActionButton } from 'components'
import { ArrowForward, FileDownload } from 'icons'
import cover from './cover.jpg'
import './styles.css'
import apps from './data'
import Now, { cardApps, toolApps } from './Now'
import PortfolioNav from 'components/PortfolioNav'
import locale from 'home/locale'
import dates from '../dates.json'
import { graph, breadcrumbs, personRef, websiteRef } from 'utils/schema'

const URL_APPS = 'https://ciunkos.com/apps'
const title = 'Games, apps and free web tools | Ciunkos.com'
const description =
  'Explore my projects from PC games and Windows Phone apps to free web tools and AI agents. Try a video call to practise English or play a game in your browser.'

const archive = Object.values(apps)
const shortcuts = archive.filter(app => app.shortcut !== false)
// Follow the same order and URLs as the visible links.
const listed = [
  ...[...cardApps, ...toolApps].map(app => ({
    name: locale.recent.apps[app.id][0],
    url: app.href
  })),
  ...shortcuts.map(app => ({ name: app.name, url: `${URL_APPS}#${app.slug}` }))
]
const appsJsonLd = graph(
  {
    '@type': 'CollectionPage',
    '@id': URL_APPS,
    url: URL_APPS,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: websiteRef,
    author: personRef,
    publisher: personRef,
    breadcrumb: { '@id': `${URL_APPS}#breadcrumb` },
    datePublished: dates['/apps'].published,
    dateModified: dates['/apps'].modified,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: listed.map((app, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: app.name,
        url: app.url
      }))
    }
  },
  breadcrumbs(URL_APPS, [
    ['ciunkos.com', 'https://ciunkos.com/'],
    ['Apps', URL_APPS]
  ])
)

const matchDimensions = str => {
  const regex = /r(\d+)x(\d+)/g
  const matches = regex.exec(str)
  return matches && matches.slice(1, 3).map(x => +x)
}

const dimensions = str => {
  const matches = matchDimensions(str)

  const baseHeight = 400

  let scaledWidth = 240
  let scaledHeight = baseHeight

  if (matches) {
    const width = matches[0]
    const height = matches[1]
    scaledWidth = (width / height) * baseHeight
    scaledHeight = baseHeight
  }
  return {
    width: scaledWidth,
    height: scaledHeight
  }
}

const totalWidth = entries => {
  const widths = entries.map(entry => dimensions(entry[0]).width + 8)
  const sum = widths.reduce((acc, curr) => acc + curr, 32 - 8)
  return sum
}

const AppsPage = () => (
  <Page
    Apps
    title={title}
    description={description}
    ogUrl="https://ciunkos.com/apps"
    ogImage={new URL(cover, 'https://ciunkos.com/').href}
    jsonLd={appsJsonLd}
    updated={dates['/apps'].modified}
  >
    <Section Apps cover={cover} priority>
      <Section.Content padding-2 spacing-4>
        <h1>Apps and free tools</h1>

        <p>
          I started out making PC games in C++. Then I built apps for Windows
          Phone and moved into web development. Now I build AI agents, including
          one you can practise English with on a video call.
        </p>
        <PortfolioNav onAppsPage />
        <p>
          Building a tool for your customers?{' '}
          <a
            href="https://www.nomtek.com/services/web-development?utm_source=ciunkos.com&utm_medium=referral&utm_campaign=fde&utm_content=apps-web"
            rel="noopener"
          >
            Explore web development at Nomtek
          </a>
        </p>
      </Section.Content>
    </Section>

    <Now />

    <Section id="archive">
      <Section.Content padding-2 spacing-4>
        <h2>Project archive</h2>
        <p>
          These are some of my first PC games, Windows Phone apps and web
          projects. Pick one to see how it worked.
        </p>
        <nav className="ArchiveGrid" aria-label="Projects and screenshots">
          {shortcuts.map(({ slug, icon, name, screenshots }) => {
            const count = Object.keys(screenshots || {}).length
            return (
              <a className="ArchiveLink" href={`#${slug}`} key={slug}>
                <img src={icon} width="44" height="44" loading="lazy" alt="" />
                <span>
                  <strong>{name}</strong>
                  <small>
                    {count
                      ? `${count} screenshot${count === 1 ? '' : 's'}`
                      : 'Project notes'}
                  </small>
                </span>
              </a>
            )
          })}
        </nav>
      </Section.Content>
    </Section>

    {archive.map(app => (
      <Section key={app.name} cover={app.cover} id={app.slug}>
        <Section.Content full-width spacing-4 padding-2>
          <h2>
            <styled.AppHeader horizontal spacing-2 middle>
              <img
                className="AppIcon small"
                src={app.icon}
                alt=""
                width="40"
                height="40"
                loading="lazy"
              />
              <styled.AppName className="stretch">{app.name}</styled.AppName>
            </styled.AppHeader>
          </h2>

          <p>{app.description}</p>
          <a className="ArchiveBack" href="#archive">
            Back to the project archive
          </a>
        </Section.Content>

        {app.screenshots && (
          <styled.ScreenshotsView
            style={{
              maxWidth: 1000,
              height: 424,
              minHeight: 424,
              maxHeight: 424,
              paddingBottom: 0,
              overflow: 'hidden'
            }}
          >
            <Scrollbars
              universal
              autoHide={false}
              autoHeight
              autoHeightMin={424}
              autoHeightMax={424}
              style={{
                width: '100%',
                overflowY: 'hidden',
                overflowX: 'hidden',
                height: 424,
                minHeight: 424,
                maxHeight: 424
              }}
              renderThumbHorizontal={props => (
                <div {...props} className="thumb-horizontal" />
              )}
              renderView={({ style, ...props }) => (
                <div
                  {...props}
                  style={{
                    ...style,
                    overflowY: 'hidden',
                    minHeight: 424,
                    width: '100%'
                  }}
                />
              )}
            >
              <styled.Screenshots
                horizontal
                style={{
                  paddingBottom: 24,
                  overflowY: 'hidden',
                  height: 424,
                  minHeight: 424,
                  maxHeight: 424,
                  width: totalWidth(Object.entries(app.screenshots || {}))
                }}
              >
                <div
                  className="OverflowLastItemFix"
                  style={{ height: '1px', width: 16 }}
                />

                {Object.entries(app.screenshots || {}).map(
                  ([key, value], index) => (
                    <styled.Card
                      key={key}
                      card-1
                      tag="a"
                      href={value}
                      style={{
                        marginRight: 8,
                        background: 'rgba(255, 255, 255, 0.1)',
                        height: dimensions(key).height
                      }}
                    >
                      <img
                        alt={`${app.name} screenshot ${index + 1} of ${Object.keys(app.screenshots).length}`}
                        decoding="async"
                        height={dimensions(key).height}
                        loading="lazy"
                        src={value}
                        style={{ height: dimensions(key).height }}
                        width={dimensions(key).width}
                      />
                    </styled.Card>
                  )
                )}

                <div
                  className="OverflowLastItemFix"
                  style={{ height: '1px' }}
                />
              </styled.Screenshots>
            </Scrollbars>
          </styled.ScreenshotsView>
        )}

        {app.link ? (
          <ActionButton
            download={app.download}
            href={app.link}
            icon={app.download ? <FileDownload /> : <ArrowForward />}
            name={app.label || 'See more'}
            context={`: ${app.name}`}
            rel="noopener noreferrer"
            target="_blank"
          />
        ) : (
          <div style={{ paddingTop: 32, height: 48 }} />
        )}
      </Section>
    ))}
  </Page>
)

export default AppsPage
