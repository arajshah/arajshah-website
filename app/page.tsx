// Homepage layout and structured academic profile metadata.
import Image from 'next/image';
import { Header } from '@/components/Header';
import { NewsList } from '@/components/NewsList';
import { ContactIcon, OrganizationWordmark } from '@/components/IdentityMarks';
import { PublicationCard } from '@/components/PublicationCard';
import { profile, publications, experience, honors } from '@/content/site';
import { siteUrl, isPublicSite } from '@/content/url';

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#araj`,
        name: profile.name,
        url: siteUrl,
        email: profile.email,
        description: profile.description,
        affiliation: { '@type': 'CollegeOrUniversity', name: 'Brown University', url: 'https://www.brown.edu/' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Howard University' },
        sameAs: profile.links.map(link => link.href),
        knowsAbout: profile.researchInterests,
      },
      ...publications.map(paper => ({
        '@type': paper.courseReport ? 'Report' : 'ScholarlyArticle',
        headline: paper.title,
        author: paper.authors.map(name => ({ '@type': 'Person', name })),
        url: new URL(paper.links[0].href, siteUrl).href,
        ...(paper.courseReport
          ? { dateCreated: paper.year }
          : paper.venue === 'Manuscript / preprint'
            ? { creativeWorkStatus: 'Preprint' }
            : { datePublished: paper.year, isPartOf: { '@type': 'PublicationVolume', name: paper.venue } }),
      })),
    ],
  };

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
              <p>Sc.M. in Computer Science</p>
              <a className="profile-university" href="https://www.brown.edu/" aria-label="Brown University">
                <OrganizationWordmark name="Brown University" />
              </a>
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
              Hi, I’m a Computer Science Sc.M. student at{' '}
              <a href="https://www.brown.edu/">Brown University</a>.
            </p>
            <p>
              Before Brown, I earned my bachelor’s degree in Computer Science at{' '}
              <a href="https://howard.edu/">Howard University</a>. My undergraduate research focused on mathematical modeling, representation learning, and temporal prediction.
              I was advised by Dr. <a href="https://profiles.howard.edu/katharine-gurski">Katharine Gurski</a> on mathematical modeling of biological dynamics and Dr.{' '}
              <a href="https://profiles.howard.edu/saurav-aryal">Saurav Aryal</a> on learning representations for speech and emotion dynamics.
              I also conducted research on deep learning for medical image analysis under the guidance of Dr. <a href="https://csci100.org/staff/">Vijay Chaudhary</a>.
            </p>
            <p>
              My research lies at the intersection of <strong>reinforcement learning</strong>,{' '}
              <strong>representation learning</strong>, and <strong>planning under uncertainty</strong>,
              with applications to <strong>robot learning</strong>. I’m interested in how intelligent agents represent
              knowledge, adapt learned capabilities, and compose skills to solve unfamiliar problems.
            </p>
            <p>
              My current work focuses on state abstraction and memory under partial observability,
              and inference-time adaptation of learned policies.
            </p>
            <p>
              My background spans computational modeling, neural systems, and applied
              machine learning. I’ve also worked on neural network inference at <strong>Qualcomm</strong>{' '}and held software engineering internships at <strong>Google</strong>.
            </p>
            <p>You can reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
          </section>

          <section id="news">
            <h2>News</h2>
            <NewsList>
              <li><time dateTime="2026-09">Sep 2026</time><span>I started my Computer Science Sc.M. program at <a href="https://www.brown.edu/">Brown University</a>.</span></li>
              <li><time dateTime="2026-05">May 2026</time><span>I was awarded the <a href="https://www.tbp.org/fellowships.cfm">Tau Beta Pi Fellowship</a>. Thank you to <a href="https://www.tbp.org/">Tau Beta Pi</a> for supporting my graduate studies.</span></li>
              <li><time dateTime="2026-05">May 2026</time><span>I joined <a href="https://www.qualcomm.com/">Qualcomm</a> as a Software Engineering Intern, working on neural network inference for <a href="https://www.qualcomm.com/processors/hexagon">Snapdragon’s NPU</a>.</span></li>
              <li><time dateTime="2026-05">May 2026</time><span>I graduated summa cum laude from <a href="https://howard.edu/">Howard University</a> with a 4.0 GPA.</span></li>
              <li><time dateTime="2026-05">May 2026</time><span>Our mammography paper received the Reviewers’ Choice Best Paper Award at <a href="https://iemtronics.org/">IEMTRONICS</a>.</span></li>
              <li><time dateTime="2026-02">Feb 2026</time><span>We completed our <a href="https://aclanthology.org/2026.semeval-1.89/">work on longitudinal valence–arousal prediction</a> for SemEval.</span></li>
              <li><time dateTime="2025-05">May 2025</time><span>I started my internship at <a href="https://www.google.com/">Google</a>, working on Gmail Security.</span></li>
              <li><time dateTime="2025-03">Mar 2025</time><span>Our team won the Machine Learning track at the <a href="https://bisonbytes-2025-hackathon.devpost.com/">Bison Bytes Hackathon</a>.</span></li>
              <li><time dateTime="2024-05">May 2024</time><span>I started my internship at <a href="https://www.google.com/">Google</a>, working on Android.</span></li>
              <li><time dateTime="2023-08">Aug 2023</time><span>I joined the <a href="https://oceanx.org/press-room/oceanx-launches-historic-partnership-with-howard-university/">OceanX Young Explorers Program</a> and participated in a scientific expedition in the North Sea.</span></li>
              <li><time dateTime="2023-05">May 2023</time><span>I joined <a href="https://www.google.com/">Google</a> for my first software engineering internship, working on Google Chat.</span></li>
              <li><time dateTime="2022-08">Aug 2022</time><span>I began my bachelor’s degree in Computer Science at <a href="https://howard.edu/">Howard University</a>.</span></li>
            </NewsList>
          </section>

          <section id="publications">
            <h2>Selected Publications</h2>
            {publications.map(paper => <PublicationCard key={paper.id} paper={paper} />)}
          </section>

          <section id="honors">
            <h2>Honors and Awards</h2>
            <ul className="dated-list">
              {honors.map(([date, title]) => (
                <li key={title}><span className="entry-date">{date}</span><span>{title}</span></li>
              ))}
            </ul>
          </section>

          <section id="education">
            <h2>Education</h2>
            <article className="academic-entry education-entry">
              <div className="entry-heading">
                <h3>Brown University</h3>
                <p className="entry-meta entry-subtitle">Sc.M. in Computer Science</p>
                <span className="entry-period">Aug 2026 – May 2028 (Expected)</span>
              </div>
              <OrganizationWordmark name="Brown University" decorative crestOnly />
              <p className="entry-detail"><a href={profile.links[3].href}>Brown CS profile</a></p>
            </article>
            <article className="academic-entry education-entry">
              <div className="entry-heading">
                <h3>Howard University</h3>
                <p className="entry-meta entry-subtitle">B.Sc. in Computer Science</p>
                <span className="entry-period">Aug 2022 – May 2026</span>
              </div>
              <OrganizationWordmark name="Howard University" decorative />
              <p className="entry-detail">GPA 4.0 / 4.0</p>
            </article>
          </section>

          <section id="experience">
            <h2>Internships</h2>
            {experience.map(entry => (
              <article className="academic-entry internship-entry" key={entry.role}>
                <div className="entry-heading">
                  <h3>{entry.organization}</h3>
                  <p className="entry-meta entry-subtitle">{entry.role}</p>
                  <span className="entry-period">{entry.date}</span>
                </div>
                <OrganizationWordmark name={entry.organization} decorative />
                <p className="entry-detail">{entry.description}</p>
              </article>
            ))}
          </section>

          <footer className="site-footer" aria-label="Site visits">
            <span className="footer-note">Thank you for visiting.</span>
            {isPublicSite && (
              <div
                className="visitor-map"
                aria-label="Visitor map"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                  __html: '<script type="text/javascript" id="mapmyvisitors" src="https://mapmyvisitors.com/map.js?d=hpFdwTuMrOrhAGPnyB_586yzoZ0d4AVpp8aGWtRGd_s&cl=ffffff&w=a"></script>',
                }}
              />
            )}
            <small className="asset-credit">Brown coat of arms: <a href="https://en.wikipedia.org/wiki/Brown_University">Wikipedia</a>.</small>
          </footer>
        </main>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}

