import { useState } from "react";
import logo from "./assets/kaampar-logo.svg";
import elevateBg from "./assets/elevate-bg.png";
import {
  Globe2,
  TrendingUp,
  Trophy,
  Handshake,
  BadgeDollarSign,
  Zap,
  Ticket,
  Rocket,
  ShieldCheck,
  Gift,
  Menu,
  X,
} from "lucide-react";

const features = [
  {
    icon: Globe2,
    title: "Global Opportunities",
    text: "Work together across departments, locations, and time zones with zero friction and full visibility.",
  },

  {
    icon: TrendingUp,
    title: "Career Growth",
    text: "Build your portfolio, strengthen your reputation, and unlock higher-value opportunities.",
  },

  {
    icon: Trophy,
    title: "Skill Verification",
    text: "Build credibility with verified skills, professional profiles, and performance-based recognition.",
  },

  {
    icon: Handshake,
    title: "Community & Support",
    text: "Connect with fellow freelancers, mentors, and industry professionals across Pakistan.",
  },

  {
    icon: BadgeDollarSign,
    title: "Secure Payments",
    text: "Get paid safely and transparently with secure payment systems that protect your hard work.",
  },

  {
    icon: Zap,
    title: "Low Platform Fees",
    text: "Keep more of what you earn with a freelancer-friendly platform built to support your success.",
  },
];

const benefits = [
  {
    icon: Ticket,
    title: "Priority Access",
    text: "Get exclusive access before public launch.",
  },

  {
    icon: Rocket,
    title: "Global Opportunities",
    text: "Explore international freelance opportunities across multiple industries.",
  },

  {
    icon: ShieldCheck,
    title: "Become KaamPar Verified",
    text: "Stand out with a trusted profile that showcases your skills and credibility.",
  },

  {
    icon: Gift,
    title: "Early Adopter Benefits",
    text: "Unlock launch-day advantages available only to registered users.",
  },
];

function Logo() {
  return (
    <a href="#home" className="block">
      <img src={logo} alt="KaamPar" className="h-8 w-auto sm:h-9" />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden rounded-full bg-slate-950 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white sm:inline">
            Launching July 2026
          </span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a className="hover:text-brand-blue" href="#about">
            About
          </a>
          <a className="hover:text-brand-blue" href="#features">
            Features
          </a>
          <a
            className="rounded-full bg-brand-blue px-6 py-2.5 font-semibold text-white hover:bg-brand-orange transition-colors"
            href="#register"
          >
            Register Now
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Open menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
            <a href="#features" onClick={() => setOpen(false)}>
              Features
            </a>
            <a
              href="#register"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand-blue px-5 py-3 text-center text-white transition-colors hover:bg-brand-orange"
            >
              Register Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function LaunchCard() {
  return (
    <div className="relative mx-auto w-full max-w-md rounded-3xl border border-white/15 bg-white/10 p-7 text-center text-white shadow-2xl backdrop-blur-md">
      <span className="inline-flex rounded-full bg-brand-orange px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest">
        ✦ Live Product Launch
      </span>
      <h3 className="mt-6 text-4xl font-black">Elevate</h3>
      <p className="mt-1 text-sm text-white/60">CXO Forum Global — 2026</p>
      <div className="mx-auto my-5 h-1 w-8 rounded bg-brand-orange" />
      <div className="text-4xl font-black">10</div>
      <p className="mt-1 text-sm">August 2026</p>
      <p className="text-sm text-white/65">Islamabad, Pakistan</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2 text-[13px]">
        <span className="rounded-full bg-white/10 px-3 py-1.5">
          Early Freelancer Access
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1.5">
          Global Opportunities
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1.5">
          Become KaamPar Verified
        </span>
      </div>
      <p className="mt-5 text-xs text-white/80">
        Project submissions will begin on August 01.
      </p>
    </div>
  );
}

function App() {
  const [submitted, setSubmitted] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Navbar />

      <main id="home">
        <section className="grid min-h-[610px] lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-8 lg:pl-10 lg:pr-8 xl:pl-12 xl:pr-10">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full border border-brand-orange/25 bg-orange-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                ● Official Launch at Elevate 2026
              </span>
              <h1 className="mt-6 text-5xl font-black leading-[.96] tracking-tight text-brand-ink sm:text-6xl lg:text-[76px] xl:text-[82px]">
                From <span className="text-brand-blue">Pakistan.</span>
                <br />
                <span className="italic text-brand-orange">For The World.</span>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-slate-600">
                KaamPar is Pakistan's trusted freelancing network, connecting
                talented software engineers, developers, designers, and digital
                professionals with global opportunities. Build your career, earn
                internationally, and showcase your skills to the world.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#register"
                  className="rounded-full bg-brand-orange px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5"
                >
                  Join the Waitlist →
                </a>
                <a
                  href="#features"
                  className="rounded-full border-2 border-brand-blue px-7 py-3 text-sm font-bold text-brand-blue transition hover:bg-brand-blue hover:text-white"
                >
                  Explore Opportunities
                </a>
              </div>
            </div>
          </div>
          <div className="relative flex min-h-[610px] items-center overflow-hidden px-5 py-16 sm:px-10 lg:px-16">
            <img
              src={elevateBg}
              alt="Professional working on laptop"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#001a8d]/85" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#071c8f]/35 via-[#00136f]/55 to-[#00105d]/80" />
            <div className="relative z-10 w-full">
              <LaunchCard />
            </div>
          </div>
        </section>

        <section className="bg-brand-blue px-8 py-8 text-white">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-5 sm:gap-10">
            <span className="text-[10px] uppercase tracking-[.25em] text-white/60">
              Launch begins in
            </span>
            {[
              ["50", "Days"],
              ["16", "Hours"],
              ["45", "Mins"],
              ["43", "Secs"],
            ].map(([n, l], i) => (
              <div key={l} className="flex items-center gap-5">
                <div className="text-center">
                  <div className="text-3xl font-black">{n}</div>
                  <div className="text-[9px] uppercase tracking-wider text-white/55">
                    {l}
                  </div>
                </div>
                {i < 3 && <span className="text-brand-orange">:</span>}
              </div>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-xs font-black uppercase tracking-[.2em] text-brand-orange">
                What is KaamPar?
              </p>
              <h2 className="mt-4 max-w-xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
                Pakistan's{" "}
                <span className="italic text-brand-blue">trusted</span>
                <br />
                global engineering network
              </h2>
              <p className="mt-6 max-w-xl leading-7 text-slate-600">
                KaamPar is built to help Pakistani freelancers access
                international opportunities, secure payments, skill
                verification, and career growth through a trusted digital
                ecosystem designed for the future of work.
              </p>
            </div>
            <div className="blue-panel rounded-[28px] p-8 text-white shadow-soft sm:p-10">
              <span className="inline-flex rounded-full border border-brand-orange/40 bg-brand-orange/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-orange-200">
                ✦ Designed for Pakistan
              </span>
              <h3 className="mt-6 text-3xl font-black leading-tight">
                From Students to Senior Engineers — KaamPar Grows With You.
              </h3>
              <p className="mt-5 leading-7 text-white/70">
                Whether you're starting your freelancing journey or already
                working with international clients, KaamPar provides the tools,
                visibility, and opportunities needed to compete globally.
              </p>
            </div>
          </div>

          <div id="features" className="mt-16 grid gap-5 md:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="group flex gap-4 rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-soft"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/8 text-brand-blue">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-brand-orange to-[#ed3515] px-8 py-10 text-white sm:px-12 sm:py-12">
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-[120px] font-black text-white/5 sm:text-[180px]">
              KaamPar
            </div>
            <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/75">
                  Powered by Arcana Info & CXO Forum Global
                </p>
                <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                  Discover the Future of Freelancing
                  <br />
                  in Pakistan
                </h2>
              </div>
              <a
                href="#register"
                className="shrink-0 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-orange shadow-lg"
              >
                Register Now
              </a>
            </div>
          </div>
        </section>

        <section
          id="register"
          className="bg-slate-50 px-5 py-20 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div className="pt-4">
              <p className="text-xs font-black uppercase tracking-[.2em] text-brand-orange">
                Secure your spot
              </p>
              <h2 className="mt-4 text-4xl font-black leading-[1.05] sm:text-5xl">
                Be among the{" "}
                <span className="italic text-brand-blue">first</span> to join
                KaamPar
              </h2>
              <p className="mt-6 max-w-xl leading-7 text-slate-600">
                Register now for early access and discover how KaamPar is
                helping Pakistani freelancers work globally, earn
                internationally, and build meaningful careers.
              </p>
              <div className="mt-8 space-y-6">
                {benefits.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 className="font-bold">{title}</h3>
                      <p className="mt-0.5 text-sm text-slate-600">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={submit}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="h-1 w-full rounded-full bg-gradient-to-r from-brand-blue via-brand-blue to-brand-orange" />
              <h3 className="mt-6 text-2xl font-black">
                Join the Pre-Launch Waitlist
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Projects and opportunities will start going live from 1 August
                2026.
              </p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="text-xs font-bold">
                  First Name *<input className="input-style mt-2" required />
                </label>
                <label className="text-xs font-bold">
                  Last Name *<input className="input-style mt-2" required />
                </label>
                <label className="text-xs font-bold">
                  Email *
                  <input
                    type="email"
                    placeholder="email@company.com"
                    className="input-style mt-2"
                    required
                  />
                </label>
                <label className="text-xs font-bold">
                  CNIC *
                  <input
                    placeholder="XXXXX-XXXXXXX-X"
                    className="input-style mt-2"
                    required
                  />
                </label>
                <label className="text-xs font-bold">
                  Phone Number
                  <input
                    placeholder="+92 300 0000000"
                    className="input-style mt-2"
                  />
                </label>
                <label className="text-xs font-bold">
                  Company
                  <input
                    placeholder="Your Company"
                    className="input-style mt-2"
                  />
                </label>
                <label className="text-xs font-bold sm:col-span-2">
                  Your Primary Skill
                  <select className="input-style mt-2">
                    <option>Select your designation</option>
                    <option>Software Engineer</option>
                    <option>Web Developer</option>
                    <option>UI/UX Designer</option>
                    <option>Digital Marketer</option>
                  </select>
                </label>
                <label className="text-xs font-bold sm:col-span-2">
                  Experience Level
                  <select className="input-style mt-2">
                    <option>Student</option>
                    <option>Junior</option>
                    <option>Mid Level</option>
                    <option>Senior</option>
                  </select>
                </label>
                <label className="text-xs font-bold sm:col-span-2">
                  What type of opportunities are you looking for?
                  <textarea rows="4" className="input-style mt-2 resize-none" />
                </label>
              </div>
              <button className="mt-6 w-full rounded-lg bg-brand-blue px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-brand-navy">
                Confirm Registration →
              </button>
              {submitted && (
                <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                  Thanks! Your registration has been received.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#222938] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-2 lg:px-8">
          <div>
            <h3 className="text-xl font-black">
              <span className="text-brand-orange">
                From Pakistan. For the World.
              </span>
              <br />
              Connecting local talent with global <br/> opportunities.
            </h3>
          </div>
          <div className="lg:justify-self-end">
            <p className="text-xs font-bold uppercase tracking-widest">
              Quick Links
            </p>
            <div className="mt-5 grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-white/70">
              <a href="#about">About</a>
              <a href="#features">Register Now</a>
              <a href="#register">Features </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 py-4 text-center text-[10px] text-white/45">
          KAAMPAR © 2026 All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
