import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

const SOCIAL_LINKS = [
  {
    href: YOUTUBE_URL,
    label: "YouTube",
    icon: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.8 3.3Z",
  },
  {
    href: INSTAGRAM_URL,
    label: "Instagram",
    icon: "M7.5 1.5h9a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6h-9a6 6 0 0 1-6-6v-9a6 6 0 0 1 6-6Zm0 2.2a3.8 3.8 0 0 0-3.8 3.8v9a3.8 3.8 0 0 0 3.8 3.8h9a3.8 3.8 0 0 0 3.8-3.8v-9a3.8 3.8 0 0 0-3.8-3.8ZM12 6.6a5.4 5.4 0 1 1 0 10.8 5.4 5.4 0 0 1 0-10.8Zm0 2.2a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.7-3.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z",
  },
];

export function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  return (
    <ul className={`flex flex-wrap ${showLabels ? "gap-x-6" : ""}`}>
      {SOCIAL_LINKS.map(({ href, label, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 min-w-11 items-center justify-center gap-2.5 text-lg font-semibold hover:text-accent"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className="size-6">
              <path d={icon} />
            </svg>
            <span className={showLabels ? "pt-1" : "sr-only"}>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
