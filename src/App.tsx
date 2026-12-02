import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectVisual } from './components/ProjectVisual';
import {
  ACHIEVEMENTS_AND_ACTIVITY,
  CERTIFICATIONS,
  EDUCATION,
  KEY_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  ProjectEntry,
  SKILL_GROUPS,
} from './data/profileData';

type SkillFilter = 'all' | 'programming' | 'ai' | 'hardware' | 'tools';

const SKILL_FILTERS: { key: SkillFilter; label: string }[] = [
  { key: 'all', label: 'All Skills' },
  { key: 'programming', label: 'Programming' },
  { key: 'ai', label: 'AI / ML & Core' },
  { key: 'hardware', label: 'App & Hardware' },
  { key: 'tools', label: 'Tools & Teamwork' },
];

export default function App() {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Interactive contact card state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const visibleSkillGroups =
    skillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.filterKey === skillFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback selection copy if clipboard API is restricted
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormFeedback('Please fill in your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${messageBody.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormFeedback(
      `Opening your email client to send a message to ${PROFILE.email}. You can also copy the email address directly.`
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Navbar />

      <main>
        {/* 1. Hero / Introduction Section */}
        <section id="about" className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Core Identity & About */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-sm font-medium text-blue-600">
                    {PROFILE.university} · {PROFILE.location}
                  </p>
                  <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-900">
                    {PROFILE.fullName}
                  </h1>
                  <p className="mt-4 text-lg font-medium leading-snug text-slate-800 sm:text-xl">
                    {PROFILE.headline}
                  </p>

                  <div className="mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-slate-600">
                    {PROFILE.aboutParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    Contact Me
                  </a>
                </div>
              </div>

              {/* Right Column: Structured Academic Snapshot */}
              <div className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                      <span className="font-display text-base font-semibold text-slate-900">
                        Academic & Profile Summary
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        CGPA {PROFILE.cgpa}
                      </span>
                    </div>

                    <dl className="mt-5 space-y-4 text-sm">
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs font-medium text-slate-500">Degree Program</dt>
                        <dd className="font-medium text-slate-900">
                          B.Tech in Computer Science & Engineering (AI & ML)
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 border-t border-slate-200/70 pt-3.5">
                        <dt className="text-xs font-medium text-slate-500">Institution & Year</dt>
                        <dd className="font-medium text-slate-900">
                          REVA University, Bengaluru · Second-Year Undergraduate
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 border-t border-slate-200/70 pt-3.5">
                        <dt className="text-xs font-medium text-slate-500">Primary Technical Focus</dt>
                        <dd className="text-slate-700">
                          Python · C Programming · Data Structures & Algorithms · AI/ML Foundations
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 border-t border-slate-200/70 pt-3.5">
                        <dt className="text-xs font-medium text-slate-500">Languages</dt>
                        <dd className="text-slate-700">
                          {PROFILE.languages.join(' · ')} ({PROFILE.languagesNote})
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-sm">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors duration-150 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors duration-150 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub (@{PROFILE.githubHandle})</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Key Highlights Strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {KEY_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-800">{item.label}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{item.context}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Education Section */}
        <section id="education" className="border-b border-slate-200/80 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600">Academic Background</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Education
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Academic institutions, degrees, timelines, and grades from the LinkedIn profile.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {EDUCATION.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <GraduationCap className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {entry.institution}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {entry.timeline}
                      </span>
                    </div>

                    <p className="mt-3 text-base font-medium leading-snug text-slate-800">
                      {entry.degree}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                      <span className="font-medium text-slate-900 tabular-nums">
                        Grade: {entry.grade}
                      </span>
                      {entry.activities && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span>Activities & Societies: {entry.activities}</span>
                        </>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {entry.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    <span className="font-medium text-slate-800">Recorded Skills: </span>
                    <span>{entry.skills.join(' · ')}</span>
                    {entry.additionalSkillsNote && (
                      <span className="text-slate-500"> ({entry.additionalSkillsNote})</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Technical Skills Section */}
        <section id="skills" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-600">Core Competencies</p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Technical Skills & Tools
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Skills, coursework disciplines, and connected tools documented across the profile.
                </p>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {SKILL_FILTERS.map((tab) => {
                  const active = skillFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSkillFilter(tab.key)}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleSkillGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{group.summary}</p>

                  <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                      >
                        <span className="text-sm font-medium text-slate-900">{skill.name}</span>
                        <span className="text-xs text-slate-500">{skill.source}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Projects Section */}
        <section id="projects" className="border-b border-slate-200/80 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-600">Applied Engineering</p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Projects
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Projects featured in the LinkedIn profile export, including hardware integration
                  and C programming coursework.
                </p>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-700"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>View GitHub (@{PROFILE.githubHandle})</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-7"
                >
                  <div>
                    <ProjectVisual projectId={project.id} />

                    <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      <span className="font-mono tabular-nums">{project.timeline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.association}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <div className="text-xs font-medium text-slate-500">Tech Stack</div>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {project.techStack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      Project Details
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-blue-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                    >
                      <Github className="h-4 w-4" />
                      <span>
                        {project.githubRepoLabel ? project.githubRepoLabel : 'GitHub Profile'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-xs text-slate-500">
              Note: LinkedIn records 5 total projects on the profile; the 2 projects expanded in
              the exported PDF are presented above. Visit{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-700 underline underline-offset-2 hover:text-blue-600"
              >
                github.com/{PROFILE.githubHandle}
              </a>{' '}
              for repositories.
            </p>
          </div>
        </section>

        {/* 5. Certifications & Achievements Section */}
        <section id="certifications" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600">Verified Credentials & Milestones</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Certifications & Achievements
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Licenses, certifications, academic honors, and activities documented in the profile.
              </p>
            </div>

            {/* Certifications Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5 font-medium text-blue-600">
                        <Award className="h-4 w-4" aria-hidden="true" />
                        <span>{cert.issuer}</span>
                      </span>
                      <span className="font-mono tabular-nums">Issued {cert.issuedDate}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600">{cert.details}</p>

                    {cert.credentialsList && (
                      <ul className="mt-4 divide-y divide-slate-200/80 border-y border-slate-200/80">
                        {cert.credentialsList.map((item) => (
                          <li
                            key={item}
                            className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-800"
                          >
                            <span>{item}</span>
                            <span className="text-xs font-normal text-slate-500">IBM Certificate</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {cert.recipientName && (
                    <div className="mt-5 text-xs text-slate-500">
                      Credential issued to <span className="font-medium text-slate-700">{cert.recipientName}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <p className="mt-4 text-xs text-slate-500">
              LinkedIn lists 4 total Licenses & Certifications; the Udemy certification and IBM
              certificates visible in the profile export are shown above.
            </p>

            {/* Academic & Extracurricular Achievements */}
            <div className="mt-12">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Academic & Extracurricular Highlights
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ACHIEVEMENTS_AND_ACTIVITY.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="text-xs font-medium text-blue-600">{item.context}</div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Resume Section */}
        <section id="resume" className="border-b border-slate-200/80 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-600">Curriculum Vitae</p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Resume
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Structured summary preview and direct PDF download for recruiters.
                </p>
              </div>

              <a
                href="/resume.pdf"
                download="L_Navya_Kandra_Resume.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

            {/* Structured Document Summary Preview */}
            <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <FileText className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    <span>Resume Summary Preview</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{PROFILE.headline}</p>
                </div>

                <div className="space-y-1 text-sm text-slate-600 sm:text-right">
                  <div>{PROFILE.location}</div>
                  <div>{PROFILE.email}</div>
                  <div className="font-mono text-xs text-slate-500">
                    github.com/{PROFILE.githubHandle}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Education
                    </h4>
                    <div className="mt-3 space-y-4">
                      {EDUCATION.map((edu) => (
                        <div key={edu.id} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-semibold text-slate-900">{edu.institution}</span>
                            <span className="font-mono text-xs text-slate-500 tabular-nums">
                              {edu.timeline}
                            </span>
                          </div>
                          <div className="mt-0.5 text-sm text-slate-700">{edu.degree}</div>
                          <div className="mt-1 text-xs font-medium text-slate-600 tabular-nums">
                            Grade: {edu.grade}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Featured Projects
                    </h4>
                    <div className="mt-3 space-y-3">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-semibold text-slate-900">{proj.title}</span>
                            <span className="font-mono text-xs text-slate-500 tabular-nums">
                              {proj.timeline}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-slate-600">{proj.summary}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Core Technical Skills
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      Python (Programming Language), C (Programming Language), Artificial
                      Intelligence, Machine Learning, Data Structures & Algorithms, Python for Data
                      Science, Data Analysis Using Python, MIT App Inventor, Arduino UNO, RFID,
                      Problem Solving, GitHub, Teamwork.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Certifications
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                      <li>
                        <span className="font-medium text-slate-900">Udemy:</span> Complete Data
                        Structures and Algorithms Course in Python (Nov 2026)
                      </li>
                      <li>
                        <span className="font-medium text-slate-900">IBM:</span> Python for Data
                        Science & Data Analysis Using Python (Apr 2026)
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Languages
                    </h4>
                    <p className="mt-2 text-sm text-slate-700">{PROFILE.languages.join(' · ')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Contact Section */}
        <section id="contact" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Direct Contact Details */}
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-blue-600">Get in Touch</p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Contact Information
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Open to academic collaborations, internship opportunities, and software or AI/ML
                  projects. Reach out directly via email or connect on LinkedIn and GitHub.
                </p>

                <div className="mt-8 space-y-4">
                  {/* Email Row with Copy Button */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-500">Email</div>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block truncate text-sm font-medium text-slate-900 hover:text-blue-600"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <MapPin className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-medium text-slate-500">Location</div>
                      <div className="text-sm font-medium text-slate-900">
                        {PROFILE.location}, India
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-500">LinkedIn</div>
                        <div className="truncate text-sm font-medium text-slate-900">
                          in/l-navya-kandra-b0821b384
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>

                  {/* GitHub */}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Github className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-500">GitHub</div>
                        <div className="truncate text-sm font-medium text-slate-900">
                          github.com/{PROFILE.githubHandle}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Contact Card */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Compose an inquiry directly to {PROFILE.email} using your default mail client.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Jane Doe"
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="Write a brief message about an internship, project, or collaboration..."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      required
                    />
                  </div>

                  {formFeedback && (
                    <p
                      role="status"
                      className="mt-4 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700"
                    >
                      {formFeedback}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Direct recipient: {PROFILE.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <Send className="h-4 w-4" />
                      <span>Compose Email</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.university}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-slate-900"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href="/resume.pdf"
              download="L_Navya_Kandra_Resume.pdf"
              className="transition-colors duration-150 hover:text-slate-900"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
