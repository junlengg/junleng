import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const Motion = motion;

const EMAIL = 'junleng.poh@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/poh-jun-leng/';
const GITHUB = 'https://github.com/junlengg';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
];

const socials = [
  { label: 'GitHub', href: GITHUB, icon: Github },
  { label: 'LinkedIn', href: LINKEDIN, icon: Linkedin },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: Mail },
];

const experience = [
  {
    period: 'Oct - Dec 2026',
    role: 'Robotics Software Intern',
    company: 'DEEP Robotics',
    note: 'Hangzhou, China',
    description: (
      <>
        Built a bilingual (English/Chinese) voice-control app for the Lite3 quadruped on my own. It runs fully on
        local models (faster-whisper, Qwen 2.5 3B, Piper TTS) and uses LLM function calling to turn conversation into
        robot commands. Every action goes through a FastAPI server with a wake word, an action allowlist, and
        telemetry and posture checks. All stationary actions are verified on the physical robot. I was also lead
        developer on a 4-week team project porting the app to the Bobcat S10 with voice-and-vision person following,
        ran the company&apos;s reinforcement-learning pipeline and simulator on rented GPUs, and prototyped a basic
        vision-language-action (VLA) model on the robot&apos;s camera stream.
      </>
    ),
    tags: ['Python', 'FastAPI', 'Qwen 2.5', 'faster-whisper', 'Piper TTS', 'LLM function calling', 'RL simulation'],
  },
  {
    period: 'Oct 2022 - Oct 2024',
    role: 'Administrative Support Assistant',
    company: 'Republic of Singapore Navy',
    note: 'National Service',
    description:
      'Automated Excel record-keeping with VBA and managed In-Camp Training call-ups for NSmen through the Postman system.',
    tags: ['Excel', 'VBA'],
  },
  {
    period: 'Mar - Aug 2022',
    role: 'Software Developer',
    company: 'Aktus M.U. Kreativ',
    note: 'Freelance',
    description:
      'As the sole developer, replaced paper timesheets for about 100 employees with a clock-in web app. Blocked off-site clock-ins by checking each device\'s location against the office address with the Google Maps API.',
    tags: ['JavaScript', 'Flask', 'Firestore', 'Google Maps API'],
  },
  {
    period: 'Mar - Jul 2021',
    role: 'Software Developer Intern',
    company: 'Aktus M.U. Kreativ',
    note: 'Internship',
    description:
      'My first software job. Unblocked the move from MVP to beta by fixing the Firestore security rules, and stopped duplicate clock-ins caused by page refreshes.',
    tags: ['JavaScript', 'Firestore'],
  },
];

const projects = [
  {
    title: 'Monte Carlo Risk Engine',
    meta: 'Personal project · 2026',
    description: (
      <>
        Risk and backtesting engine that compares five position-sizing rules (buy-and-hold, volatility targeting, HMM
        regimes, GBM-VaR and Heston-VaR) under one cost model, with 10 bps transaction costs and a one-period signal
        lag. Sizes positions from 95% VaR by simulating{' '}
        <strong className="font-medium text-fg">2,500</strong> correlated GBM and Heston-style paths per 21-day
        rebalance, with a 2% loss budget and a 2x leverage cap. Includes a 3-regime Gaussian HMM written from scratch
        (EM with forward-backward), with the core math covered by 19 pytest tests.
      </>
    ),
    tags: ['Python', 'NumPy', 'pandas', 'pytest', 'Monte Carlo', 'HMM'],
  },
  {
    title: 'Kaki',
    meta: 'Founder · Oct 2026 - present',
    description:
      'Mobile app for finding pickup futsal games at free public courts in Singapore. Started because friends found paid booking apps (about $20 per game) too expensive. Courts are pre-loaded, and new ones go live only after admin approval. App Store and Play Store release in progress, with an application to the SUTD Baby Shark Fund in December 2026.',
    tags: ['React Native', 'Expo', 'PostgreSQL'],
  },
  {
    title: 'SuperCart',
    meta: 'Team project · Jan - Mar 2026',
    image: '/supercart.png',
    imageAlt: 'SuperCart grocery-checkout prototype using YOLOv8 object detection on a Raspberry Pi',
    description: (
      <>
        Led the software and Raspberry Pi work in a 5-person team. Built a real-time grocery-checkout pipeline that
        runs YOLOv8n with ByteTrack on a live camera feed and pushes cart updates to the checkout UI over Socket.IO.
        Tracked detections map to a product catalog for cart totals. Identified{' '}
        <strong className="font-medium text-fg">14 of 15</strong> items (93%) against an 85% target with no false
        positives, and traced the one miss to partial occlusion.
      </>
    ),
    tags: ['Python', 'YOLOv8', 'ByteTrack', 'OpenCV', 'Flask', 'Socket.IO', 'Raspberry Pi'],
  },
  {
    title: 'FragmentAI',
    meta: 'Live on Vercel',
    href: 'https://fragment-ai-jun-lengs-projects.vercel.app/',
    image: '/fragmentai-preview.png',
    imageAlt: 'FragmentAI task-planning web app built with React and the ChatGPT API',
    description:
      'Task-planning app that turns a typed prompt into a personalised task list through the ChatGPT API. Google sign-in, with tasks and chat history stored in Firestore.',
    tags: ['React', 'ChatGPT API', 'Firestore', 'Tailwind CSS', 'Vercel'],
  },
];

const education = [
  {
    period: '2025 - May 2029',
    school: 'Singapore University of Technology and Design',
    credential: 'Bachelor of Engineering, Computer Science and Design',
    coursework: [
      'Data Driven World (algorithms, intro ML)',
      'Modelling Uncertainty (probability, statistics)',
      'Modelling Space and Systems (linear algebra)',
    ],
  },
  {
    period: 'Sep - Dec 2026',
    school: 'Zhejiang University',
    credential: 'Exchange, DGIT Programme (Hangzhou, China)',
  },
  {
    period: '2019 - 2021',
    school: 'Nanyang Polytechnic',
    credential: 'Diploma in Information Technology, AI Specialization',
  },
];

const skills = [
  { title: 'Languages', items: 'Python, JavaScript, SQL, HTML/CSS. English, Mandarin (conversational)' },
  {
    title: 'AI and ML',
    items: 'LLM function calling, Qwen 2.5, faster-whisper, Piper TTS, YOLOv8, ByteTrack, OpenCV, RL simulation, HMMs',
  },
  { title: 'Frameworks', items: 'FastAPI, Flask, React Native, Expo, NumPy, pandas' },
  { title: 'Tools', items: 'Git/GitHub, PostgreSQL, Google Firestore, Jupyter, pytest, Raspberry Pi' },
];

// The exchange runs Sep to Dec 2026; copy switches to past tense once it ends.
const exchangeOver = new Date() >= new Date(2027, 0, 1);

const linkClass = 'font-medium text-brand underline-offset-4 transition hover:underline';

function useActiveSection() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function Section({ id, label, children }) {
  return (
    <section id={id} aria-label={label} className="mb-24 scroll-mt-16 lg:mb-36 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-ink/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-fg">{label}</h2>
      </div>
      <Motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Motion.div>
    </section>
  );
}

function Tags({ items }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-brand-bg px-3 py-1 text-xs font-medium leading-5 text-brand">
          {item}
        </li>
      ))}
    </ul>
  );
}

// One row in a list: date or thumbnail on the left, content on the right.
// On large screens the hovered row lights up and its siblings dim.
function Entry({ aside, children }) {
  return (
    <li className="group relative grid gap-2 transition-opacity sm:grid-cols-8 sm:gap-8 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
      <div className="absolute -inset-x-6 -inset-y-4 z-0 hidden rounded-lg transition lg:block lg:group-hover:bg-surface lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]" />
      <div className="z-10 sm:col-span-2">{aside}</div>
      <div className="z-10 sm:col-span-6">{children}</div>
    </li>
  );
}

function DateLabel({ children }) {
  return <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-fg-subtle">{children}</p>;
}

function App() {
  const active = useActiveSection();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ink text-fg-muted antialiased selection:bg-brand-bright selection:text-ink">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>

        <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
          <div className="lg:flex lg:justify-between lg:gap-4">
            {/* Left column: identity, navigation and links. Sticky on large screens. */}
            <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
                  <a href="/">Poh Jun Leng</a>
                </h1>
                <h2 className="mt-3 text-lg font-medium tracking-tight text-fg sm:text-xl">
                  Computer Science and Design Student
                </h2>
                <p className="mt-4 max-w-xs leading-normal">
                  I build ML systems that run on real hardware: LLM-driven robots, computer vision, Monte Carlo
                  risk models.
                </p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-fg-muted">
                  <span className="size-1.5 rounded-full bg-brand-bright" aria-hidden="true" />
                  Seeking an ML/AI internship, Sep - Dec 2027
                </p>

                <nav className="mt-16 hidden lg:block" aria-label="In-page navigation">
                  <ul className="w-max">
                    {sections.map(({ id, label }) => {
                      const isActive = active === id;
                      return (
                        <li key={id}>
                          <a
                            href={`#${id}`}
                            className="group flex items-center py-3"
                            aria-current={isActive ? 'true' : undefined}
                          >
                            <span
                              className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                                isActive ? 'w-16 bg-fg' : 'w-8 bg-line-strong group-hover:w-16 group-hover:bg-fg'
                              }`}
                            />
                            <span
                              className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                                isActive ? 'text-fg' : 'text-fg-subtle group-hover:text-fg'
                              }`}
                            >
                              {label}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <ul className="mt-8 flex items-center gap-5" aria-label="Social links">
                {socials.map(({ label, href, icon }) => {
                  const Icon = icon;
                  return (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={label}
                      title={label}
                      className="block text-fg-subtle transition hover:text-fg"
                    >
                      <Icon className="size-6" />
                    </a>
                  </li>
                  );
                })}
              </ul>
            </header>

            {/* Right column: content. */}
            <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
              <Section id="about" label="About">
                <div className="space-y-4 leading-relaxed">
                  <p>
                    I&apos;m a Computer Science and Design student at the{' '}
                    <span className="text-fg">Singapore University of Technology and Design</span>, graduating in
                    2029 and looking for an ML/AI internship from September to December 2027.{' '}
                    {exchangeOver ? 'I spent September to December 2026 on exchange at' : 'From September to December 2026 I\'m on exchange at'}{' '}
                    <span className="text-fg">Zhejiang University</span> in Hangzhou.
                  </p>
                  <p>
                    {exchangeOver ? 'During the exchange I interned' : 'Alongside it I\'m interning'} at{' '}
                    <span className="text-fg">DEEP Robotics</span>, where I built a bilingual voice-control app for
                    the Lite3 quadruped that runs entirely on local models and turns conversation into robot commands
                    through LLM function calling.
                  </p>
                  <p>
                    Outside of that I built a{' '}
                    <a href="#projects" className={linkClass}>
                      Monte Carlo risk engine
                    </a>{' '}
                    with a from-scratch HMM, led the software for <span className="text-fg">SuperCart</span>, a
                    real-time computer vision checkout, and I&apos;m founding <span className="text-fg">Kaki</span>, a
                    mobile app for pickup futsal at free public courts in Singapore.
                  </p>
                </div>
              </Section>

              <Section id="experience" label="Experience">
                <ol className="group/list space-y-12">
                  {experience.map((item) => (
                    <Entry key={item.role + item.period} aside={<DateLabel>{item.period}</DateLabel>}>
                      <h3 className="font-medium leading-snug text-fg">
                        {item.role} <span className="text-fg-subtle">·</span> {item.company}
                      </h3>
                      <p className="mt-0.5 text-sm text-fg-subtle">{item.note}</p>
                      <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                      <Tags items={item.tags} />
                    </Entry>
                  ))}
                </ol>
              </Section>

              <Section id="projects" label="Projects">
                <ul className="group/list space-y-12">
                  {projects.map((project) => (
                    <Entry
                      key={project.title}
                      aside={
                        project.image ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          width="200"
                          height="113"
                          className="mt-1 aspect-video w-40 rounded border-2 border-line object-cover transition group-hover:border-line-strong sm:w-full"
                        />
                        ) : (
                          <DateLabel>{project.meta.split(' · ').pop()}</DateLabel>
                        )
                      }
                    >
                      <h3 className="font-medium leading-snug text-fg">
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-baseline transition hover:text-brand focus-visible:text-brand"
                          >
                            {/* Stretches the link over the whole row on large screens. */}
                            <span className="absolute -inset-x-6 -inset-y-4 z-20 hidden rounded-lg lg:block" />
                            {project.title}
                            <ArrowUpRight
                              className="ml-1 size-4 translate-y-0.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:translate-y-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className="mt-0.5 text-sm text-fg-subtle">
                        {project.image ? project.meta : project.meta.split(' · ')[0]}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
                      <Tags items={project.tags} />
                    </Entry>
                  ))}
                </ul>
              </Section>

              <Section id="education" label="Education">
                <ol className="group/list space-y-12">
                  {education.map((item) => (
                    <Entry key={item.school} aside={<DateLabel>{item.period}</DateLabel>}>
                      <h3 className="font-medium leading-snug text-fg">{item.school}</h3>
                      <p className="mt-0.5 text-sm">{item.credential}</p>
                      {item.coursework && (
                        <p className="mt-3 text-sm leading-relaxed text-fg-subtle">
                          <span className="text-fg-muted">Coursework:</span> {item.coursework.join(', ')}.
                        </p>
                      )}
                    </Entry>
                  ))}
                </ol>
              </Section>

              <Section id="skills" label="Skills">
                <dl className="space-y-6">
                  {skills.map((group) => (
                    <div key={group.title} className="grid gap-1 sm:grid-cols-8 sm:gap-8">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-fg-subtle sm:col-span-2 sm:mt-1">
                        {group.title}
                      </dt>
                      <dd className="text-sm leading-relaxed text-fg sm:col-span-6">{group.items}</dd>
                    </div>
                  ))}
                </dl>
              </Section>

              <footer className="max-w-md pb-16 text-sm leading-relaxed text-fg-subtle sm:pb-0">
                <p>
                  The best way to reach me is email:{' '}
                  <a href={`mailto:${EMAIL}`} className={linkClass}>
                    {EMAIL}
                  </a>
                  . You can also find me on{' '}
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    LinkedIn
                  </a>{' '}
                  and{' '}
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    GitHub
                  </a>
                  .
                </p>
                <p className="mt-4">Built with React and Tailwind CSS, deployed on Vercel.</p>
              </footer>
            </main>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
