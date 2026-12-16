// Homepage layout and structured academic profile metadata.
import Image from 'next/image';
import { Header } from '@/components/Header';
import { ContactIcon, OrganizationMark, OrganizationWordmark } from '@/components/IdentityMarks';
import { PublicationCard } from '@/components/PublicationCard';
import { profile, publications, projects, research, experience, honors } from '@/content/site';
import { siteUrl, isPublicSite } from '@/content/url';

export default function Home() {
  const schema={'@context':'https://schema.org','@graph':[{'@type':'Person','@id':`${siteUrl}/#araj`,name:profile.name,url:siteUrl,email:profile.email,description:profile.description,affiliation:{'@type':'CollegeOrUniversity',name:'Brown University',url:'https://www.brown.edu/'},alumniOf:{'@type':'CollegeOrUniversity',name:'Howard University'},sameAs:profile.links.map(l=>l.href),knowsAbout:profile.researchInterests},...publications.map(p=>({'@type':'ScholarlyArticle',headline:p.title,author:p.authors.map(name=>({'@type':'Person',name})),url:p.links[0].href,...(p.venue!=='Manuscript / preprint'?{datePublished:p.year,isPartOf:{'@type':'PublicationVolume',name:p.venue}}:{creativeWorkStatus:'Preprint'})}))]};

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="academic-layout">
        <Header />
        <aside className="profile" aria-label="Araj Shah’s profile">
          <div className="profile-identity">
            <Image
              className="profile-photo"
              src="/images/araj-shah-portrait.webp"
              alt={profile.name}
              width={576}
              height={576}
              sizes="(min-width: 925px) 144px, 75px"
              priority
            />
            <div>
              <h1>{profile.name}</h1>
              <a className="profile-university" href="https://www.brown.edu/" aria-label="Brown University">
                <OrganizationWordmark name="Brown University" />
              </a>
              <p>Sc.M. in Computer Science</p>
            </div>
          </div>
          <p className="profile-location"><ContactIcon name="Location" /> Providence, RI, USA</p>
          <ul className="profile-links" id="contact" aria-label="Contact and academic profiles">
            <li>
              <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                <ContactIcon name="Email" />
              </a>
            </li>
            {profile.links.map(link => (
              <li key={link.href}>
                <a href={link.href} aria-label={link.label} title={link.label}>
                  <ContactIcon name={link.label} />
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
            <h2>News</h2>
            <ul className="dated-list">
              <li><time dateTime="2026">2026</time><span>Started the Computer Science Sc.M. program at Brown University.</span></li>
              <li><time dateTime="2026">2026</time><span>Received a Tau Beta Pi Fellowship.</span></li>
              <li><time dateTime="2026">2026</time><span>Our mammography paper received the Reviewers’ Choice Best Paper award at IEMTRONICS.</span></li>
              <li><time dateTime="2026">2026</time><span>Published work on longitudinal valence–arousal prediction at SemEval.</span></li>
              <li><time dateTime="2025">2025</time><span>Won the Machine Learning track at Bison Bytes.</span></li>
            </ul>
          </section>

          <section id="publications">
            <h2>Selected Publications</h2>
            {publications.map(paper => <PublicationCard key={paper.id} paper={paper} />)}
          </section>

          <section id="honors">
            <h2>Honors and Awards</h2>
            <ul className="dated-list">
              {honors.map(([year, title]) => (
                <li key={title}><span className="entry-date">{year}</span><span>{title}</span></li>
              ))}
            </ul>
          </section>

          <section id="education">
            <h2>Education</h2>
            <article className="academic-entry education-entry">
              <div>
                <h3>Brown University</h3>
                <p className="entry-meta">Sc.M. in Computer Science · Aug 2026–May 2028 (expected)</p>
                <p><a href={profile.links[3].href}>Brown CS profile</a></p>
              </div>
              <OrganizationWordmark name="Brown University" decorative wordmarkOnly />
            </article>
            <article className="academic-entry education-entry">
              <div>
                <h3>Howard University</h3>
                <p className="entry-meta">B.Sc. in Computer Science and B.A. in Mathematics · Aug 2022–May 2026</p>
                <p>GPA 4.0 / 4.0</p>
              </div>
              <OrganizationWordmark name="Howard University" decorative />
            </article>
          </section>

          <section id="experience">
            <h2>Internships</h2>
            {experience.map(entry => (
              <article className="academic-entry internship-entry" key={entry.role}>
                <div>
                  <h3>{entry.organization}</h3>
                  <p className="entry-meta">{entry.role} <span className="meta-separator">·</span> {entry.date}</p>
                  <p>{entry.description}</p>
                </div>
                <OrganizationWordmark name={entry.organization} decorative />
              </article>
            ))}
          </section>

          <section id="research">
            <h2>Research Experience</h2>
            {research.map(entry => (
              <article className="academic-entry" key={entry.title}>
                <h3>{entry.title}</h3>
                <p className="entry-affiliation">
                  {entry.detail.startsWith('Howard University') && <OrganizationMark name="Howard University" small />}
                  {entry.detail} · {entry.date}
                </p>
                <p>{entry.description}</p>
              </article>
            ))}
          </section>

          <section id="projects">
            <h2>Selected Projects</h2>
            {projects.map(project => (
              <article className="academic-entry" key={project.title}>
                <h3>{project.title}</h3>
                <p className="entry-affiliation">
                  {project.meta.startsWith('Howard University') && <OrganizationMark name="Howard University" small />}
                  {project.category} · {project.meta}
                </p>
                <p>{project.description}</p>
                {project.href && <p><a href={project.href} aria-label={`Code for ${project.title}`}>Code</a></p>}
              </article>
            ))}
          </section>
          <footer className="site-footer" aria-label="Site visits">
            <span className="footer-note">Thank you for visiting.</span>
            {isPublicSite && (
              <a className="visit-counter" href="https://hits.sh/arajshah.github.io/" aria-label="View site visit statistics">
                <Image
                  src="https://hits.sh/arajshah.github.io.svg?view=total&style=flat-square&label=Page%20views&labelColor=625e65&color=34465c"
                  alt="Total page views"
                  width={112}
                  height={20}
                  unoptimized
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </a>
            )}
            <small className="asset-credit">Brown coat of arms: <a href="https://commons.wikimedia.org/wiki/File:Brown_Coat_of_Arms.svg">Hstoops</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> (unmodified).</small>
          </footer>
        </main>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}

