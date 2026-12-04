import { useEffect, useState } from 'react'
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi'
import {
  aboutItems,
  certificateItems,
  contactItems,
  educationExperienceItems,
  projectExperienceItems,
  profile,
  projects,
  skillGroups,
} from './data/portfolio'
import ContactLink from './components/ContactLink'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProjectCard from './components/ProjectCard'
import ScrollToTop from './components/ScrollToTop'
import SectionHeader from './components/SectionHeader'
import SkillGroup from './components/SkillGroup'
import TimelineItem from './components/TimelineItem'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-200">
      <Navbar theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />

      <main>
        <section
          id="home"
          className="section-shell grid min-h-screen items-center gap-12 pt-28 md:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="motion-safe:animate-fade-up">
            <p className="eyebrow">{profile.headline}</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight text-slate-950 sm:text-6xl dark:text-white">
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl font-medium text-teal-700 dark:text-teal-300">
              {profile.role}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {profile.intro}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="btn btn-primary" href="#projects">
                Voir les projets
                <FiArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href={profile.cv} download>
                Télécharger mon CV
                <FiDownload aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {profile.highlights.map((item) => (
                <div className="rounded-lg border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80" key={item.label}>
                  <p className="text-2xl font-bold text-slate-950 dark:text-white">{item.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-sm motion-safe:animate-float-soft">
            <div className="absolute inset-0 rounded-full border border-teal-200 bg-white shadow-2xl shadow-slate-200/70 motion-safe:animate-pulse-ring dark:border-teal-400/40 dark:bg-slate-900 dark:shadow-black/30" />
            <img
              className="relative h-full w-full rounded-full object-cover p-4 transition duration-500 hover:scale-[1.03]"
              src={profile.image}
              alt={`${profile.name} profile`}
            />
          </div>
        </section>

        <section id="about" className="section-shell">
          <SectionHeader label="À propos" title="Présentation" />
          <div className="grid gap-5 md:grid-cols-3">
            {aboutItems.map((item) => (
              <article className="surface p-6" key={item.title}>
                <item.icon className="h-6 w-6 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                {item.formations ? (
                  <ul className="mt-3 space-y-3">
                    {item.formations.map((formation, index) => (
                      <li
                        className={`flex gap-3 leading-6 text-slate-600 dark:text-slate-300 ${index > 0 ? 'border-t border-dashed border-slate-200 pt-3 dark:border-slate-700' : ''}`}
                        key={formation.name}
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600 dark:bg-teal-300" aria-hidden="true" />
                        <span>
                          <span className="font-semibold text-slate-800 dark:text-slate-100">{formation.name}</span>
                          <br />
                          {formation.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section-shell">
          <SectionHeader label="Compétences" title="Compétences techniques" />
          <div className="grid gap-5 lg:grid-cols-2">
            {skillGroups.map((group) => (
              <SkillGroup group={group} key={group.title} />
            ))}
          </div>
        </section>

        <section id="certificates" className="section-shell">
          <SectionHeader label="Certifications" title="Formations certifiées" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {certificateItems.map((item) => (
              <a className="surface block overflow-hidden p-6" href={item.url} target="_blank" rel="noreferrer" key={item.title}>
                <div className="flex min-h-36 items-center justify-center rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
                  <img
                    className={item.image === item.url ? 'h-28 w-full object-contain' : 'h-28 w-28 object-contain'}
                    src={item.image}
                    alt=""
                  />
                </div>
                <div className="mt-5 flex items-start gap-3">
                  <item.icon className="mt-1 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-300" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm font-semibold text-teal-700 dark:text-teal-300">{item.issuer}</p>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell">
          <SectionHeader label="Projets" title="Quelques réalisations" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </div>
        </section>

        <section id="education" className="section-shell">
          <SectionHeader label="Formation" title="Parcours de formation" />
          <div className="mx-auto max-w-3xl">
            {educationExperienceItems.map((item, index) => (
              <TimelineItem item={item} isLast={index === educationExperienceItems.length - 1} key={item.title} />
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell">
          <SectionHeader label="Expériences" title="Stages et projets réalisés" />
          <div className="mx-auto max-w-3xl">
            {projectExperienceItems.map((item, index) => (
              <TimelineItem item={item} isLast={index === projectExperienceItems.length - 1} key={item.title} />
            ))}
          </div>
        </section>

        <section id="contact" className="section-shell pb-20">
          <SectionHeader label="Contact" title="Me contacter" />
          <div className="grid gap-5 md:grid-cols-3">
            <ContactLink icon={FiMail} label="Email" value={contactItems.email} href={`mailto:${contactItems.email}`} />
            <ContactLink icon={FiPhone} label="Téléphone" value={contactItems.phone} href={`tel:${contactItems.phone}`} />
            <ContactLink icon={FiGithub} label="GitHub" value={contactItems.github} href="https://github.com/abdellah-chaibi" />
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-5 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <FiMapPin className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-300" aria-hidden="true" />
            <p>Casablanca, Maroc. Disponible à partir de juillet 2026.</p>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
