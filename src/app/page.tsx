import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";
import TestAction from "@/features/demo/components/test-action";

const REPO_URL = "https://github.com/generalentropy/t-zero";

const stack = [
  ["Framework", "Next.js 16, React 19, TypeScript"],
  ["Interface", "Tailwind CSS 4, shadcn/ui (Base UI), next-themes"],
  ["Data", "Drizzle with PostgreSQL, React Query, Zod"],
  ["Client state", "Zustand, with a persisted example store"],
  ["Tooling", "pnpm, ESLint, Prettier with class sorting"],
];

const setup = `gh repo create my-app --private --clone \\
  --template generalentropy/t-zero
cd my-app
cp .env.example .env
pnpm install
pnpm dev`;

const linkClass =
  "decoration-muted-foreground/50 hover:decoration-foreground underline underline-offset-4";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 sm:py-20">
      <header className="flex items-center justify-between">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
          t-zero
        </h1>
        <ThemeToggle />
      </header>

      <p className="mt-6 text-lg text-pretty">
        A Next.js starter with the usual pieces already wired together. Create a
        repository from it, then replace this page.
      </p>

      <p className="mt-4 flex gap-6">
        <a href={`${REPO_URL}/generate`} className={linkClass}>
          Use this template
        </a>
        <a href={REPO_URL} className={linkClass}>
          Source on GitHub
        </a>
      </p>

      <h2 className="mt-14 font-semibold">Setup</h2>
      <pre
        tabIndex={0}
        className="bg-muted mt-3 overflow-x-auto rounded-md p-4 font-mono text-sm leading-relaxed"
      >
        <code>{setup}</code>
      </pre>

      <h2 className="mt-14 font-semibold">Included</h2>
      <dl className="mt-3 divide-y border-y">
        {stack.map(([label, value]) => (
          <div key={label} className="py-3 sm:grid sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 font-semibold">Check</h2>
      <p className="mt-3 mb-4">
        Calls a server action and shows its result in a toast.
      </p>
      <TestAction />
      <p className="mt-6">
        <Link href="/demo" className={linkClass}>
          Open the notes example
        </Link>
        , with a form, validation and the database.
      </p>
    </main>
  );
}
