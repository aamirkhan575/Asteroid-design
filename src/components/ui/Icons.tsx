/** Inline SVG icons. All decorative unless a title is passed by the caller. */

type IconProps = { className?: string };

export function ArrowIcon({ className = "arr" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SpeakerIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M15.6 6.2c4.6-.4 9.3 2.3 10.3 6.6 1 4.3-.9 9.6-5.4 11.5-4.5 1.9-10.7.8-12.7-3.3-2-4.1-.5-8.4 1.4-11.2 1.6-2.3 3.9-3.4 6.4-3.6z"
        fill="currentColor"
      />
      <circle cx="19.5" cy="13" r="2" fill="#04050a" />
      <circle cx="13.5" cy="19" r="1.3" fill="#04050a" />
      <ellipse
        cx="16"
        cy="16"
        rx="15"
        ry="5.2"
        transform="rotate(-24 16 16)"
        fill="none"
        stroke="#7fe6ff"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.6a9.4 9.4 0 0 0-8.1 14.2L2.6 21.4l4.7-1.3A9.4 9.4 0 1 0 12 2.6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.7 7.5c.3-.5.6-.5.9-.5h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.6 1 1.4 1.9 2.5 2.5.3.2.4.1.6 0l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.2 1.2-.7 1.6-.5.4-1.4.8-2.6.4-1.6-.5-3.2-1.6-4.4-3.1-1-1.2-1.6-2.4-1.7-3.4-.1-1 .3-1.6.6-1.9z"
        fill="currentColor"
      />
    </svg>
  );
}
