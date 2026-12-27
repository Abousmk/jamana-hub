const ICONS = {
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  Threads: (
    <>
      <path d="M12 4.2c-3.6 0-6.3 2.4-6.3 6.1 0 2.4 1.2 4.2 3.2 5.1" />
      <path d="M8.2 16.8c1.1.7 2.4 1 3.8 1 3.7 0 6.4-2.5 6.4-6.3 0-3.5-2.2-5.8-5.5-5.8-2.2 0-3.8 1.1-4.5 2.8" />
      <path d="M9.4 12.2c.7 1.5 2 2.3 3.6 2.3 2 0 3.3-1.1 3.3-2.7 0-1.5-1.2-2.5-3-2.5-1.1 0-2 .4-2.5 1.1" />
    </>
  ),
  TikTok: (
    <>
      <path d="M14.2 4.5v9.1a3.7 3.7 0 1 1-3.2-3.7" />
      <path d="M14.2 8.1c1.3 1.5 3 2.3 5 2.4" />
    </>
  ),
  YouTube: (
    <>
      <rect x="3" y="6.5" width="18" height="11" rx="3" />
      <path d="M11 10.2v4.6l4-2.3z" fill="currentColor" stroke="none" />
    </>
  ),
};

export default function SocialIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name] || ICONS.Instagram}
    </svg>
  );
}
