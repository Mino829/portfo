import React from "react";
import { Link } from "react-router-dom";
import { categoryLabel, routeForWork } from "../lib/routes.js";
import {
  ResponsiveImage,
  CARD_IMAGE_SIZES,
  CONTENT_IMAGE_SIZES,
} from "./ResponsiveImage.jsx";

export function WorkImage({ work, priority = false, className = "" }) {
  return (
    <div className={`work-image ${className}`}>
      {work.thumbnail ? (
        <ResponsiveImage
          src={work.thumbnail}
          alt={`${work.title} — 作品ビジュアル`}
          width="1200"
          height="800"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sizes={priority ? CONTENT_IMAGE_SIZES : CARD_IMAGE_SIZES}
          decoding="async"
        />
      ) : (
        // Works without a cover image get a spec-sheet style cover built from
        // their own metadata, so engineering projects still read as designed.
        <div
          className="typographic-cover"
          role="img"
          aria-label={`${work.title}：カバー画像未登録`}
        >
          <div className="cover-path" aria-hidden="true">
            <span>~/work/{work.slug}</span>
            {work.type && <span>{work.type}</span>}
          </div>
          <strong aria-hidden="true">{work.title}</strong>
          <dl className="cover-spec" aria-hidden="true">
            {work.stack.length > 0 && (
              <div>
                <dt>$ stack</dt>
                <dd>{work.stack.slice(0, 4).join(" · ")}</dd>
              </div>
            )}
            {work.year && (
              <div>
                <dt>$ year</dt>
                <dd>{work.year}</dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </div>
  );
}

function projectLinkLabel(kind, href) {
  if (kind === "github") return "GitHubで見る";
  if (kind === "figma") return "Figmaで見る";
  const { hostname, pathname } = new URL(href);
  const host = hostname.replace(/^www\./, "");
  if (host === "shibalab.com") return "ShibaLab公式サイトで見る";
  if (host === "instagram.com") {
    return pathname.startsWith("/reel/") ? "Instagramで映像を見る" : "Instagramで作品を見る";
  }
  if (["youtube.com", "m.youtube.com", "youtu.be"].includes(host)) return "YouTubeで映像を見る";
  return "デモを見る";
}

export function ProjectLinks({ links }) {
  const entries = Object.entries(links).filter(([, href]) => href);
  if (!entries.length) return null;
  return (
    <div className="project-links">
      {entries.map(([kind, href]) => (
        <a key={kind} href={href} target="_blank" rel="noreferrer">
          {projectLinkLabel(kind, href)}
        </a>
      ))}
    </div>
  );
}

export function WorkCard({ work, index }) {
  return (
    <article className="work-card">
      <Link
        className="card-image-link"
        to={routeForWork(work)}
        aria-label={`${work.title}の詳細`}
      >
        <WorkImage work={work} />
        <span className="image-arrow" aria-hidden="true">
          ↗
        </span>
      </Link>
      <div className="card-meta">
        <span>
          {String(index + 1).padStart(2, "0")} / {categoryLabel(work.category)}
        </span>
        <span>{work.year}</span>
      </div>
      <h2>
        <Link to={routeForWork(work)}>{work.title}</Link>
      </h2>
      {work.summary && <p>{work.summary}</p>}
      <div className="tags">
        {work.stack.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}

export function SectionLabel({ number, children }) {
  return (
    <p className="eyebrow section-label">
      <span>{number}</span> / {children}
    </p>
  );
}
