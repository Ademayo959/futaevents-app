import { Inter_Tight } from "next/font/google";

// Body text in your design is Inter Tight. Headings use font-sans (your Bricolage).
const interTight = Inter_Tight({ subsets: ["latin"] });

const DASHBOARD_URL = "https://futaevents.vercel.app/dashboard";

const btn =
  "inline-flex min-h-[44px] items-center gap-[10px] rounded-full bg-[#121212] px-6 py-[15px] text-[16px] font-semibold text-[#E2F55C]";

const chip =
  "inline-block rounded-full border-[1.5px] border-[#121212] bg-white px-3 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#121212]";

const num =
  "flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/35 text-[13px] font-semibold";

export default function Home() {
  return (
    <div
      className={`${interTight.className} mx-auto flex max-w-[1440px] flex-col bg-white leading-[normal] text-[#121212]`}
    >
      {/* HERO */}
      <section className="overflow-hidden bg-[#E2F55C] px-8 pb-[72px]">
        <nav className="flex items-center justify-between gap-4 py-6">
          <a
            href={DASHBOARD_URL}
            className="font-sans text-[26px] font-bold tracking-[-0.03em] text-[#121212]"
          >
            futaevents
          </a>
          <div className="flex gap-8 max-[900px]:hidden">
            <a href="#how" className="font-medium text-[#121212]">
              How it works
            </a>
            <a href="#why" className="font-medium text-[#121212]">
              Why FUTAEvents
            </a>
            <a href="#faq" className="font-medium text-[#121212]">
              FAQ
            </a>
          </div>
          <a href={DASHBOARD_URL} className={btn}>
            Open app
          </a>
        </nav>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-center gap-8 pt-10">
          <div className="flex flex-col items-start gap-6">
            <span className={chip}>BUILT FOR FUTA STUDENTS</span>
            <h1 className="font-sans text-[86px] leading-[0.95] font-bold tracking-[-0.1rem] max-[900px]:text-[52px]">
              Every Event. Every Corner of FUTA.
            </h1>
            <p className="max-w-[460px] text-[20px] leading-[1.5]">
              One platform to discover, save, and attend every event happening
              on campus.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={DASHBOARD_URL} className={btn}>
                See what&apos;s happening <span aria-hidden="true">→</span>
              </a>
              <span className="flex items-center gap-[10px] text-[15px] font-semibold">
                <span className="flex">
                  <span className="h-9 w-9 rounded-full border-2 border-[#E2F55C] bg-[#5B3DF5]" />
                  <span className="-ml-[10px] h-9 w-9 rounded-full border-2 border-[#E2F55C] bg-[#FF8A3D]" />
                  <span className="-ml-[10px] h-9 w-9 rounded-full border-2 border-[#E2F55C] bg-[#121212]" />
                </span>
                500+ students already in
              </span>
            </div>
          </div>

          <div className="relative h-[520px] max-[900px]:hidden">
            <div className="absolute top-[90px] left-[4%] flex h-[280px] w-[210px] rotate-[-8deg] flex-col justify-between rounded-[26px] bg-[#5B3DF5] p-5 text-[26px] leading-[1.05] font-semibold text-white">
              <div className={`${num} text-white`}>01</div>
              <div>
                Tech
                <br />
                talks
              </div>
            </div>
            <div className="absolute top-[150px] left-[30%] flex h-[280px] w-[210px] rotate-[5deg] flex-col justify-between rounded-[26px] bg-[#121212] p-5 text-[26px] leading-[1.05] font-semibold text-[#E2F55C]">
              <div className={num}>02</div>
              <div>Sports</div>
            </div>
            <div className="absolute top-[60px] left-[56%] flex h-[280px] w-[210px] rotate-[-4deg] flex-col justify-between rounded-[26px] bg-[#FF8A3D] p-5 text-[26px] leading-[1.05] font-semibold">
              <div className={num}>03</div>
              <div>Parties</div>
            </div>
            <div className="absolute top-[250px] left-[62%] flex h-[240px] w-[190px] rotate-[7deg] flex-col justify-between rounded-[26px] bg-white p-5 text-[26px] leading-[1.05] font-semibold">
              <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#E2F55C] text-[13px] font-semibold">
                04
              </div>
              <div>
                Academic
                <br />
                events
              </div>
            </div>

            <div className="absolute bottom-2.5 left-0 flex w-[330px] flex-col gap-3 rounded-[20px] bg-white px-5 py-[18px] text-[14px] shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
              <b className="text-[16px]">Search events</b>
              <div className="rounded-xl bg-[#F2F2F2] p-3 text-[#555]">
                A genre, a department, a keyword...
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#E2F55C] px-3 py-[5px] font-semibold">
                  Tech
                </span>
                <span className="rounded-full bg-[#D9D2FF] px-3 py-[5px] font-semibold">
                  Parties
                </span>
                <span className="rounded-full bg-[#FFD9BD] px-3 py-[5px] font-semibold">
                  Sports
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="flex flex-wrap justify-center gap-9 bg-[#121212] px-8 py-5 font-sans text-[22px] font-semibold tracking-[-0.03em] text-[#E2F55C]">
        <span>Tech talks</span>
        <span aria-hidden="true" className="text-[#8B73FF]">
          ✦
        </span>
        <span>Parties</span>
        <span aria-hidden="true" className="text-[#FF8A3D]">
          ✦
        </span>
        <span>Sports</span>
        <span aria-hidden="true" className="text-[#E2F55C]">
          ✦
        </span>
        <span>Academic events</span>
      </div>

      {/* HOW IT WORKS */}
      <section
        id="how"
        className="flex flex-col gap-9 px-8 pt-14 pb-[72px]"
      >
        <div className="flex flex-col items-start gap-3.5">
          <span className={chip}>HOW IT WORKS</span>
          <h2 className="font-sans text-[68px] leading-none font-semibold tracking-[-0.03em] max-[900px]:text-[38px]">
            Three steps. Zero stress.
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          <div className="flex w-full flex-col gap-[18px] rounded-[32px] bg-[#5B3DF5] p-7 text-white">
            <h3 className="font-sans text-[44px] font-semibold tracking-[-0.03em]">
              1. Search
            </h3>
            <p className="max-w-[300px] text-[18px] leading-[1.5]">
              Type in what you&apos;re looking for - a genre, a department, a
              keyword. Find it fast.
            </p>
          </div>
          <div className="flex w-full flex-col gap-[18px] rounded-[32px] bg-[#E2F55C] p-7">
            <h3 className="font-sans text-[44px] font-semibold tracking-[-0.03em]">
              2. Discover
            </h3>
            <p className="max-w-[300px] text-[18px] leading-[1.5]">
              Stumble on events you knew existed. From underground hangouts to
              major campus shows
            </p>
          </div>
          <div className="flex w-full flex-col gap-[18px] rounded-[32px] bg-[#FF8A3D] p-7">
            <h3 className="font-sans text-[44px] font-semibold tracking-[-0.03em]">
              3. Show Up
            </h3>
            <p className="max-w-[300px] text-[18px] leading-[1.5]">
              Get there. Be present. Make the most of every moment on campus
            </p>
          </div>
        </div>
      </section>

      {/* WHY FUTAEVENTS */}
      <section
        id="why"
        className="flex flex-col gap-10 overflow-hidden px-8 pt-6 pb-24"
      >
        <div className="flex flex-col items-start gap-3.5">
          <span className={chip}>WHY FUTAEVENTS</span>
          <h2 className="font-sans text-[68px] leading-none font-semibold tracking-[-0.03em] max-[900px]:text-[38px]">
            Built Different. On purpose.
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-6 py-4">
          <div className="flex min-h-[300px] w-[340px] rotate-[-4deg] flex-col gap-3.5 rounded-[30px] bg-[#5B3DF5] p-7 text-white">
            <div className={num}>01</div>
            <h3 className="mt-auto font-sans text-[34px] leading-[1.05] font-semibold tracking-[-0.03em]">
              No More Missing Out
            </h3>
            <p className="leading-[1.5]">
              Never be the last to hear about an event on campus. Stay in the
              loop, always.
            </p>
          </div>
          <div className="flex min-h-[300px] w-[340px] translate-y-6 rotate-[3deg] flex-col gap-3.5 rounded-[30px] bg-[#FF8A3D] p-7">
            <div className={num}>02</div>
            <h3 className="mt-auto font-sans text-[34px] leading-[1.05] font-semibold tracking-[-0.03em]">
              Everything in One Place
            </h3>
            <p className="leading-[1.5]">
              Tech talks, parties, sports, academic events - all here, all
              organised, no hunting around.
            </p>
          </div>
          <div className="flex min-h-[300px] w-[340px] rotate-[-3deg] flex-col gap-3.5 rounded-[30px] bg-[#E2F55C] p-7">
            <div className={num}>03</div>
            <h3 className="mt-auto font-sans text-[34px] leading-[1.05] font-semibold tracking-[-0.03em]">
              Built for FUTA, By FUTA
            </h3>
            <p className="leading-[1.5]">
              This isn&apos;t a generic app. It was made by people who walk the
              same paths you do. It&apos;s yours.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-10 bg-[#5B3DF5] px-8 py-[88px]"
      >
        <div className="flex flex-col items-start gap-[18px] text-white">
          <span className={chip}>FAQ</span>
          <h2 className="font-sans text-[68px] leading-none font-semibold tracking-[-0.03em] max-[900px]:text-[38px]">
            You have questions. We have answers.
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          <details open className="group rounded-3xl bg-[#E2F55C] px-7 py-[22px]">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[22px] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              What is FUTAEvents?
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#121212] text-[22px] text-[#E2F55C] group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.55]">
              A campus event discovery platform for FUTA students. One place to
              discover, save, and attend every event happening on campus.
            </p>
          </details>
          <details className="group rounded-3xl bg-white px-7 py-[22px]">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[22px] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              Who is it for?
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#121212] text-[22px] text-[#E2F55C] group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.55]">
              FUTA students. It was made by people who walk the same paths you
              do.
            </p>
          </details>
          <details className="group rounded-3xl bg-[#FF8A3D] px-7 py-[22px]">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[22px] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              What kinds of events will I find?
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#121212] text-[22px] text-[#E2F55C] group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.55]">
              Tech talks, parties, sports and academic events, from underground
              hangouts to major campus shows.
            </p>
          </details>
          <details className="group rounded-3xl bg-white px-7 py-[22px]">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[22px] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              How do I find something specific?
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#121212] text-[22px] text-[#E2F55C] group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.55]">
              Search by a genre, a department or a keyword and find it fast.
            </p>
          </details>
          <details className="group rounded-3xl bg-[#D9D2FF] px-7 py-[22px]">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[22px] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              How do I get started?
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#121212] text-[22px] text-[#E2F55C] group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.55]">
              Open the dashboard and see what&apos;s happening on campus right
              now.
            </p>
          </details>
        </div>
      </section>

      {/* CTA */}
      <section className="p-4">
        <div className="relative flex flex-col items-center gap-7 overflow-hidden rounded-[40px] bg-[#E2F55C] px-8 py-20 text-center">
          <h2 className="relative max-w-[800px] font-sans text-[84px] leading-[0.95] font-semibold tracking-[-0.03em] max-[900px]:text-[38px]">
            Every Event. Every Corner of FUTA.
          </h2>
          <a href={DASHBOARD_URL} className={`${btn} relative`}>
            See what&apos;s happening <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col gap-10 overflow-hidden bg-[#121212] px-8 pt-12 text-white">
        <div className="flex flex-wrap justify-between gap-4 text-[14px]">
          <span>© 2026 futaevents. All rights reserved.</span>
          <span className="flex gap-6">
            <a href="#how" className="text-white">
              How it works
            </a>
            <a href="#why" className="text-white">
              Why FUTAEvents
            </a>
            <a href="#faq" className="text-white">
              FAQ
            </a>
            <a href={DASHBOARD_URL} className="text-[#E2F55C]">
              Open app
            </a>
          </span>
        </div>
        <div
          aria-hidden="true"
          className="-mb-[0.05em] font-sans text-[clamp(64px,19.5vw,290px)] leading-[0.78] font-bold tracking-[-0.03em] whitespace-nowrap"
        >
          <span className="text-[#E2F55C]">futa</span>
          <span className="text-[#8B73FF]">events</span>
        </div>
      </footer>
    </div>
  );
}