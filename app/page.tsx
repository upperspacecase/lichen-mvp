import DemoPlayer from "./DemoPlayer";

const INK = "#1F3A2E";
const AMBER = "#B5651D";

const cities = [
  "BRISTOL",
  "YORK",
  "EDINBURGH",
  "BRIGHTON",
  "HEBDEN BRIDGE",
  "TOTNES",
];

export default function Home() {
  return (
    <main className="flex-1 w-full">
      {/* 1. HERO */}
      <section className="w-full px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="max-w-3xl mx-auto text-center">
          <h1
            className="text-4xl md:text-6xl leading-[1.05] tracking-tight font-medium"
            style={{ color: INK }}
          >
            A letter a week.
            <br />
            Someone within an hour&apos;s train.
          </h1>
          <p
            className="mt-6 text-lg md:text-xl max-w-xl mx-auto"
            style={{ color: INK, opacity: 0.78 }}
          >
            Lichen matches UK adults with one local pen-friend at a time. Four
            letters, then you both decide whether to keep writing.
          </p>

          {/* TODO: replace TODO_FORMSPREE_ID with real Formspree form id */}
          <form
            action="https://formspree.io/f/TODO_FORMSPREE_ID"
            method="POST"
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@somewhere.uk"
              className="flex-1 px-4 py-3 rounded-md border outline-none focus:ring-2"
              style={{
                background: "#F7F1DF",
                borderColor: "rgba(31,58,46,0.25)",
                color: INK,
              }}
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-md font-medium text-white transition-opacity hover:opacity-90"
              style={{ background: AMBER }}
            >
              Join the waitlist
            </button>
          </form>
        </div>
      </section>

      {/* 2. REMOTION DEMO */}
      <section className="w-full px-6 pb-24">
        <div
          className="max-w-3xl mx-auto rounded-xl overflow-hidden"
          style={{
            border: "1px solid rgba(31,58,46,0.18)",
            background: "#F7F1DF",
            boxShadow:
              "0 20px 40px rgba(31,58,46,0.08), 0 2px 6px rgba(31,58,46,0.06)",
          }}
        >
          <div style={{ aspectRatio: "6 / 5", width: "100%" }}>
            <DemoPlayer />
          </div>
        </div>
      </section>

      {/* 3. LOGO STRIP */}
      <section className="w-full px-6 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-sm tracking-wider uppercase mb-6"
            style={{ color: INK, opacity: 0.6 }}
          >
            Letters going out from
          </p>
          <div
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
            style={{ color: INK, opacity: 0.8 }}
          >
            {cities.map((c) => (
              <span
                key={c}
                className="text-sm md:text-base tracking-[0.2em] font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer
        className="w-full px-6 py-8 mt-auto"
        style={{ borderTop: "1px solid rgba(31,58,46,0.15)" }}
      >
        <div
          className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
          style={{ color: INK, opacity: 0.75 }}
        >
          <a href="#privacy" className="hover:opacity-100">
            Privacy
          </a>
          <span aria-hidden>·</span>
          <a href="#matching" className="hover:opacity-100">
            How matching works
          </a>
          <span aria-hidden>·</span>
          <a href="#guide" className="hover:opacity-100">
            Letter guide
          </a>
          <span aria-hidden>·</span>
          <a href="#contact" className="hover:opacity-100">
            Contact
          </a>
          <span aria-hidden>·</span>
          <a href="#social" className="hover:opacity-100">
            @lichenpost
          </a>
        </div>
      </footer>
    </main>
  );
}
