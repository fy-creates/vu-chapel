import { Link } from 'react-router'

import CampusArch from '../components/home/CampusArch'
import StudentSignIn from '../components/home/StudentSignIn'
import Logo3D from '../components/shared/Logo3D'
import SiteFooter from '../components/shared/SiteFooter'

const HEADLINE_LINES = ['Every service', 'you attend,', 'on the record.']

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <Logo3D size={68} />
      <div>
        <p className="text-lg font-bold leading-tight tracking-tight text-white">VU Chapel</p>
        <p className="text-sm text-white/80">Vision University</p>
      </div>
    </div>
  )
}

function Headline() {
  return (
    <h1
      id="home-title"
      className="mt-6 font-display text-[clamp(2.1rem,9vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.02em] text-white sm:mt-8 sm:text-6xl lg:mt-14 lg:text-[clamp(3.4rem,5.3vw,5.75rem)]"
    >
      {HEADLINE_LINES.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.1em]">
          <span
            className="block animate-line-rise motion-reduce:animate-none"
            style={{ animationDelay: `${0.25 + index * 0.12}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </h1>
  )
}

function StaffLinks() {
  const linkClass =
    'inline-flex h-11 items-center rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 motion-reduce:transition-none'

  return (
    <nav aria-label="Staff sign-in" className="mt-10 border-t border-line pt-6">
      <ul className="flex flex-wrap gap-3">
        <li>
          <Link to="/protocol/login" className={linkClass}>
            Protocol<span className="sr-only"> sign-in</span>
          </Link>
        </li>
        <li>
          <Link to="/admin/login" className={linkClass}>
            Admin<span className="sr-only"> sign-in</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default function Home() {
  return (
    <main className="grid min-h-dvh bg-brand-950 lg:grid-cols-[1.15fr_1fr]">
      {/* Stage */}
      <section
        aria-labelledby="home-title"
        className="stage-glow relative isolate flex flex-col overflow-hidden bg-brand-950 text-white lg:min-h-dvh"
      >
        <div
          aria-hidden="true"
          className="stage-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay"
        />

        <div className="flex flex-1 flex-col px-6 pt-5 sm:px-12 sm:pt-6 lg:px-16 lg:pt-12">
          <BrandMark />
          <Headline />

          <div className="relative mt-6 min-h-36 flex-1 sm:mt-8 sm:min-h-80 lg:min-h-80">
            <p className="absolute bottom-12 left-0 hidden max-w-[17rem] text-base leading-7 text-white/85 sm:block lg:bottom-16">
              Check your chapel attendance, look back through your history and see what's coming up.
            </p>

            <CampusArch className="absolute bottom-0 right-3 top-3 w-[56%] max-w-[26rem] sm:right-4 sm:top-4 sm:w-[42%] lg:right-6 lg:top-0 lg:w-[min(46%,22rem)]" />
          </div>
        </div>
      </section>

      {/* Student sign-in. On small screens it slides over the foot of the stage like a sheet. */}
      <section
        aria-labelledby="signin-title"
        className="relative z-10 -mt-8 flex flex-col rounded-t-[2rem] bg-page px-6 pb-8 pt-8 sm:px-12 lg:mt-0 lg:rounded-none lg:px-16 lg:py-12"
      >
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
          <h2
            id="signin-title"
            className="font-display text-3xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-4xl"
          >
            Student sign-in
          </h2>
          <p className="mt-2 max-w-[34ch] text-base leading-6 text-muted sm:mt-3 sm:leading-7">
            Use your matriculation number to see your chapel attendance record.
          </p>

          <StudentSignIn />
          <StaffLinks />
        </div>

        <SiteFooter className="mt-12" />
      </section>
    </main>
  )
}
