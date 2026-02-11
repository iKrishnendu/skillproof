/* eslint-disable @next/next/no-html-link-for-pages */
import {
  CheckCircle2,
  Code2,
  Database,
  FolderGit2,
  Globe,
  Link2,
  User,
} from "lucide-react";
import FaqAccordion from "./../components/FaqAccordia";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute top-24 right-0 h-[420px] w-[420px] rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-32">
          <div className="grid gap-20 md:grid-cols-2 items-center">
            <div>
              <span className="inline-flex rounded-full bg-muted px-4 py-1.5 text-sm text-muted-foreground">
                Developer-first portfolio platform
              </span>

              <h1 className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">
                Prove Your Skills. Not <br className="hidden sm:block" />
                Just Your Resume.
              </h1>

              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Show real projects, APIs, and explanations in one public
                profile.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="/register">
                  <button className="rounded-xl bg-blue-600 px-7 py-3.5 text-base font-medium text-white hover:bg-blue-700 transition-colors">
                    Create Your Profile →
                  </button>
                </a>

                <a
                  href="/u/sample"
                  className="rounded-xl bg-muted px-7 py-3.5 text-base font-medium hover:bg-border transition-colors"
                >
                  View Sample Profile
                </a>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="flex gap-3 rounded-xl bg-background p-4 shadow-sm ring-1 ring-black/5 hover:shadow-md transition">
                  <CheckCircle2 className="mt-1 size-10 text-primary" />
                  <div>
                    <div className="text-lg font-semibold">
                      Proof over claims
                    </div>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      Link repos, APIs, and architecture notes.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl bg-background p-4 shadow-sm ring-1 ring-black/5 hover:shadow-md transition">
                  <Globe className="mt-1 size-10 text-primary" />
                  <div>
                    <div className="text-lg font-semibold">
                      Public by default
                    </div>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      Recruiters view profiles without logging in.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-2xl bg-background shadow-xl ring-1 ring-black/5">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    proof.json
                  </span>
                </div>

                <div className="space-y-4 p-5 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                      verified
                    </span>
                    <span className="text-muted-foreground">
                      project{" "}
                      <span className="font-mono text-foreground">
                        payments-api
                      </span>
                    </span>
                  </div>

                  <div className="rounded-xl bg-muted p-3 font-mono text-xs space-y-1">
                    <div className="flex justify-between">
                      <span>GET /v1/invoices</span>
                      <span className="text-green-600">200</span>
                    </div>
                    <div className="flex justify-between">
                      <span>POST /v1/invoices</span>
                      <span className="text-green-600">201</span>
                    </div>
                    <div className="flex justify-between">
                      <span>POST /v1/webhooks/stripe</span>
                      <span className="text-green-600">204</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-muted p-3 font-mono text-xs">
                    notes:
                    <br />
                    Idempotency keys, retries, audit logs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features">
        <div className="mx-auto max-w-7xl px-4 py-28">
          <h2 className="text-3xl font-semibold tracking-tight">
            Built for real engineering work
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            A clean, recruiter-friendly profile that highlights backend
            craftsmanship—not just buzzwords.
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Code2,
                title: "Real Project Proof",
                text: "Show repositories, API surfaces, architecture decisions, and tradeoffs—clearly.",
              },
              {
                icon: Globe,
                title: "Public Recruiter Profiles",
                text: "Share a single link. Anyone can view without sign-in or friction.",
              },
              {
                icon: Database,
                title: "Backend Skill Showcase",
                text: "Highlight endpoints, data models, reliability work, and performance thinking.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-xl bg-background p-6 shadow-sm ring-1 ring-black/5 hover:-translate-y-1 hover:shadow-md transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how">
        <div className="mx-auto max-w-7xl px-4 py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">
              How SkillProof works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A simple, developer-first flow designed for clarity—no noise, no
              unnecessary steps.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-background p-6 shadow-sm ring-1 ring-black/5 hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50">
                <User className="h-5 w-5 text-blue-600" />
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                Create your profile
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Add your name, username, and a short engineering summary that
                recruiters can quickly understand.
              </p>
            </div>

            <div className="rounded-xl bg-background p-6 shadow-sm ring-1 ring-black/5 hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50">
                <FolderGit2 className="h-5 w-5 text-blue-600" />
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                Publish project proof
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Attach GitHub repositories, APIs, tech stack details, and
                explain your backend decisions clearly.
              </p>
            </div>

            <div className="rounded-xl bg-background p-6 shadow-sm ring-1 ring-black/5 hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50">
                <Link2 className="h-5 w-5 text-blue-600" />
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                Share one public link
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Send a single profile link. Recruiters can review everything
                without login, on any device.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="mx-auto max-w-3xl px-4 py-28">
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-center text-lg text-muted-foreground">
            Clear answers for developers and recruiters.
          </p>

          <div className="mt-16 divide-y">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </main>
  );
}
