// src/app/page.tsx
import type { ReactElement } from "react";

export default function Home(): ReactElement {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600" />

      <div className="mx-auto min-h-[calc(100vh-4px)] max-w-3xl px-4 pb-16 pt-8 sm:max-w-4xl sm:px-6 lg:px-8">
        {/* LOGO */}
        <header className="mb-8 flex justify-center sm:mb-10">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-300/70">
              <span className="text-lg font-semibold">R</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Resufixer
            </span>
          </div>
        </header>

        <div className="space-y-12 sm:space-y-16">
          {/* HERO */}
          <section className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-blue-700 ring-1 ring-blue-100 sm:text-[11px]">
              <span className="inline-block h-2 w-2 rounded-full bg-blue-500" />
              Early access for students & new grads
            </div>

            <h1 className="mx-auto mb-3 max-w-3xl px-1 text-balance text-[1.8rem] font-semibold leading-snug tracking-[-0.03em] text-slate-900 sm:mb-4 sm:px-0 sm:text-[2.7rem] sm:leading-tight">
              Stop guessing if your resume is{" "}
              <span className="text-blue-600">actually good.</span>
            </h1>

            <p className="mx-auto mb-6 max-w-2xl px-1 text-[0.9rem] leading-relaxed text-slate-600 sm:mb-8 sm:px-0 sm:text-[0.95rem]">
              Resufixer gives you a{" "}
              <span className="font-semibold text-slate-900">
                resume score, ATS check,
              </span>{" "}
              and{" "}
              <span className="font-semibold text-slate-900">
                clear, simple fixes
              </span>{" "}
              so you stop sending the same resume everywhere and hearing nothing
              back.
            </p>

            {/* EMAIL FORM */}
            <section>
              <div className="mx-auto mb-3 w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-200/80 sm:p-5">
                <form
                  action="https://formspree.io/f/mvgjloqq"
                  method="POST"
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    type="hidden"
                    name="source"
                    value="resufixer-landing"
                  />

                  {/* Bigger, easy to tap on mobile */}
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email for early access"
                    className="h-12 w-full flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 text-[0.95rem] text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 sm:h-11 sm:text-[0.9rem]"
                  />

                  <button
                    type="submit"
                    className="h-12 w-full shrink-0 rounded-xl bg-blue-600 px-5 text-[0.95rem] font-semibold text-white shadow-sm shadow-blue-300 transition hover:bg-blue-500 active:scale-[0.98] sm:h-11 sm:w-auto sm:px-4 sm:text-[0.9rem]"
                  >
                    Get early access
                  </button>
                </form>

                <p className="mt-2 flex items-start justify-center gap-2 text-[11px] leading-relaxed text-slate-500">
                  <span className="mt-[3px] inline-flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-emerald-100 text-[9px] text-emerald-700">
                    ✓
                  </span>
                  <span>
                    No spam — just launch updates, early access, and a free
                    student resume checklist when it&apos;s ready.
                  </span>
                </p>
              </div>
            </section>
          </section>
          {/* end HERO */}

          {/* MOCKUP CARD — redesigned */}
          <section className="flex justify-center">
            <div className="relative w-full max-w-3xl">
              <div className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-blue-100/60 blur-2xl sm:-inset-6" />
              <div className="relative rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-blue-100/70 sm:p-7">
                {/* Header row */}
                <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Preview
                    </p>
                    <p className="text-[0.95rem] font-semibold tracking-[-0.02em] text-slate-900 sm:text-[0.98rem]">
                      Resume score for Software Engineer Intern
                    </p>
                  </div>
                  <span className="self-start rounded-full bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100 sm:self-auto">
                    Student-first
                  </span>
                </div>

                {/* Main row */}
                <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                  {/* Score block */}
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-b from-slate-900 to-slate-800 text-blue-300 shadow-md shadow-slate-900/40 sm:h-24 sm:w-24">
                    <span className="text-3xl font-semibold tracking-[-0.08em] sm:text-4xl">
                      82
                    </span>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1 text-[0.88rem] leading-relaxed text-slate-600 sm:text-[0.9rem]">
                    <p>
                      <span className="font-semibold text-slate-900">
                        Strong resume,
                      </span>{" "}
                      but missing 3 key skills mentioned in the job description.
                    </p>
                    <p className="text-slate-500">
                      Add a short projects section and quantify your impact in
                      at least 2 bullet points.
                    </p>
                  </div>
                </div>

                {/* Metrics row */}
                <div className="mb-5 grid gap-3 text-[0.85rem] text-slate-600 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      ATS check
                    </p>
                    <p className="mt-1 text-[0.95rem] font-semibold text-emerald-700">
                      Pass (basic)
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-500">
                      Format is clean, but add a Skills section.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Clarity
                    </p>
                    <p className="mt-1 text-[0.95rem] font-semibold text-blue-700">
                      4.3 / 5
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-500">
                      Remove buzzwords and keep bullets 1–2 lines.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Action
                    </p>
                    <p className="mt-1 text-[0.95rem] font-semibold text-amber-600">
                      Needs work
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-500">
                      Use verbs like “built, reduced, automated” with numbers.
                    </p>
                  </div>
                </div>

                {/* Suggestions – pill style */}
                <div className="border-t border-slate-100 pt-4">
                  <p className="mb-3 text-[0.85rem] font-semibold text-slate-900">
                    Next steps Resufixer would suggest:
                  </p>

                  <div className="flex flex-wrap gap-2 text-[0.8rem]">
                    <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-slate-700 ring-1 ring-slate-100">
                      1. Add a 2–3 line internship-focused summary.
                    </span>
                    <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-slate-700 ring-1 ring-slate-100">
                      2. Match at least 5 keywords from the job description.
                    </span>
                    <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-slate-700 ring-1 ring-slate-100">
                      3. Turn “worked on” bullets into impact-focused bullets.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PROBLEMS – redesigned */}
          <section className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600">
              The problem
            </p>
            <h2 className="mt-1 text-[1.2rem] font-semibold tracking-[-0.02em] text-slate-900 sm:text-[1.45rem]">
              Why most student resumes don&apos;t get replies
            </h2>
            <p className="mx-auto mt-2 max-w-2xl px-1 text-[0.9rem] leading-relaxed text-slate-600 sm:px-0 sm:text-[0.95rem]">
              You upload a PDF, hit apply 50 times, and hope for the best. No
              one really tells you what&apos;s wrong or how to fix it.
            </p>

            <div className="mx-auto mt-6 grid max-w-3xl gap-3 text-left text-[0.9rem] text-slate-600 sm:grid-cols-3">
              {/* Problem 01 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-[1rem]">
                    <span>❌</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Problem 01
                    </p>
                    <p>
                      You don&apos;t know if your resume is{" "}
                      <span className="font-semibold text-slate-900">
                        good or just okay.
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Problem 02 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-[1rem]">
                    <span>❌</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Problem 02
                    </p>
                    <p>
                      You&apos;re not sure if it&apos;s{" "}
                      <span className="font-semibold text-slate-900">
                        ATS friendly
                      </span>{" "}
                      or getting filtered out instantly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Problem 03 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-[1rem]">
                    <span>❌</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Problem 03
                    </p>
                    <p>
                      You don&apos;t know{" "}
                      <span className="font-semibold text-slate-900">
                        what to change
                      </span>{" "}
                      before you apply again.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mx-auto mt-4 max-w-2xl px-1 text-[0.9rem] leading-relaxed text-slate-600 sm:px-0 sm:text-[0.95rem]">
              Resufixer turns that confusion into{" "}
              <span className="font-semibold text-slate-900">
                clear, simple feedback
              </span>{" "}
              you can act on in minutes.
            </p>
          </section>

          {/* WHAT YOU GET */}
          <section className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600">
              What you get
            </p>
            <h2 className="mt-1 text-[1.2rem] font-semibold tracking-[-0.02em] text-slate-900 sm:text-[1.45rem]">
              Designed for students and new grads
            </h2>
            <p className="mx-auto mt-2 max-w-2xl px-1 text-[0.9rem] leading-relaxed text-slate-600 sm:px-0 sm:text-[0.95rem]">
              The first version of Resufixer focuses on helping you get your
              resume ready for{" "}
              <span className="font-semibold text-slate-900">
                internships and entry-level roles.
              </span>
            </p>

            <div className="mt-6 grid gap-4 text-left text-[0.9rem] text-slate-600 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="mb-2 text-[0.95rem] font-semibold text-slate-900">
                  🎯 Smart Resume Score
                </p>
                <p>
                  Get a simple 0–100 score so you know where you stand and if
                  your resume is ready to send out or needs work.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="mb-2 text-[0.95rem] font-semibold text-slate-900">
                  🤖 ATS & Keyword Check
                </p>
                <p>
                  See if your resume can pass basic ATS filters and how well it
                  matches a specific job description.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="mb-2 text-[0.95rem] font-semibold text-slate-900">
                  🛠 Clear Fix-It Suggestions
                </p>
                <p>
                  Get concrete suggestions on what to remove, rewrite, or add —
                  explained in normal student language, not HR jargon.
                </p>
              </div>
            </div>

            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-blue-100 bg-blue-50 p-4 text-[0.9rem] leading-relaxed text-slate-800">
              Want to be one of the first people to try it?
              <br />
              <span className="text-blue-700">
                Join the early access list above to get in as soon as the MVP is
                live.
              </span>
            </div>
          </section>

          {/* WHO + FOUNDER – original single-card version */}
          <section className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Who it&apos;s for
            </p>
            <h2 className="mt-1 text-[1.2rem] font-semibold text-slate-900 sm:text-xl">
              If you&apos;re working on your first serious resume, this is for
              you
            </h2>

            <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
              <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-800 shadow-sm">
                🎓 College students
              </div>
              <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-800 shadow-sm">
                💼 Internship & co-op applicants
              </div>
              <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-800 shadow-sm">
                🔁 New grads & early switchers
              </div>
            </div>

            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 text-left text-[0.9rem] text-slate-600 shadow-sm sm:text-sm">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Built by a student
              </p>
              <p className="mb-2">
                Hey, I&apos;m Krish — a CS student who has rewritten his resume{" "}
                <span className="font-semibold text-slate-900">
                  more times than he can count
                </span>{" "}
                trying to land internships.
              </p>
              <p className="mb-2">
                I&apos;ve tried random templates, tools, and advice. Some
                helped, most didn&apos;t. Nothing really felt{" "}
                <span className="font-semibold text-slate-900">
                  built for students like us.
                </span>
              </p>
              <p className="mb-3">
                Resufixer is my attempt to build the tool I wish I had:{" "}
                <span className="font-semibold text-slate-900">
                  honest feedback, simple language, and clear next steps
                </span>{" "}
                before you hit &quot;apply.&quot;
              </p>
              <p className="text-xs text-slate-500">
                Join the early access list to be part of the first group using
                Resufixer and helping shape what it becomes.
              </p>
            </div>
          </section>

          {/* FAQ – redesigned */}
          <section className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600">
              Questions
            </p>
            <h2 className="mt-1 text-[1.3rem] font-semibold tracking-[-0.02em] text-slate-900 sm:text-[1.45rem]">
              FAQ
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[0.9rem] leading-relaxed text-slate-500">
              Quick answers to the most common things students ask before
              joining the early access list.
            </p>

            <div className="mx-auto mt-6 flex max-w-2xl flex-col gap-3 text-left">
              {/* Q1 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-[1rem]">
                    <span>🕒</span>
                  </div>
                  <div className="space-y-1 text-[0.9rem] leading-relaxed">
                    <p className="font-semibold text-slate-900">
                      When will Resufixer launch?
                    </p>
                    <p className="text-slate-600">
                      I&apos;m actively building the first version right now
                      while studying in college. Early access users will get in
                      as soon as the MVP is ready — you&apos;ll hear about it
                      via email first.
                    </p>
                  </div>
                </div>
              </div>

              {/* Q2 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-[1rem]">
                    <span>💰</span>
                  </div>
                  <div className="space-y-1 text-[0.9rem] leading-relaxed">
                    <p className="font-semibold text-slate-900">
                      Will it be free?
                    </p>
                    <p className="text-slate-600">
                      The early version will have a free tier. Some advanced
                      features may be paid later, but early users will get
                      special perks and discounts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Q3 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-[1rem]">
                    <span>📩</span>
                  </div>
                  <div className="space-y-1 text-[0.9rem] leading-relaxed">
                    <p className="font-semibold text-slate-900">
                      What do I get by joining the list?
                    </p>
                    <p className="text-slate-600">
                      You&apos;ll get launch updates, early access to the app, a
                      free resume checklist when it&apos;s ready, and the chance
                      to shape the product with your feedback.
                    </p>
                  </div>
                </div>
              </div>

              {/* Q4 */}
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm shadow-slate-100">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-[1rem]">
                    <span>❌</span>
                  </div>
                  <div className="space-y-1 text-[0.9rem] leading-relaxed">
                    <p className="font-semibold text-slate-900">
                      Can I unsubscribe later?
                    </p>
                    <p className="text-slate-600">
                      Yes, anytime. No spam, no tricks — just useful updates if
                      you&apos;re serious about improving your resume.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-slate-200 pt-4 text-center text-[11px] text-slate-500">
            <p>© {new Date().getFullYear()} Resufixer. All rights reserved.</p>
            <p className="mt-1">Built with ❤️ by a college student in NYC.</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
