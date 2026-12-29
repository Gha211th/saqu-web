/**
 * Kumpulan ikon SVG ringan tanpa dependency tambahan.
 * Semua ikon dekoratif memakai aria-hidden="true".
 */

function BaseIcon({ className = "h-5 w-5", children, viewBox = "0 0 24 24", fill = "none" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill={fill}
      stroke={fill === "none" ? "currentColor" : "none"}
      strokeWidth={fill === "none" ? 2 : undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function MenuIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </BaseIcon>
  );
}

export function CloseIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </BaseIcon>
  );
}

export function ImagePlaceholderIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18" />
    </BaseIcon>
  );
}

export function HeartIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M12 20s-7.5-4.5-9.2-9C1.5 7.5 4 4 7.5 4c2 0 3.6 1 4.5 2.5C12.9 5 14.5 4 16.5 4 20 4 22.5 7.5 21.2 11c-1.7 4.5-9.2 9-9.2 9Z" />
    </BaseIcon>
  );
}

export function CompassIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z" />
    </BaseIcon>
  );
}

export function FlaskIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M10 3v6l-5.2 9.1A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 9V3" />
      <path d="M8.5 3h7" />
      <path d="M7.5 15h9" />
    </BaseIcon>
  );
}

export function SproutIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M12 21v-8" />
      <path d="M12 13C12 8.5 8.5 5 4 5c0 4.5 3.5 8 8 8Z" />
      <path d="M12 13c0-3.5 3-6.5 7-6.5 0 3.5-3 6.5-7 6.5Z" />
      <path d="M8 21h8" />
    </BaseIcon>
  );
}

export function BookOpenIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2Z" />
      <path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7Z" />
    </BaseIcon>
  );
}

export function LeafIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M19 4C11 4 5 10 5 18c0 .7.1 1.4.2 2 .6.1 1.3.2 2 .2 8 0 14-6 14-14 0-.7-.1-1.5-.2-2.2Z" />
      <path d="M5 19c4-4 8-7 12-9" />
    </BaseIcon>
  );
}

export function SparklesIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
      <path d="M19 16v4" />
      <path d="M17 18h4" />
    </BaseIcon>
  );
}

export function UsersIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 19a6 6 0 0 1 12 0" />
      <circle cx="17" cy="9.5" r="2.5" />
      <path d="M15.5 19a4.5 4.5 0 0 1 5.5-3.9" />
    </BaseIcon>
  );
}

export function WhatsAppIcon({ className }) {
  return (
    <BaseIcon className={className} fill="currentColor">
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.2 21.8l4.8-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.8.8-2.7-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.7-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.2.8 2.3.9 2.4.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3Z" />
    </BaseIcon>
  );
}

export function MapPinIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </BaseIcon>
  );
}

export function CalendarIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4" />
      <path d="M8 3v4" />
      <path d="M3 10h18" />
    </BaseIcon>
  );
}

export function ArrowRightIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </BaseIcon>
  );
}

export function ChevronLeftIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="m15 18-6-6 6-6" />
    </BaseIcon>
  );
}

export function ChevronRightIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="m9 18 6-6-6-6" />
    </BaseIcon>
  );
}

export function CheckCircleIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </BaseIcon>
  );
}

export function ExternalLinkIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M14 4h6v6" />
      <path d="M10 14 20 4" />
      <path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4" />
    </BaseIcon>
  );
}

export function SocialIcon({ id, className = "h-5 w-5" }) {
  if (id === "youtube") {
    return (
      <BaseIcon className={className}>
        <rect x="3" y="6" width="18" height="12" rx="3.5" />
        <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
      </BaseIcon>
    );
  }
  if (id === "instagram") {
    return (
      <BaseIcon className={className}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
      </BaseIcon>
    );
  }
  return (
    <BaseIcon className={className} fill="currentColor">
      <path d="M13.6 21v-8.1h2.7l.4-3.2h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.6v3.2h2.7V21h3.3Z" />
    </BaseIcon>
  );
}

export function PillarIcon({ name, className = "h-6 w-6" }) {
  switch (name) {
    case "heart":
      return <HeartIcon className={className} />;
    case "compass":
      return <CompassIcon className={className} />;
    case "flask":
      return <FlaskIcon className={className} />;
    case "sprout":
      return <SproutIcon className={className} />;
    case "book":
      return <BookOpenIcon className={className} />;
    case "leaf":
      return <LeafIcon className={className} />;
    case "sparkles":
      return <SparklesIcon className={className} />;
    case "users":
      return <UsersIcon className={className} />;
    default:
      return <LeafIcon className={className} />;
  }
}
