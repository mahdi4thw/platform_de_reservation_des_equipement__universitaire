import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from "../../components/layout/Footer";

const slides = [
  {
    image: '/assets/university-bg.png',
    title: 'International School of Business',
    subtitle: 'North American Private University',
  },
  {
    image: '/assets/ceremony3-768x512.png',
    title: 'Ceremonies et vie etudiante',
    subtitle: 'Des moments forts qui celebrent les parcours et les reussites.',
  },
  {
    image: '/assets/photo-11--768x512.png',
    title: 'Rencontres et projets',
    subtitle: 'Un environnement qui encourage la presentation, la collaboration et l ambition.',
  },
  {
    image: '/assets/ceremony5-768x512.png',
    title: 'Une ouverture internationale',
    subtitle: 'Programmes, partenariats et mobilite vers l international.',
  },
];

const highlights = [
  {
    title: 'Formation business',
    text: 'Une approche academique orientee gestion, leadership, innovation et employabilite.',
  },
  {
    title: 'Campus moderne',
    text: 'Des salles, laboratoires, amphitheatres et espaces concus pour apprendre et collaborer.',
  },
  {
    title: 'Parcours international',
    text: 'Une culture de mobilite, de partenariats et d ouverture vers les opportunites internationales.',
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
              index === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}

        <div className="absolute inset-0 bg-[#24539a]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/70" />

        <header className="relative z-10 flex items-center justify-between px-6 py-5 lg:px-12">
          <img
            className="h-14 w-auto"
            src="/assets/isb-logo.png"
            alt="ISB"
          />

          <Link
            to="/login"
            className="rounded-full border-2 border-yellow-300 px-5 py-2 text-sm font-bold uppercase text-yellow-300 hover:bg-yellow-300 hover:text-[#24539a]"
          >
            Connexion
          </Link>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-6xl items-center px-6 pb-16 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-yellow-300">
              Bienvenue a ISB
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              {slides[activeSlide].title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
              {slides[activeSlide].subtitle}
            </p>

            <p className="mt-6 max-w-2xl text-white/80">
              Une institution privee basee a Sfax, orientee vers une education
              business moderne, un campus actif et une ouverture sur les
              parcours internationaux.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="rounded bg-yellow-300 px-6 py-3 font-bold text-[#24539a] hover:bg-white"
              >
                Acceder a la plateforme
              </Link>

              <a
                href="https://isb.tn/"
                target="_blank"
                rel="noreferrer"
                className="rounded border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white hover:text-[#24539a]"
              >
                Voir le site ISB
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Afficher slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeSlide
                  ? 'w-10 bg-yellow-300'
                  : 'w-2.5 bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white px-6 py-14 text-slate-900 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#24539a]">
              A propos de l ISB
            </h2>

            <p className="mt-4 text-slate-600">
              L International School of Business met en avant une formation
              business de qualite, un campus moderne et une experience
              etudiante ouverte sur le monde.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="font-bold text-[#24539a]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}