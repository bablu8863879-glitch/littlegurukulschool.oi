const programs = [
  {
    title: "Play Group",
    age: "Ages 2 – 3",
    focus: "Curiosity, social play, sensory corners",
  },
  {
    title: "Nursery",
    age: "Ages 3 – 4",
    focus: "Early literacy, color & shape discovery",
  },
  {
    title: "Kindergarten (KG1)",
    age: "Ages 4 – 5",
    focus: "Phonics, story time, number sense",
  },
  {
    title: "Class 1",
    age: "Ages 5 – 6",
    focus: "Reading fluency, creative math, projects",
  },
];

const highlights = [
  {
    title: "Warm, safe campus",
    desc: "CCTV-enabled, child-safe furniture, airy classrooms filled with natural light.",
  },
  {
    title: "Playful learning",
    desc: "Circle time, rhyme & rhythm, messy art, sand & water play to build confidence.",
  },
  {
    title: "Caring mentors",
    desc: "Low student-teacher ratio, gentle guidance, regular parent connects.",
  },
  {
    title: "Daily rhythm",
    desc: "Arrival greetings → Circle time → Learning centers → Outdoor play → Story & snack.",
  },
];

const importantDates = [
  {
    label: "Re-admission begins",
    date: "9th February 2026",
    detail: "Secure your child’s seat early for the new session.",
  },
  {
    label: "School hours",
    date: "Mon – Fri, 8:00 AM – 1:00 PM",
    detail: "Flexible dispersal for Play Group & Nursery.",
  },
  {
    label: "Campus tours",
    date: "All weekdays",
    detail: "Book a visit to meet teachers and see the learning corners.",
  },
];

export function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50 text-slate-800">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-10 h-60 w-60 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-10 sm:px-10">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/70 bg-white/70 p-8 shadow-xl shadow-amber-100/60 backdrop-blur">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-pink-400 text-white shadow-lg shadow-orange-100">
                <span className="text-xl font-black">LG</span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-amber-700">Little Gurukul School</p>
                <h1 className="text-2xl font-semibold text-slate-900">Kinder steps with big dreams</h1>
              </div>
            </div>
            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Admission Enquiry
            </a>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                nurturing from Play Group to Class 1
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-slate-900">
                A joyful kindergarten where stories, colors, and numbers bloom every day.
              </h2>
              <p className="text-lg text-slate-600">
                Little Gurukul is a warm neighborhood school that blends playful discovery with gentle structure. We welcome young learners from Play Group through Class 1.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#fee"
                  className="rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-amber-200 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  See fee & dates
                </a>
                <a
                  href="#programs"
                  className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  Explore programs
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-3xl bg-gradient-to-br from-amber-300 to-pink-300 blur-2xl" />
              <div className="absolute -left-6 bottom-4 h-20 w-20 rounded-full bg-gradient-to-br from-sky-200 to-emerald-200 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white shadow-lg shadow-amber-100">
                <div className="flex items-start gap-4 p-5">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-500 text-white shadow-md shadow-amber-200">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-7 w-7"
                    >
                      <path d="M4 10c5-2.5 11-2.5 16 0" />
                      <path d="M4 14c5-2.5 11-2.5 16 0" />
                      <path d="M12 4v16" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.2em] text-amber-700">Early years promise</p>
                    <h3 className="text-xl font-semibold text-slate-900">Safe, happy beginnings</h3>
                    <p className="text-sm text-slate-600">
                      Cozy reading corners, playful labs, and sunlit activity rooms to help every child feel at home.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 border-t border-slate-100 text-center text-sm text-slate-600">
                  <div className="p-4">
                    <p className="text-base font-semibold text-slate-900">Low ratios</p>
                    <p className="text-xs text-slate-500">More care per child</p>
                  </div>
                  <div className="border-l border-r border-slate-100 p-4">
                    <p className="text-base font-semibold text-slate-900">Creative play</p>
                    <p className="text-xs text-slate-500">Music, art, movement</p>
                  </div>
                  <div className="p-4">
                    <p className="text-base font-semibold text-slate-900">Parent connect</p>
                    <p className="text-xs text-slate-500">Monthly updates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section id="fee" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-sky-100/60 backdrop-blur">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-sky-700">One simple fee</p>
                <h3 className="text-2xl font-semibold text-slate-900">Fee structure for all classes</h3>
              </div>
              <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-slate-200">₹8,500</div>
            </div>
            <p className="mt-3 text-slate-600">The annual fee is ₹8,500 for Play Group, Nursery, Kindergarten (KG1), and Class 1. No hidden surprises—just a clear, family-friendly commitment.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {["Learning kits","Activity resources","Safe & caring campus"].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-100 bg-sky-50/60 px-4 py-3 text-sm font-medium text-slate-800"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-700">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-800">
                ✓ Re-admission starts 9th Feb 2026
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-800">
                ✓ Seats open: Play Group → Class 1
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-amber-100/60 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-500 text-white shadow-md shadow-sky-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
                  <path d="M4 19.5V4.5a1 1 0 011.447-.894l12 7a1 1 0 010 1.788l-12 7A1 1 0 014 19.5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-sky-700">Important dates</p>
                <h3 className="text-xl font-semibold text-slate-900">Plan ahead with ease</h3>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              {importantDates.map((item) => (
                <div key={item.label} className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-amber-500" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <p className="text-sm text-amber-800">{item.date}</p>
                    <p className="text-sm text-slate-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="programs" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold text-slate-900">Programs at Little Gurukul</h3>
            <span className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">Play Group → Class 1</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <div
                key={program.title}
                className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/80 p-5 shadow-md shadow-amber-100/60 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 via-transparent to-sky-50/60 opacity-0 transition group-hover:opacity-100" />
                <div className="relative space-y-3">
                  <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    ₹8,500 fee
                  </p>
                  <h4 className="text-lg font-semibold text-slate-900">{program.title}</h4>
                  <p className="text-sm text-amber-700">{program.age}</p>
                  <p className="text-sm text-slate-600">{program.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-amber-100/60 backdrop-blur">
            <h3 className="text-2xl font-semibold text-slate-900">Why families love Little Gurukul</h3>
            <p className="mt-2 text-slate-600">A gentle, child-first approach that lets curiosity, kindness, and confidence grow together.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/70 bg-slate-900 text-white p-6 shadow-lg shadow-slate-200/30">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Daily rhythm</p>
            <h3 className="mt-2 text-2xl font-semibold">A cozy day at Little Gurukul</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {["Warm greetings & settling time","Circle time with songs & calendar","Learning centers: literacy, numeracy, art","Snack break & story corner","Outdoor play & movement","Wrap-up hugs and home time"].map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <div className="mt-1 grid h-6 w-6 place-items-center rounded-full bg-amber-400 text-slate-900 text-xs font-bold">
                    {idx + 1}
                  </div>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-sky-100/60 backdrop-blur">
            <h3 className="text-2xl font-semibold text-slate-900">Visit & connect</h3>
            <p className="mt-2 text-slate-600">Schedule a tour to see our reading nooks, pretend-play corners, and outdoor play zone.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Address</p>
                <p>Sunrise Lane, Near Community Park</p>
                <p>Little Gurukul School Campus</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Timings</p>
                <p>Mon – Fri: 8:00 AM – 1:00 PM</p>
                <p>Sat: Campus visits by appointment</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Contact</p>
                <p>+91 98765 43210</p>
                <p>hello@littlegurukul.edu</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Admissions</p>
                <p>Re-admission begins 9th Feb 2026</p>
                <p>Fee: ₹8,500 (all classes)</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-amber-100/60 backdrop-blur">
            <h3 className="text-2xl font-semibold text-slate-900">Quick enquiry note</h3>
            <p className="text-sm text-slate-600">Share your child’s class and a preferred visit time—we’ll call you back.</p>
            <form className="mt-4 grid gap-3 text-sm">
              <div>
                <label className="text-xs font-semibold text-slate-700">Parent / Guardian name</label>
                <input
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                  type="text"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Child's class</label>
                  <select className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200">
                    <option>Play Group</option>
                    <option>Nursery</option>
                    <option>Kindergarten (KG1)</option>
                    <option>Class 1</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Phone number</label>
                  <input
                    placeholder="+91"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                    type="tel"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Preferred visit date</label>
                <input
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                  type="date"
                />
              </div>
              <button
                type="button"
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-amber-500 px-4 py-2 font-semibold text-white shadow-md shadow-amber-200 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Send enquiry
              </button>
              <p className="text-xs text-slate-500">We respond within one school day. Admissions fee: ₹8,500 for all classes; re-admission begins 9th February 2026.</p>
            </form>
          </div>
        </section>

        <footer className="rounded-3xl border border-white/70 bg-white/80 p-6 text-sm text-slate-600 shadow-lg shadow-slate-100/60 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">Little Gurukul School</p>
              <p>Play Group to Class 1 · Joyful, caring, and clear about fees.</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">Fee: ₹8,500</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-800">Re-admission: 9 Feb 2026</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
