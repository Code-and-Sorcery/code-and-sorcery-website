import { GitHubIcon, LinkedInIcon, ResumeIcon } from "@/components/Icons";
import { SOCIALS } from "@/content/i18n";
import { cn } from "@/lib/utils";

export function SocialLinks({
  resumeLabel,
  className,
}: {
  /** Translated: "Résumé" in English, "CV" in French. */
  resumeLabel: string;
  className?: string;
}) {
  const links = [
    { key: "github", href: SOCIALS.github, label: "GitHub", Icon: GitHubIcon },
    {
      key: "linkedin",
      href: SOCIALS.linkedin,
      label: "LinkedIn",
      Icon: LinkedInIcon,
    },
    { key: "resume", href: SOCIALS.resume, label: resumeLabel, Icon: ResumeIcon },
  ];

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ key, href, label, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            title={label}
            aria-label={label}
            className="grid h-9 w-9 place-items-center rounded-full border border-edge bg-panel text-fg-dim backdrop-blur-sm transition-colors hover:border-edge-strong hover:text-interactive"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
