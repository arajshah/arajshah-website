// Homepage layout and structured academic profile metadata.
import Image from 'next/image';
import { Header } from '@/components/Header';
import { PublicationCard } from '@/components/PublicationCard';
import { profile, publications, projects, research, experience, honors } from '@/content/site';
import { siteUrl } from '@/content/url';

export default function Home() {
  const schema={'@context':'https://schema.org','@graph':[{'@type':'Person','@id':`${siteUrl}/#araj`,name:profile.name,url:siteUrl,email:profile.email,description:profile.description,affiliation:{'@type':'CollegeOrUniversity',name:'Brown University',url:'https://www.brown.edu/'},alumniOf:{'@type':'CollegeOrUniversity',name:'Howard University'},sameAs:profile.links.map(l=>l.href),knowsAbout:profile.researchInterests},...publications.map(p=>({'@type':'ScholarlyArticle',headline:p.title,author:p.authors.map(name=>({'@type':'Person',name})),url:p.links[0].href,...(p.venue!=='Manuscript / preprint'?{datePublished:p.year,isPartOf:{'@type':'PublicationVolume',name:p.venue}}:{creativeWorkStatus:'Preprint'})}))]};

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <div className="academic-layout">
        <aside className="profile" aria-label="Araj Shah’s profile">
          <div className="profile-identity">
            <div className="profile-photo relative overflow-hidden">
              <Image
                src="/images/araj-shah.jpg"
                alt={profile.name}
                fill
                sizes="(min-width: 925px) 312px, 163px"
                priority
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                  transform: 'scale(1.625)',
                  transformOrigin: '73% 100%',
                }}
              />
            </div>
            <div>
              <h1>{profile.name}</h1>
              <p>Sc.M. student at Brown University</p>
            </div>
          </div>
          <ul className="profile-links" id="contact">
            <li><span className="profile-icon" aria-hidden="true">●</span> Providence, RI, USA</li>
            <li>
              <a href={`mailto:${profile.email}`}>
                <span className="profile-icon" aria-hidden="true">✉</span> Email
              </a>
            </li>
            {profile.links.map(link => (
              <li key={link.href}>
                <a href={link.href}>
                  <span className="profile-icon" aria-hidden="true">{profileIcons[link.label]}</span> {link.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
        <main id="main" className="academic-content" tabIndex={-1}>
          <section id="about" aria-label="About me">
            <p>
              Hi, I’m {profile.name}, a Computer Science Sc.M. student at{' '}
              <a href="https://www.brown.edu/">Brown University</a>. Before Brown, I earned
              a B.Sc. in Computer Science and a B.A. in Mathematics at Howard University.
            </p>
            <p>
              My research lies at the intersection of <strong>reinforcement learning</strong>,{' '}
              <strong>representation learning</strong>, and <strong>planning under uncertainty</strong>,
              with applications to robot learning. I’m interested in how intelligent agents represent
              knowledge, adapt learned capabilities, and compose skills to solve unfamiliar problems.
            </p>
            <p>
              My current work focuses on state abstraction and memory under partial observability,
              and inference-time adaptation of learned policies.
            </p>
            <p>
              My background spans computational modeling, neural systems, and reproducible
              machine learning. I’ve also worked on neural network inference at Qualcomm
              and held software engineering internships at Google.
            </p>
            <p>You can reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
          </section>

          <section id="news">
            <h2><span aria-hidden="true">🔥</span> News</h2>
            <ul>
              <li><strong>2026</strong> · Started the Computer Science Sc.M. program at Brown University.</li>
              <li><strong>2026</strong> · Received a Tau Beta Pi Fellowship.</li>
              <li><strong>2026</strong> · Our mammography paper received the Reviewers’ Choice Best Paper award at IEMTRONICS.</li>
              <li><strong>2026</strong> · Published work on longitudinal valence–arousal prediction at SemEval.</li>
              <li><strong>2025</strong> · Won the Machine Learning track at Bison Bytes.</li>
            </ul>
          </section>

          <section id="publications">
            <h2><span aria-hidden="true">📝</span> Selected Publications</h2>
            {publications.map(paper => <PublicationCard key={paper.id} paper={paper} />)}
          </section>

          <section id="honors">
            <h2><span aria-hidden="true">🎖</span> Honors and Awards</h2>
            <ul>
              {honors.map(([year, title]) => <li key={title}><strong>{year}</strong> · {title}</li>)}
            </ul>
          </section>

          <section id="education">
            <h2><span aria-hidden="true">📖</span> Education</h2>
            <article className="academic-entry">
              <h3>Brown University</h3>
              <p>Sc.M. in Computer Science · Aug 2026–May 2028 (expected)</p>
              <p><a href={profile.links[3].href}>Brown CS profile</a></p>
            </article>
            <article className="academic-entry">
              <h3>Howard University</h3>
              <p>B.Sc. in Computer Science and B.A. in Mathematics · Aug 2022–May 2026</p>
              <p>GPA 4.0 / 4.0</p>
            </article>
          </section>

          <section id="experience">
            <h2><span aria-hidden="true">💻</span> Internships</h2>
            {experience.map(entry => (
              <article className="academic-entry" key={entry.role}>
                <h3>{entry.organization}</h3>
                <p>{entry.role} · {entry.date}</p>
                <p>{entry.description}</p>
              </article>
            ))}
          </section>

          <section id="research">
            <h2><span aria-hidden="true">🔬</span> Research Experience</h2>
            {research.map(entry => (
              <article className="academic-entry" key={entry.title}>
                <h3>{entry.title}</h3>
                <p>{entry.detail} · {entry.date}</p>
                <p>{entry.description}</p>
              </article>
            ))}
          </section>

          <section id="projects">
            <h2><span aria-hidden="true">🛠</span> Selected Projects</h2>
            {projects.map(project => (
              <article className="academic-entry" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.category} · {project.meta}</p>
                <p>{project.description}</p>
                {project.href && <p><a href={project.href} aria-label={`Code for ${project.title}`}>Code</a></p>}
              </article>
            ))}
          </section>
        </main>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}

const profileIcons: Record<string, string> = {
  'Google Scholar': '◆',
  GitHub: '◉',
  LinkedIn: 'in',
  'Brown CS': '↗',
};
