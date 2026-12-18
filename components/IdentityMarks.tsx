// Maps institution and company names to their domains for identity marks.
import Image from 'next/image';

const domains: Record<string, string> = {
  'Brown University': 'brown.edu',
  'Howard University': 'howard.edu',
  Qualcomm: 'qualcomm.com',
  Google: 'google.com',
};

export function OrganizationMark({ name, small = false }: { name: string; small?: boolean }) {
  const domain = domains[name];
  if (!domain) return null;
  const size = small ? 18 : 40;
  return (
    <Image
      className={small ? 'organization-mark organization-mark-small' : 'organization-mark'}
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
      alt=""
      width={size}
      height={size}
      unoptimized
      referrerPolicy="no-referrer"
    />
  );
}

// Full, unmodified wordmarks from the organizations' published artwork.
// The Google 2015 mark matches the 2023–2025 internship dates.
const wordmarks: Record<string, { src: string; width: number; height: number }> = {
  'Howard University': {
    src: 'https://ouc.howard.edu/sites/ouc.howard.edu/files/styles/large/public/2024-06/HOWARD_CLOCKTOWER_LOGO_HORIZONTAL.png?itok=6yCL43vC',
    width: 480, height: 201,
  },
  Google: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    width: 272, height: 92,
  },
  Qualcomm: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Qualcomm-Logo.svg',
    width: 512, height: 94,
  },
};

export function OrganizationWordmark({ name, decorative = false, crestOnly = false }: { name: string; decorative?: boolean; crestOnly?: boolean }) {
  // Exact coat of arms used in the English Wikipedia Brown University infobox.
  if (name === 'Brown University') {
    return (
      <span className={crestOnly ? 'organization-wordmark brown-signature brown-crest-only' : 'organization-wordmark brown-signature'} aria-hidden={decorative || undefined}>
        <Image
          src="https://upload.wikimedia.org/wikipedia/en/thumb/5/50/Shield_of_Brown_University.svg/330px-Shield_of_Brown_University.svg.png"
          alt={crestOnly && !decorative ? 'Brown University coat of arms' : ''}
          width={330}
          height={528}
          unoptimized
          referrerPolicy="no-referrer"
        />
        {!crestOnly && <span>Brown University</span>}
      </span>
    );
  }
  const mark = wordmarks[name];
  if (!mark) return null;
  return (
    <Image
      className="organization-wordmark"
      src={mark.src}
      width={mark.width}
      height={mark.height}
      alt={decorative ? '' : name}
      unoptimized
      referrerPolicy="no-referrer"
    />
  );
}

export function ContactIcon({ name }: { name: string }) {
  if (name === 'GitHub') {
    return <svg className="profile-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.64 1.22 3.28.93.1-.73.4-1.22.72-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;
  }
  if (name === 'LinkedIn') {
    return <svg className="profile-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.3-.5-2-1.5-2-1.2 0-1.8.8-1.8 2V19h-3V9h2.9v1.4A3.5 3.5 0 0 1 15.7 9c2.2 0 3.3 1.4 3.3 4V19Z"/></svg>;
  }
  return (
    <svg className="profile-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {name === 'Email' ? <><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3 6 9 7 9-7"/></>
        : name === 'Location' ? <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>
        : name === 'Google Scholar' ? <><path d="m2 9 10-5 10 5-10 5-10-5ZM6 11v6c3.5 3 8.5 3 12 0v-6M22 9v7"/></>
        : <><path d="M3 21h18M5 21V9h14v12M3 9l9-6 9 6M9 12v5M15 12v5"/></>}
    </svg>
  );
}
