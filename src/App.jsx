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
  { label: 'Résumé (PDF, opens in a new tab)', title: 'Résumé', href: '/JunLengResume.pdf', icon: FileText, newTab: true },
];

const experience = [
  {
    period: 'Oct - Dec 2026',
    role: 'Robotics Software Intern',
    company: 'DEEP Robotics',
    note: 'Hangzhou, China · On-site',
    intro:
      "Built voice and vision control for DEEP Robotics' quadrupeds, from a laptop prototype on the Lite3 to a fully onboard stack on the Lynx S10.",
    bullets: [
      "Built the onboard voice, vision and motion stack for the S10 under a no-laptop constraint: streaming bilingual ASR (sherpa-onnx), intent routing with stop priority, local TTS, and a Python client for the robot's UDP motion protocol.",
      'Cut voice-to-motion latency from ~3.5 s to ~1.5 s by halving the endpoint silence window and skipping the second (offline) ASR decode when the streaming result already matched a command.',
      "Built 4-camera person search (YOLOv8n, ONNX on CPU) with closed-loop turning (yaw over the robot's UDP motion protocol, IMU heading over ROS 2). On hardware, the robot turned 90° to face the person within 5°.",
      'Designed safety-first person following: box-based range and bearing, and pulsed steps with re-acquisition after each one. In a supervised hardware test it aborted on its own when a second person appeared. Continuous mode stayed off after I diagnosed a failed LiDAR. 28 automated tests.',
      "Ran an offline LLM (Qwen2.5-1.5B, llama.cpp) on the robot's CPU; pinning it to the fast cores gave +75% throughput.",
      "Earlier, on the Lite3: built an offline voice assistant (faster-whisper, a local 3B LLM choosing robot actions, Piper TTS) running on a laptop over the robot's Wi-Fi, and built an RL pipeline in simulation.",
    ],
    video: null, // TODO(junleng): demo video URL, if the company allows.
    tags: ['Python', 'ROS 2', 'sherpa-onnx', 'YOLOv8', 'ONNX', 'llama.cpp'],
  },
  {
    period: 'Oct 2026 - Present',
    role: 'Founder',
    company: 'Kaki',
    href: 'https://kaki-sg.com',
    note: 'kaki-sg.com',
    intro:
      'Kaki shows which free futsal courts in Singapore have players on them now or later in the day, so people can find pickup games without paying for organised sessions.',
    bullets: [
      'Designed and built the iOS and Android app with React Native, Expo and Supabase (PostgreSQL), with check-ins verified within 300 m, arrival and departure times, and admin-approved court additions.',
      'Mapped 51 free courts in 19 towns, piloting 6 in Tampines and Simei. iPhone launch 23 January 2027, Android to follow.',
      "Selected for SUTD's Baby Shark Fund (S$2,000 grant, released by milestone).",
    ],
    tags: ['React Native', 'Expo', 'Supabase', 'PostgreSQL'],
  },
  {
    period: '2021 - 2022',
    role: 'Software Developer',
    company: 'Aktus M.U. Kreativ',
    note: 'Intern, then freelance',
    description:
      'Built an attendance app for about 100 employees with JavaScript, Flask and Firestore, with a Google Maps location check.',
    tags: ['JavaScript', 'Flask', 'Firestore', 'Google Maps API'],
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
];

// Optional link fields on each project: href (title link), repo, demo, video.
// Leave a field null to hide it.
const projects = [
  {
    title: 'Lynx S10 Voice + Vision',
    meta: 'Open source · Dec 2026',
    href: 'https://github.com/junlengg/lynx-s10-voice-vision',
    repo: 'https://github.com/junlengg/lynx-s10-voice-vision',
    description: (
      <>
        Open-sourced my DEEP Robotics internship code: offline bilingual voice control, 4-camera person search and
        on-robot LLM Q&amp;A, all running on the Lynx S10 quadruped. <strong className="font-medium text-fg">28</strong>{' '}
        unit tests in CI, a demo, and documented latency results, safety design and limits. Prototyped camera-guided
        person following that sends zero velocity when unsure; in a supervised test it aborted on its own when a second
        person appeared.
      </>
    ),
    tags: ['Python', 'ROS 2', 'ONNX', 'sherpa-onnx', 'llama.cpp'],
  },
  {
    title: 'Lite3 Voice Assistant',
    meta: 'Open source · Oct - Nov 2026',
    href: 'https://github.com/junlengg/lite3-voice-assistant',
    repo: 'https://github.com/junlengg/lite3-voice-assistant',
    description: (
      <>
        A laptop app that turns Chinese or English speech into spoken replies and robot actions with no cloud. A
        FastAPI server allows only stationary actions, and only after a wake word plus whitelist, telemetry and
        posture checks. The stand command was verified on hardware.
      </>
    ),
    tags: ['Python', 'FastAPI', 'faster-whisper', 'Llama 3.2 3B', 'Piper'],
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
];

const education = [
  {
    period: 'Sep 2025 - May 2029',
    school: 'Singapore University of Technology and Design',
    credential: 'Bachelor of Engineering (Computer Science and Design) (expected)',
  },
  {
    period: 'Sep - Dec 2026',
    school: 'Zhejiang University',
    credential: 'Exchange, DGIT Programme (Hangzhou, China)',
  },
  {
    period: '2019 - 2021',
    school: 'Nanyang Polytechnic',
    credential: 'Diploma in Information Technology (AI)',
  },
];

const skills = [
  { title: 'Languages', items: 'Python, JavaScript, SQL, HTML/CSS' },
  {
    title: 'AI & ML',
    items:
      'Computer vision (YOLOv8, ByteTrack, OpenCV), speech recognition and TTS, on-device LLMs (llama.cpp, function calling), ONNX',
  },
  { title: 'Robotics', items: 'ROS 2, Ubuntu/Linux, embedded Linux / systemd, Raspberry Pi' },
  { title: 'Frameworks', items: 'FastAPI, Flask, React Native, Expo, NumPy, pandas' },
  { title: 'Tools', items: 'Git/GitHub, PostgreSQL, Google Firestore, Jupyter, pytest' },
  { title: 'Spoken', items: 'English, Mandarin (conversational)' },
];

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
                  Robotics &amp; AI Software
                </h2>
                <p className="mt-2 max-w-xs text-sm text-fg-subtle">
                  Onboard voice + vision control for quadrupeds at DEEP Robotics · Founder, Kaki · CS @ SUTD
                </p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-fg-muted">
                  <span className="size-1.5 rounded-full bg-brand-bright" aria-hidden="true" />
                  Seeking AI, robotics or software engineering internships, Sep - Dec 2027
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
                    I build software that has to work in the real world, on robots, on phones, and for people
                    who&apos;ll actually use it. Looking for AI, robotics or software engineering internships for
                    Sep&ndash;Dec 2027.
                  </p>
                </div>
              </Section>

              <Section id="experience" label="Experience">
                <ol className="group/list space-y-12">
                  {experience.map((item) => (
                    <Entry key={item.role + item.period} aside={<DateLabel>{item.period}</DateLabel>}>
                      <h3 className="font-medium leading-snug text-fg">
                        {item.role} <span className="text-fg-subtle">·</span>{' '}
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-baseline transition hover:text-brand focus-visible:text-brand"
                          >
                            {item.company}
                            <ArrowUpRight
                              className="ml-1 size-4 translate-y-0.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:translate-y-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          item.company
                        )}
                      </h3>
                      {item.note && <p className="mt-0.5 text-sm text-fg-subtle">{item.note}</p>}
                      {item.intro && <p className="mt-2 text-sm leading-relaxed">{item.intro}</p>}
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
