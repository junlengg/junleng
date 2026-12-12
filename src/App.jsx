import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Github, Linkedin, Mail, Play } from 'lucide-react';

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
  { label: 'Résumé (PDF, opens in a new tab)', title: 'Résumé', href: '/resume.pdf', icon: FileText, newTab: true },
];

const experience = [
  {
    period: 'Oct - Dec 2026',
    role: 'Robotics Software Intern',
    company: 'DEEP Robotics',
    note: 'Hangzhou, China',
    bullets: [
      'Built the onboard voice, vision and motion stack for the Bobcat S10 under a no-laptop constraint: streaming bilingual ASR (sherpa-onnx), intent routing with stop priority, local TTS, and a reverse-engineered UDP motion protocol.',
      'Cut voice-to-motion latency from 3.5 s to 1.5 s by profiling each stage and removing a redundant decode pass.',
      'Built 4-camera person search (YOLOv8n, ONNX on CPU) with closed-loop IMU turning over ROS 2; on hardware the robot turned 90° to face the person within 5°.',
      'Designed safety-first person following: box-based range and bearing, and pulsed steps with re-acquisition after each one. In a supervised hardware test it aborted on its own when a second person appeared. Continuous mode stayed off after I diagnosed a failed LiDAR. 28 automated tests.',
      "Ran an offline LLM (Qwen2.5-1.5B, llama.cpp) on the robot's CPU; pinning it to the fast cores gave +75% throughput.",
      "Earlier, on the Lite3: built a bilingual voice assistant on a laptop over the robot's Wi-Fi (faster-whisper, a local 3B LLM using function calling to choose robot actions with Qwen 2.5 and later Llama 3.2, Piper TTS), with every action gated behind a FastAPI server (wake word, action allowlist, telemetry and posture checks).",
      "Ran the company's PyTorch reinforcement-learning pipeline for the Lite3 in simulation with ROS 2.",
    ],
    video: null, // TODO(junleng): demo video URL, if the company allows.
    tags: ['Python', 'ROS 2', 'sherpa-onnx', 'YOLOv8', 'ONNX', 'llama.cpp', 'FastAPI', 'PyTorch'],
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
      'Unblocked the move from MVP to beta by fixing the Firestore security rules, and stopped duplicate clock-ins caused by page refreshes.',
    tags: ['JavaScript', 'Firestore'],
  },
];

// Optional link fields on each project: href (title link), repo, demo, video.
// Leave a field null to hide it.
const projects = [
  {
    title: 'Kaki',
    meta: 'Founder · Oct 2026 - present',
    href: 'https://kaki-sg.com',
    image: null, // TODO(junleng): set to '/kaki.webp' once the landing-page phone mockup screenshot is in /public.
    imageAlt: 'Kaki mobile app for finding pickup futsal games at free public courts in Singapore',
    waitlist: null, // TODO(junleng): waitlist number.
    description: (
      <>
        Mobile app for finding pickup futsal games at free public courts in Singapore, started because friends found
        paid booking apps (about $20 per game) too expensive. Launches with{' '}
        <strong className="font-medium text-fg">53</strong> free courts. &ldquo;I&apos;m here now&rdquo; check-ins are
        verified within 300 m of the court without storing the user&apos;s location, and community-submitted courts
        are reviewed before they go live. The app is in testing, with the iOS and Android release in progress. Applied to the SUTD Baby Shark Fund in December 2026.
      </>
    ),
    tags: ['React Native', 'Expo', 'PostgreSQL'],
  },
  {
    title: 'SuperCart',
    meta: 'Team project · Jan - Mar 2026',
    image: '/supercart.webp',
    imageAlt: 'SuperCart grocery-checkout prototype using YOLOv8 object detection on a Raspberry Pi',
    repo: null, // TODO(junleng): SuperCart repo URL.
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
    title: 'HMM Regime Model & Monte Carlo Risk Engine',
    meta: 'Personal project · 2026',
    repo: null, // TODO(junleng): HMM / risk engine repo URL.
    description: (
      <>
        A 3-regime Gaussian hidden Markov model written from scratch (EM with forward-backward), with the core math
        covered by <strong className="font-medium text-fg">19</strong> pytest tests. It scales exposure by volatility
        regime inside a risk and backtesting engine that compares five position-sizing rules (buy-and-hold, volatility
        targeting, HMM regimes, GBM-VaR and Heston-VaR) under one cost model, with 10 bps transaction costs and a
        one-period signal lag. The VaR rules size positions from 95% VaR by simulating 2,500 correlated GBM and
        Heston-style paths per 21-day rebalance, with a 2% loss budget and a 2x leverage cap.
      </>
    ),
    tags: ['Python', 'NumPy', 'pandas', 'pytest', 'HMM', 'Monte Carlo'],
  },
];

const education = [
  {
    period: '2025 - May 2029',
    school: 'Singapore University of Technology and Design',
    credential: 'Bachelor of Engineering, Computer Science and Design',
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
  { title: 'Languages', items: 'Python, JavaScript, SQL, HTML/CSS' },
  {
    title: 'AI & ML',
    items:
      'PyTorch, computer vision (YOLOv8, ByteTrack, OpenCV), speech recognition and TTS, on-device LLMs (llama.cpp, function calling), ONNX, HMMs',
  },
  { title: 'Robotics', items: 'ROS 2, Ubuntu/Linux, embedded Linux / systemd, Raspberry Pi' },
  { title: 'Frameworks', items: 'FastAPI, Flask, React Native, Expo, NumPy, pandas' },
  { title: 'Tools', items: 'Git/GitHub, PostgreSQL, Google Firestore, Jupyter, pytest' },
  { title: 'Spoken', items: 'English, Mandarin (conversational)' },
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

// Small repo / demo / video links under a card. Each one renders only when its URL is set.
// They sit above the row-wide title link (z-20) so they stay clickable.
function ItemLinks({ repo, demo, video }) {
  const links = [
    { label: 'Code', href: repo, icon: Github },
    { label: 'Demo', href: demo, icon: ArrowUpRight },
    { label: 'Video', href: video, icon: Play },
  ].filter((link) => link.href);
  if (links.length === 0) return null;

  return (
    <ul className="relative z-30 mt-3 flex flex-wrap gap-4" aria-label="Links">
      {links.map(({ label, href, icon }) => {
        const Icon = icon;
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-fg transition hover:text-brand focus-visible:text-brand"
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {label}
            </a>
          </li>
        );
      })}
    </ul>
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
                  I build ML systems that run on real hardware.
                </h2>
                <p className="mt-2 text-sm text-fg-subtle">CS &amp; Design @ SUTD</p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-fg-muted">
                  <span className="size-1.5 rounded-full bg-brand-bright" aria-hidden="true" />
                  Seeking an ML/AI or robotics internship, Sep - Dec 2027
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
                {socials.map(({ label, title, href, icon, newTab }) => {
                  const Icon = icon;
                  const external = newTab || href.startsWith('http');
                  return (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      aria-label={label}
                      title={title ?? label}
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
                    2029 and looking for an ML/AI or robotics internship from September to December 2027.{' '}
                    {exchangeOver ? 'I spent September to December 2026 on exchange at' : 'From September to December 2026 I\'m on exchange at'}{' '}
                    <span className="text-fg">Zhejiang University</span> in Hangzhou.
                  </p>
                  <p>
                    At <span className="text-fg">DEEP Robotics</span> I built voice and vision control for quadruped
                    robots, first a laptop-based voice assistant for the Lite3, then a stack that runs entirely on the
                    Bobcat S10 itself: offline bilingual speech recognition, command handling, an offline LLM for
                    questions, person search with closed-loop turning, and safety-first person following.
                  </p>
                  <p>
                    Outside of that I&apos;m founding <span className="text-fg">Kaki</span>, a mobile app for pickup
                    futsal at free public courts in Singapore, led the software for{' '}
                    <span className="text-fg">SuperCart</span>, a real-time computer vision checkout, and built a{' '}
                    <span className="text-fg">Monte Carlo risk engine</span> with a from-scratch HMM.
                    {/* TODO(junleng): link "Monte Carlo risk engine" to the repo once it's public. */}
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
                      {item.bullets ? (
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-fg-subtle">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                      )}
                      <ItemLinks video={item.video} />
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
                      {project.waitlist != null && (
                        <p className="mt-2 text-sm leading-relaxed">
                          <strong className="font-medium text-fg">{project.waitlist}</strong> people on the waitlist.
                        </p>
                      )}
                      <ItemLinks repo={project.repo} demo={project.demo} video={project.video} />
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
                <p className="mt-4">
                  Built with React and Tailwind CSS, deployed on Vercel. Design inspired by{' '}
                  <a href="https://brittanychiang.com" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Brittany Chiang
                  </a>
                  .
                </p>
              </footer>
            </main>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
