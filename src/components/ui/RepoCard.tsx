import type { PinnedRepo } from "@/content/github";

const Icon = ({ d, className = "" }: { d: string; className?: string }) => (
  <svg aria-hidden viewBox="0 0 16 16" width="16" height="16" fill="currentColor" className={className}>
    <path d={d} />
  </svg>
);

const REPO =
  "M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z";
const STAR =
  "M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z";
const FORK =
  "M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z";

/** Looks like a card from the "Pinned" section of a GitHub profile. */
export function RepoCard({ repo }: { repo: PinnedRepo }) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-md border border-[#d0d7de] bg-white p-3.5 text-left shadow-[0_18px_40px_-18px_rgba(20,60,160,0.45)] sm:p-4">
      <div className="flex items-center gap-2">
        <Icon d={REPO} className="shrink-0 text-[#59636e]" />
        <span className="truncate text-[0.8rem] font-semibold text-[#0969da] sm:text-sm">{repo.name}</span>
        <span className="ml-auto shrink-0 rounded-full border border-[#d0d7de] px-1.5 text-[0.6rem] font-medium leading-4 text-[#59636e]">
          Public
        </span>
      </div>
      <p className="line-clamp-3 text-[0.68rem] leading-snug text-[#59636e] sm:text-xs">{repo.description}</p>
      <div className="mt-auto flex items-center gap-3 pt-1 text-[0.68rem] text-[#59636e] sm:text-xs">
        <span className="inline-flex items-center gap-1">
          <span aria-hidden className="h-3 w-3 rounded-full" style={{ background: repo.languageColor }} />
          {repo.language}
        </span>
        {repo.stars > 0 && (
          <span className="inline-flex items-center gap-1">
            <Icon d={STAR} className="h-3.5 w-3.5" />
            {repo.stars}
          </span>
        )}
        {repo.forks > 0 && (
          <span className="inline-flex items-center gap-1">
            <Icon d={FORK} className="h-3.5 w-3.5" />
            {repo.forks}
          </span>
        )}
      </div>
    </div>
  );
}
