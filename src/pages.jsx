import React, { useSyncExternalStore } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { works } from "./data/works.js";
import { siteContent } from "./data/site.js";
import { writings } from "./data/writing.js";
import { categoryLabel, routeForWork } from "./lib/routes.js";
import { WorkCard, WorkImage, SectionLabel, ProjectLinks } from "./components/Work.jsx";
import { NotionBody } from "./components/NotionBody.jsx";
import { ContentHeading } from "./components/ContentHeading.jsx";
import {
  ResponsiveImage,
  CONTENT_IMAGE_SIZES,
  CARD_IMAGE_SIZES,
} from "./components/ResponsiveImage.jsx";

// Nodes and links of a small mesh network, in a 100×100 box. The highlighted
// node is the one the links are drawn out from in the entrance animation.
const MESH_NODES = [
  [22, 30], [50, 18], [78, 34], [36, 56], [66, 62], [26, 82], [80, 84],
];
const MESH_LINKS = [
  [1, 0], [1, 2], [1, 3], [0, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 6],
];

function HeroMark() {
  return (
    <div className="hero-mark" aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">
        {MESH_LINKS.map(([from, to], index) => {
          const [x1, y1] = MESH_NODES[from];
          const [x2, y2] = MESH_NODES[to];
          return (
            <line
              key={`${from}-${to}`}
              className="mesh-link"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              pathLength="1"
              style={{ animationDelay: `${260 + index * 70}ms` }}
            />
          );
        })}
        {MESH_NODES.map(([cx, cy], index) => (
          <circle
            key={`${cx}-${cy}`}
            className={index === 1 ? "mesh-node origin" : "mesh-node"}
            cx={cx}
            cy={cy}
            r={index === 1 ? 5 : 3.6}
            style={{ animationDelay: `${200 + index * 60}ms` }}
          />
        ))}
      </svg>
    </div>
  );
}

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function Home() {
  const featured = works.filter((work) => work.featured);
  const selected = (featured.length ? featured : works).slice(0, 3);
  const lead = selected[0];
  const identity = siteContent["site.identity"];
  const hero = siteContent["home.hero"];
  const about = siteContent["home.about"];
  return (
    <>
      <section className="hero container">
        <div className="hero-title">
          <h1 aria-label={hero.heading.replace(/\s+/g, " ")}>
            <ContentHeading text={hero.heading} animated accentDot />
          </h1>
          <HeroMark />
        </div>
        <div className="hero-bottom">
          <div>
            {hero.label && <p className="eyebrow cms-text">{hero.label}</p>}
            {hero.text && (
              <p className="hero-statement cms-text">{hero.text}</p>
            )}
          </div>
          <div className="hero-aside">
            {hero.detail && <p className="cms-text">{hero.detail}</p>}
            {lead && (
              <a className="text-link" href="#selected-heading">
                代表作を見る
              </a>
            )}
          </div>
        </div>
      </section>
      <section
        className="container selected-section"
        aria-labelledby="selected-heading"
      >
        <div className="section-top">
          <h2 id="selected-heading" className="eyebrow" tabIndex={-1}>
            {featured.length ? "FEATURED WORKS" : "SELECTED PROJECTS"}
          </h2>
          <Link className="text-link" to="/work">
            ALL WORKS <span aria-hidden="true">↗</span>
          </Link>
        </div>
        {lead ? (
          <article className="featured-work">
            <span className="project-number">01</span>
            <Link
              className="featured-image"
              to={routeForWork(lead)}
              aria-label={`${lead.title}の詳細`}
            >
              <WorkImage work={lead} />
            </Link>
            <div className="featured-copy">
              <p className="eyebrow">
                {[categoryLabel(lead.category), lead.year].filter(Boolean).join(" / ")}
              </p>
              <h3>
                <Link to={routeForWork(lead)}>{lead.title}</Link>
              </h3>
              {lead.summary && <p className="japanese">{lead.summary}</p>}
              {(lead.role || lead.stack.length > 0) && (
                <dl className="featured-facts">
                  {lead.role && (
                    <>
                      <dt>担当</dt>
                      <dd>{lead.role}</dd>
                    </>
                  )}
                  {lead.stack.length > 0 && (
                    <>
                      <dt>使用技術</dt>
                      <dd>{lead.stack.join(" / ")}</dd>
                    </>
                  )}
                </dl>
              )}
              <Link className="text-link" to={routeForWork(lead)}>
                制作の詳細を見る
              </Link>
            </div>
          </article>
        ) : (
          <p className="empty-message">公開されている作品はありません。</p>
        )}
        {selected.slice(1).map((work, index) => (
          <Link className="project-row" key={work.slug} to={routeForWork(work)}>
            <div className="row-preview" aria-hidden="true">
              {work.thumbnail ? (
                <ResponsiveImage
                  src={work.thumbnail}
                  alt=""
                  sizes="(max-width: 640px) 80px, 140px"
                />
              ) : (
                <span>{String(index + 2).padStart(2, "0")}</span>
              )}
            </div>
            <div className="row-copy">
              <p className="eyebrow">
                {[categoryLabel(work.category), work.year].filter(Boolean).join(" / ")}
              </p>
              <h3>{work.title}</h3>
            </div>
            {work.summary && <p className="row-summary">{work.summary}</p>}
          </Link>
        ))}
        <div className="folio">
          <span className="cms-text">
            {identity.heading}
            {identity.label && ` — ${identity.label}`}
          </span>
          <span>01 / 04</span>
        </div>
      </section>
      <Practice />
      {about && (
        <section className="container about-section">
          {about.label && (
            <SectionLabel number="03">
              <span className="cms-text">{about.label}</span>
            </SectionLabel>
          )}
          {about.heading && (
            <h2 className="section-heading">
              <ContentHeading text={about.heading} />
            </h2>
          )}
          {(about.text || about.linkLabel) && (
            <div className="about-copy">
              {about.text && <p className="cms-text">{about.text}</p>}
              {about.linkLabel && (
                <Link className="text-link cms-text" to="/about">
                  {about.linkLabel} ↗
                </Link>
              )}
            </div>
          )}
          {about.detail && (
            <div className="signature cms-text">
              <span />
              {about.detail}
            </div>
          )}
        </section>
      )}
    </>
  );
}

export function Practice() {
  const intro = siteContent["practice.intro"];
  const cards = [
    ["practice.engineering", "engineering", "/work?category=app"],
    ["practice.creative", "creative", "/work?category=design"],
  ].filter(([key]) => siteContent[key]);
  if (!intro && cards.length === 0) return null;
  return (
    <section className="container practice-section">
      {intro && (
        <>
          {intro.label && (
            <SectionLabel number="02">
              <span className="cms-text">{intro.label}</span>
            </SectionLabel>
          )}
          {intro.heading && (
            <h2 className="section-heading">
              <ContentHeading text={intro.heading} />
            </h2>
          )}
          {intro.text && <p className="section-deck cms-text">{intro.text}</p>}
        </>
      )}
      {cards.length > 0 && (
        <div className="practice-grid">
          {cards.map(([key, className, destination]) => {
            const card = siteContent[key];
            return (
              <article key={key} className={`practice-card ${className}`}>
                {card.label && <p className="eyebrow cms-text">{card.label}</p>}
                {card.heading && (
                  <h3>
                    <ContentHeading text={card.heading} />
                  </h3>
                )}
                {card.detail && (
                  <p className="eyebrow cms-text">{card.detail}</p>
                )}
                {card.text && <p className="cms-text">{card.text}</p>}
                {card.linkLabel && (
                  <Link className="text-link cms-text" to={destination}>
                    {card.linkLabel} ↗
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export function WorkIndex() {
  const [params, setParams] = useSearchParams();
  // Static HTML has no query string. Match it during hydration, then apply
  // bookmarked filters without replacing the server-rendered page.
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    clientSnapshot,
    serverSnapshot,
  );
  const category = (hydrated && params.get("category")) || "all";
  const categories = [...new Set(works.map((work) => work.category))];
  const filtered =
    category === "all"
      ? works
      : works.filter((work) => work.category === category);
  return (
    <section className="container archive page-section">
      <SectionLabel number="01">WORK INDEX</SectionLabel>
      <div className="page-title-row">
        <h1>
          SELECTED
          <br />
          WORKS<span className="accent-dot">.</span>
        </h1>
        <p className="cms-text">
          {siteContent["site.identity"].detail}
          <br />
          制作の意図と、実装の記録。
        </p>
      </div>
      <div className="filter-bar">
        <div
          className="category-filters"
          role="group"
          aria-label="作品カテゴリ"
        >
          {["all", ...categories].map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={value === category}
              onClick={() =>
                setParams(value === "all" ? {} : { category: value })
              }
            >
              {value === "all" ? "All" : categoryLabel(value)}
            </button>
          ))}
        </div>
        <p className="eyebrow" role="status">
          {String(filtered.length).padStart(2, "0")} PROJECTS
        </p>
      </div>
      {filtered.length ? (
        <div className="work-grid">
          {filtered.map((work, index) => (
            <WorkCard key={work.slug} work={work} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-message">
          <p>このカテゴリの公開作品はありません。</p>
          <Link className="text-link" to="/work">
            すべての作品を見る ↗
          </Link>
        </div>
      )}
    </section>
  );
}

// Split a case study into sections at each top-level Notion "Heading 1/2",
// so long write-ups get numbered sections and a table of contents.
function caseSections(blocks = []) {
  const sections = [];
  for (const block of blocks) {
    if (block.type === "heading_1" || block.type === "heading_2") {
      sections.push({
        id: `section-${sections.filter((item) => item.title).length + 1}`,
        title: (block.richText || []).map((span) => span.text).join(""),
        blocks: block.children?.length ? [...block.children] : [],
      });
    } else if (sections.length) {
      sections[sections.length - 1].blocks.push(block);
    } else {
      sections.push({ id: "section-intro", title: "", blocks: [block] });
    }
  }
  return sections;
}

export function WorkDetail() {
  const { slug } = useParams();
  const work = works.find((item) => item.slug === slug);
  if (!work) return <NotFound work />;
  const related = works
    .filter((item) => item.slug !== slug && item.category === work.category)
    .slice(0, 2);
  const sections = caseSections(work.body);
  const toc = sections.filter((section) => section.title);
  const index = works.indexOf(work);
  const next = works.length > 1 ? works[(index + 1) % works.length] : null;
  const metadata = [
    ["担当", work.role],
    ["使用技術", work.stack.join(" / ")],
    ["制作状況", work.status],
  ].filter(([, value]) => value);
  return (
    <article className="container project-detail page-section">
      <Link className="text-link back-link" to="/work">
        作品一覧へ
      </Link>
      <div className="detail-overview">
        <header className="detail-title">
          <p className="eyebrow">
            {[categoryLabel(work.category), work.type, work.year].filter(Boolean).join(" / ")}
          </p>
          <h1>{work.title}</h1>
          {work.summary && <p className="detail-summary">{work.summary}</p>}
          <ProjectLinks links={work.links} />
        </header>
        {metadata.length > 0 && (
          <dl className="project-metadata">
            {metadata.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {work.thumbnail && <WorkImage work={work} priority className="detail-cover" />}
      {work.images?.length > 0 && (
        <section className="gallery" aria-label="作品ギャラリー">
          {work.images.map((image, index) => (
            <figure key={`${image}-${index}`}>
              <ResponsiveImage
                src={image}
                alt={`${work.title} — 制作資料 ${index + 1}`}
                sizes={
                  work.images.length === 1
                    ? CONTENT_IMAGE_SIZES
                    : CARD_IMAGE_SIZES
                }
              />
            </figure>
          ))}
        </section>
      )}
      {work.points?.length > 0 && (
        <section className="case-highlights" aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className="eyebrow">
            HIGHLIGHTS
          </h2>
          <ol>
            {work.points.map((point, index) => (
              <li key={point}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {sections.length > 0 && (
        <div className={toc.length > 1 ? "case-layout" : "case-layout single"}>
          {toc.length > 1 && (
            <nav className="case-toc" aria-label="この作品の目次">
              <p className="eyebrow">CONTENTS</p>
              <ol>
                {toc.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="case-body">
            {sections.map((section) => {
              const number = toc.indexOf(section) + 1;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="case-section"
                  aria-labelledby={section.title ? `${section.id}-title` : undefined}
                >
                  {section.title && (
                    <header>
                      <span aria-hidden="true">
                        {String(number).padStart(2, "0")}
                      </span>
                      <h2 id={`${section.id}-title`}>{section.title}</h2>
                    </header>
                  )}
                  <div className="notion-body">
                    <NotionBody blocks={section.blocks} />
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
      {next && (
        <Link className="next-project" to={routeForWork(next)}>
          <span className="eyebrow">NEXT PROJECT</span>
          <strong>{next.title}</strong>
          <span className="next-arrow" aria-hidden="true">→</span>
        </Link>
      )}
      {related.length > 0 && (
        <section className="related">
          <div className="section-top">
            <h2 className="eyebrow">RELATED WORKS</h2>
            <Link className="text-link" to="/work">
              ALL WORKS ↗
            </Link>
          </div>
          <div className="work-grid">
            {related.map((item, index) => (
              <WorkCard key={item.slug} work={item} index={index} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export function About() {
  const intro = siteContent["about.intro"];
  const credits = Object.values(siteContent).filter((row) =>
    row.key.startsWith("about.credit."),
  );
  return (
    <section className="container page-section about-page">
      {intro.label && (
        <SectionLabel number="03">
          <span className="cms-text">{intro.label}</span>
        </SectionLabel>
      )}
      <h1>
        <ContentHeading text={intro.heading} accentDot />
      </h1>
      {intro.text && <p className="about-intro cms-text">{intro.text}</p>}
      {intro.detail && (
        <p className="about-description cms-text">{intro.detail}</p>
      )}
      {intro.body?.length > 0 && (
        <div className="notion-body">
          <NotionBody blocks={intro.body} />
        </div>
      )}
      {credits.length > 0 && (
        <dl className="credit-list">
          {credits.map((credit) => (
            <div key={credit.key}>
              <dt className="eyebrow cms-text">{credit.label}</dt>
              <dd className="cms-text">{credit.text}</dd>
            </div>
          ))}
        </dl>
      )}
      <Practice />
    </section>
  );
}

export const labWorks = works.filter(
  (work) =>
    ["lab", "experiment", "research"].includes(work.category.toLowerCase()) ||
    work.type.toLowerCase() === "experiment",
);

export function Lab() {
  return (
    <section className="container page-section lab-page">
      <SectionLabel number="04">RESEARCH / EXPERIMENTS</SectionLabel>
      <h1>
        THE LAB<span className="accent-dot">.</span>
      </h1>
      <p className="about-intro">
        仕組みを観察し、
        <br />
        つくりながら理解する。
      </p>
      <p className="about-description">
        分散システム、ネットワーク、Go、Linux。技術実験と研究ノートのための場所。Notionで公開した実験作品をここに記録します。
      </p>
      {labWorks.length > 0 ? (
        <div className="work-grid">
          {labWorks.map((work, index) => (
            <WorkCard key={work.slug} work={work} index={index} />
          ))}
        </div>
      ) : (
        <div className="lab-empty">
          <span className="status-dot" aria-hidden="true" />
          <p>公開済みの実験ノートはまだありません。</p>
          <Link className="text-link" to="/work?category=app">
            ENGINEERING WORKS ↗
          </Link>
        </div>
      )}
    </section>
  );
}

export function Writing() {
  return (
    <section className="container page-section">
      <SectionLabel number="02">WRITING</SectionLabel>
      <h1>
        WRITING<span className="accent-dot">.</span>
      </h1>
      {writings.length > 0 ? (
        <ul className="writing-list">
          {writings.map((item) => (
            <li key={item.id}>
              <a href={item.url} target="_blank" rel="noreferrer">
                <p className="eyebrow writing-date">
                  <time dateTime={item.date}>{item.date.replaceAll("-", ".")}</time>
                  {item.pinned && <span className="writing-pin">PINNED</span>}
                </p>
                <div>
                  <h2>{item.title}</h2>
                  {item.comment && <p className="cms-text">{item.comment}</p>}
                </div>
                <p className="eyebrow writing-outlet">
                  {[item.category, item.outlet].filter(Boolean).join(" / ")}{" "}
                  <span aria-hidden="true">↗</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">公開されている記事はまだありません。</p>
      )}
    </section>
  );
}

export function NotFound({ work = false }) {
  return (
    <section className="container page-section not-found">
      <SectionLabel number="404">
        {work ? "WORK NOT FOUND" : "PAGE NOT FOUND"}
      </SectionLabel>
      <h1>
        NOT HERE<span className="accent-dot">.</span>
      </h1>
      <p>
        {work
          ? "この作品は公開されていないか、URLが変更されています。"
          : "ページが見つかりません。"}
      </p>
      <Link className="text-link" to={work ? "/work" : "/"}>
        {work ? "WORK INDEX" : "BACK TO HOME"} ↗
      </Link>
    </section>
  );
}
