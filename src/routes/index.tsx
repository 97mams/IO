import { createFileRoute } from '@tanstack/react-router'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: seo({
      title: 'io — photographe d’événements',
      description:
        'Studio de photographie spécialisé dans les mariages, anniversaires et célébrations. Les instants qui comptent, gardés en images.',
    }),
  }),
  component: Home,
})

const events = [
  {
    number: '01',
    title: 'Mariages',
    description:
      'De la préparation à la dernière danse, toute la journée racontée en images.',
  },
  {
    number: '02',
    title: 'Anniversaires',
    description:
      'Les âges qui comptent, les grandes tablées et les moments spontanés entre proches.',
  },
  {
    number: '03',
    title: 'Célébrations familiales',
    description:
      'Baptêmes, communions, réunions : tout ce qui rassemble les gens qu’on aime.',
  },
  {
    number: '04',
    title: 'Événements d’entreprise',
    description:
      'Séminaires, lancements et fêtes d’équipe, avec la même attention au détail.',
  },
]

const principles = [
  {
    title: 'Discrétion',
    description:
      'Nous sommes là au bon moment, sans jamais nous faire oublier ni interrompre la fête.',
  },
  {
    title: 'Authenticité',
    description:
      'Des regards, des gestes, des éclats de rire — rien de poses, tout de vos émotions.',
  },
  {
    title: 'Lumière',
    description:
      'Une lumière naturelle, travaillée avec soin, pour des images qui traversent le temps.',
  },
]

function Home() {
  return (
    <div className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-ink/15 py-6">
          <a href="#top" className="font-serif text-3xl font-semibold tracking-tight">
            io<span className="text-clay">.</span>
          </a>
          <nav className="hidden items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase sm:flex">
            <a
              href="#evenements"
              className="text-ink/60 transition-colors hover:text-ink"
            >
              Événements
            </a>
            <a
              href="#approche"
              className="text-ink/60 transition-colors hover:text-ink"
            >
              Approche
            </a>
          </nav>
          <a
            href="mailto:bonjour@io.studio"
            className="border-ink/40 hover:border-ink border-b pb-0.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
          >
            Contact
          </a>
        </div>
      </div>

      <main>
        <section id="top" className="relative overflow-hidden px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 -mr-10 select-none font-serif text-[34vw] leading-none text-ink/[0.035]"
          >
            io
          </span>

          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end">
            <div>
              <p className="mb-8 flex items-center gap-3 text-[11px] font-medium tracking-[0.25em] text-ink/55 uppercase">
                <span className="bg-ink/40 inline-block h-px w-10" />
                Photographe d’événements
              </p>
              <h1 className="font-serif text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.045em]">
                Les instants
                <br />
                <span className="font-normal italic">qui restent.</span>
              </h1>
            </div>

            <div className="flex flex-col items-start gap-8 lg:pb-3">
              <p className="max-w-md text-lg leading-relaxed text-ink/70">
                Nous sommes un studio de photographie dédié aux événements de
                vie. Mariages, anniversaires et célébrations : nous gardons une
                trace de ce qui compte vraiment.
              </p>
              <a
                href="mailto:bonjour@io.studio"
                className="group inline-flex items-center gap-3 border-b border-ink pb-2 text-sm font-medium tracking-wide transition-colors hover:border-clay hover:text-clay"
              >
                Parlons de votre événement
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="mx-auto mt-16 flex max-w-7xl items-center justify-between border-t border-ink/15 pt-5 text-[11px] tracking-[0.2em] text-ink/50 uppercase">
            <span>Paris & partout ailleurs</span>
            <span className="hidden items-center gap-2 sm:flex">
              Défiler <ArrowDownRight className="size-3" />
            </span>
            <span>Toute l’année</span>
          </div>
        </section>

        <section id="evenements" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-[11px] font-medium tracking-[0.25em] text-ink/50 uppercase">
              01 / Notre niche
            </p>
            <h2 className="font-serif text-4xl tracking-tight sm:text-6xl">
              Ce que nous photographions
            </h2>

            <div className="mt-12 border-t border-ink/15">
              {events.map((event) => (
                <div
                  key={event.number}
                  className="group grid gap-2 border-b border-ink/15 py-7 transition-colors sm:grid-cols-[auto_1fr_1.2fr] sm:items-baseline sm:gap-8 sm:py-9"
                >
                  <span className="text-[11px] tracking-[0.2em] text-clay">
                    {event.number}
                  </span>
                  <h3 className="font-serif text-3xl tracking-tight transition-transform group-hover:translate-x-1 sm:text-4xl">
                    {event.title}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-ink/60">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="approche" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="mb-6 text-[11px] font-medium tracking-[0.25em] text-ink/50 uppercase">
                02 / Notre approche
              </p>
              <blockquote className="font-serif text-3xl leading-[1.2] tracking-tight sm:text-4xl lg:text-5xl">
                « Être là au bon instant, sans jamais interrompre votre
                histoire. »
              </blockquote>
              <span className="mt-8 block text-[11px] tracking-[0.2em] text-ink/45 uppercase">
                La promesse io
              </span>
            </div>

            <div className="divide-y divide-ink/15 border-t border-ink/15">
              {principles.map((principle, index) => (
                <div key={principle.title} className="grid grid-cols-[auto_1fr] gap-6 py-6 sm:gap-10">
                  <span className="pt-1 text-[11px] tracking-[0.2em] text-clay">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/60">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-paper px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-[11px] font-medium tracking-[0.25em] text-paper/50 uppercase">
              03 / Contact
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,7vw,6rem)] leading-[0.95] tracking-[-0.035em]">
              Votre journée,
              <br />
              <span className="font-normal italic">notre regard.</span>
            </h2>

            <div className="mt-14 flex flex-wrap items-end justify-between gap-10">
              <p className="max-w-sm text-base leading-relaxed text-paper/60">
                Un mariage, un anniversaire, une fête ? Écrivez-nous, on s’occupe
                du reste.
              </p>
              <a
                href="mailto:bonjour@io.studio"
                className="group inline-flex items-center gap-4 border-b border-paper/40 pb-2 font-serif text-2xl transition-colors hover:border-paper sm:text-4xl"
              >
                bonjour@io.studio
                <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 border-t border-ink/15 py-8 text-[11px] tracking-[0.2em] text-ink/45 uppercase">
          <span>© {new Date().getFullYear()} io — photographie d’événements</span>
          <span>Fait avec soin, pour les souvenirs.</span>
        </div>
      </footer>
    </div>
  )
}
