import Image from 'next/image';
import { profile, type Publication } from '@/content/site';

export function PublicationCard({ paper }: { paper: Publication }) {
  return (
    <article className="publication" id={paper.id}>
      <a className="paper-image" href={paper.links[0].href} aria-label={`Read ${paper.title}`}>
        <Image src={paper.image} alt={paper.imageAlt} fill sizes="(max-width: 767px) 90vw, 400px" />
      </a>
      <div className="paper-content">
        <h3>{paper.title}</h3>
        <p>
          {paper.authors.map((author, index) => (
            <span key={author}>
              {index > 0 && ', '}
              {author === profile.name ? <strong>{author}</strong> : author}
            </span>
          ))}
        </p>
        <p>
          {paper.links.map((link, index) => (
            <span key={link.href}>
              {index > 0 && ' | '}
              <a href={link.href} aria-label={`${link.label} for ${paper.title}`}>{link.label}</a>
            </span>
          ))}
        </p>
        <p className="paper-venue">
          {paper.venue} · {paper.year}
          {paper.award && <> · <strong>{paper.award}</strong></>}
        </p>
        <p>{paper.summary}</p>
      </div>
    </article>
  );
}
