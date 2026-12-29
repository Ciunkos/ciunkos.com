import React from 'react'

import styled from 'styled'
import './styles'
import { Page, Section, ActionButton, InlineLink } from 'components'
import PortfolioNav from 'components/PortfolioNav'
import { MailOutline } from 'icons'
import Social from 'social'
import cover from './cover.jpg'
import background from './background.jpg'
import dates from '../dates.json'
import { graph, breadcrumbs, personRef, websiteRef } from 'utils/schema'
import { BOOKED, REPLY, WORK, nomtekContact } from 'utils/availability'

const URL_ABOUT = 'https://ciunkos.com/about'
const TITLE = 'About Przemysław Zalewski (Ciunkos), senior full-stack engineer'
const DESCRIPTION =
  'Meet the full-stack engineer behind ciunkos.com. See how I went from PC games and Windows Phone apps to web development and AI agents.'

const aboutJsonLd = graph(
  {
    '@type': 'ProfilePage',
    '@id': URL_ABOUT,
    url: URL_ABOUT,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'en',
    isPartOf: websiteRef,
    mainEntity: personRef,
    about: personRef,
    author: personRef,
    publisher: personRef,
    breadcrumb: { '@id': `${URL_ABOUT}#breadcrumb` },
    datePublished: dates['/about'].published,
    dateModified: dates['/about'].modified
  },
  breadcrumbs(URL_ABOUT, [
    ['ciunkos.com', 'https://ciunkos.com/'],
    ['About', URL_ABOUT]
  ])
)

const AboutPage = () => (
  <Page
    About
    title={TITLE}
    description={DESCRIPTION}
    ogUrl={URL_ABOUT}
    ogType="profile"
    ogImage={new URL(cover, 'https://ciunkos.com/').href}
    ogImageAlt="Przemysław Zalewski"
    jsonLd={aboutJsonLd}
    updated={dates['/about'].modified}
  >
    <Section About cover={cover} priority>
      <Section.Content padding-2 spacing-4>
        <h1>Who builds ciunkos.com?</h1>

        <styled.AboutMe spacing-2>
          <p>
            I am Przemysław Zalewski, a senior full-stack engineer and technical
            lead from Wrocław, Poland.
          </p>

          <p>
            I started with PC games in C++ and DirectX. Then I switched to C#
            and .NET to build Windows Phone and Windows Store apps. Together,
            those apps passed 3.7 million downloads.
          </p>

          <p>
            I moved into web development and have been shipping React apps since
            2017, with TypeScript and Node.js. Since 2023 I’ve been working with
            AI agents. One of my recent projects lets you practise English on a
            video call with an AI version of me.
          </p>

          <p>
            I run what I build. When a service breaks, I get the alert, track
            down the problem and ship the fix.
          </p>

          <p>
            Recent work: Patriot Mail, an email client with iOS and macOS apps
            on the App Store since April 2026, and Sandtime.io, time tracking
            for 4,000+ freelancers and teams, where I have been the founding
            engineer since 2018. The details are in my{' '}
            <InlineLink href="/resume">resume</InlineLink>.
          </p>

          <p>
            Since December 2026 I work with{' '}
            <InlineLink
              href="https://www.nomtek.com/services?utm_source=ciunkos.com&utm_medium=referral&utm_campaign=fde&utm_content=about"
              rel="noopener"
            >
              Nomtek
            </InlineLink>{' '}
            as a Senior Forward Deployed Engineer, in Wrocław or remote. For web
            apps, mobile apps or AI agents, see{' '}
            <InlineLink href="https://ciunkos.com/hire-me">
              how I can help
            </InlineLink>
            , or write to me below.
          </p>
        </styled.AboutMe>

        <PortfolioNav />

        <styled.SocialLinks>
          <h2>See my social profiles</h2>
          <Social />
        </styled.SocialLinks>
      </Section.Content>

      <ActionButton href="#contact" name="Contact me" icon={<MailOutline />} />
    </Section>

    <Section Contact cover={background} id="contact">
      <Section.Content padding-2 spacing-4>
        <h2>Contact me</h2>

        <styled.About spacing-4>
          <div className="task-result error" id="contact-error">
            <p>
              Please mail me directly at{' '}
              <InlineLink href="mailto:ciunkos@gmail.com">
                ciunkos@gmail.com
              </InlineLink>{' '}
              or{' '}
              <InlineLink href="mailto:ciunkos@ciunkos.com">
                ciunkos@ciunkos.com
              </InlineLink>
              .
            </p>
            <p>
              {REPLY} {BOOKED}
            </p>
            <p>
              {WORK}{' '}
              <InlineLink href={nomtekContact('about-contact')} rel="noopener">
                Contact Nomtek
              </InlineLink>
            </p>
          </div>
        </styled.About>
      </Section.Content>
    </Section>
  </Page>
)

export default AboutPage
