import type { Metadata } from "next"
import Image from "next/image"

import { ExternalLink, JsonLd, SiteFooter, SiteHeader } from "@/components/site-chrome"
import { hoursRows, pageGraph, site, visitFaqs } from "@/config/site"

import "../home.css"

const title = "交通與來店指南｜中壢火車站附近咖啡廳・買咖啡 MyCoffee"
const description = `買咖啡 MyCoffee 在${site.address.display}，${site.access.walk}、${site.access.landmark}。營業時間、平日早餐時段、不限時與插座座位、15 人包廂預約，來之前一次看懂。`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/visit" },
  openGraph: { title, description, url: "/visit", images: ["/opengraph-image.jpg"] },
}

const stay = [
  { title: "不限時、無低消", body: "點一杯飲料就能慢慢坐。假日或人多時若有調整，以現場公告為準。" },
  { title: "大桌面與插座", body: "看書、用筆電、跟朋友攤開資料討論都方便；想坐插座旁，進門跟店員說一聲。" },
  { title: "15 人包廂", body: "附電視，可當會議室，也適合家庭與朋友聚會。日期與人數請來電或用 LINE 詢問。" },
]

const structuredData = pageGraph("WebPage", "/visit", title, description, {
  "@type": "FAQPage",
  "@id": `${site.origin}/visit#faq`,
  mainEntity: visitFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
})

export default function VisitPage() {
  return (
    <div className="counter-home">
      <SiteHeader />

      <main id="main-content">
        <section className="story-hero page-shell" aria-labelledby="visit-page-title">
          <p className="section-label">交通與來店指南</p>
          <h1 id="visit-page-title">中壢火車站走 5 分鐘，<br />來買咖啡坐一下。</h1>
          <p className="story-lead">
            {site.address.display}，{site.access.walk}，就在{site.access.landmark}。通勤前帶一杯、空堂坐一下、週末約朋友聚聚，都很順路。
          </p>
        </section>

        <div className="counter-fascia" aria-hidden="true">
          <span /><span /><span /><span />
        </div>

        <section className="space page-shell" aria-labelledby="access-title">
          <figure className="space-image image-frame">
            <Image
              src="/brand/counter-real-aisle.webp"
              alt="買咖啡店內橘色吧台、座位與入口動線"
              fill
              sizes="(max-width: 720px) 100vw, 45vw"
            />
          </figure>
          <div className="space-copy">
            <p className="section-label">地址與營業時間</p>
            <h2 id="access-title">這樣來，最順路。</h2>
            <p>
              搭火車到中壢站，或搭國光客運到中壢總站，下車步行幾分鐘就到。第一次來，建議直接用 Google 地圖導航到「買咖啡 MyCoffee」。
            </p>
            <dl className="hours" aria-label="營業時間">
              {hoursRows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.display}</dd>
                </div>
              ))}
            </dl>
            <p>早餐：{site.breakfast}。</p>
            <address className="visit-details">
              <div>
                <ExternalLink href={site.links.maps}>Google 地圖導航</ExternalLink>
                <a href={`tel:${site.telephone}`}>{site.displayPhone}</a>
                <ExternalLink href={site.links.reserve}>線上訂位</ExternalLink>
                <ExternalLink href={site.links.line}>LINE 詢問</ExternalLink>
              </div>
            </address>
          </div>
        </section>

        <section className="story-promises page-shell" aria-labelledby="stay-title">
          <p className="section-label">座位與包廂</p>
          <h2 id="stay-title">想坐多久，就坐多久。</h2>
          <ul>
            {stay.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="faq page-shell" aria-labelledby="visit-faq-title">
          <p className="section-label">常見問題</p>
          <h2 id="visit-faq-title">來店前，大家常問的事。</h2>
          <div className="faq-list">
            {visitFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="visit page-shell" aria-labelledby="visit-cta-title">
          <div>
            <p className="section-label">出發吧</p>
            <h2 id="visit-cta-title">先看菜單，或直接導航過來。</h2>
          </div>
          <div className="visit-actions-panel">
            <div className="visit-actions visit-actions--compact">
              <ExternalLink className="action action--primary" href={site.links.menu}>查看最新菜單</ExternalLink>
              <ExternalLink className="action action--secondary" href={site.links.maps}>導航到店</ExternalLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <JsonLd data={structuredData} />
    </div>
  )
}
