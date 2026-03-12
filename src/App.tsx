import { motion, type Variants } from 'framer-motion'
import { Routes, Route, Navigate } from 'react-router-dom'
import React from 'react'
import './style.css'

const container: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

type ProfileData = {
  name: string
  location: string
  email: string
  phone: string
  role: string
  about?: string | null
}

function PortfolioPage() {
  const [profile, setProfile] = React.useState<ProfileData>({
    name: 'Loading...',
    location: '',
    email: '',
    phone: '',
    role: 'Full Stack Developer | AI/ML Enthusiast',
  })
  const [content, setContent] = React.useState<any>({})
  const [projects, setProjects] = React.useState<ProjectDto[]>([])
  const [loadingProjects, setLoadingProjects] = React.useState(true)

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, projectsRes, contentRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/profile`),
          fetch(`${API_BASE_URL}/api/projects`),
          fetch(`${API_BASE_URL}/api/content`),
        ])

        if (profileRes.ok) {
          const profileData = (await profileRes.json()) as ProfileData
          setProfile(profileData)
        }

        if (projectsRes.ok) {
          const projectsData = (await projectsRes.json()) as ProjectDto[]
          setProjects(projectsData)
        }

        if (contentRes.ok) {
          const contentData = await contentRes.json()
          setContent(contentData)
        }
      } catch (error) {
        console.error('Failed to load data:', error)
      } finally {
        setLoadingProjects(false)
      }
    }

    void fetchData()
  }, [])

  return (
    <div className="bg-bg-dark text-slate-50 min-h-screen">
      <div className="relative min-h-screen">
        {/* background glow */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -left-40 top-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        </div>

        {/* top nav */}
        <header className="sticky top-0 z-20 bg-[#050811]/95 backdrop-blur-xl border-b border-cyan-500/20">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
            <span className="text-xl font-semibold tracking-tight text-cyan-400">
              {profile.name}
            </span>
            <ul className="flex items-center gap-8 text-sm text-slate-200">
              <li>
                <a href="#home" className="border-b-2 border-cyan-400 pb-0.5">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-300">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyan-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-300">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </header>

        {/* main content */}
        <main className="mx-auto max-w-6xl px-4 pb-20 pt-14 md:px-6 lg:px-8">
          {/* 1️⃣ Hero: AI/ML themed */}
          <section
            id="home"
            className="flex flex-col items-center gap-12 py-10 md:flex-row md:items-center md:justify-between"
          >
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="max-w-xl space-y-5"
            >
              <p className="text-sm font-medium text-sky-400">Hi, I&apos;m</p>
              <h1 className="text-4xl font-bold tracking-tight text-sky-50 sm:text-5xl lg:text-6xl">
                {profile.name.split(' ')[0]} <span className="text-sky-400">{profile.name.split(' ').slice(1).join(' ')}</span>
              </h1>
              <p className="text-xl font-semibold text-sky-100 sm:text-2xl">
                {profile.role}
              </p>
              <p className="text-sm text-slate-300 max-w-xl">
                {content.heroDescription ||
                  'I build intelligent systems that understand the visual world using deep learning, YOLO object detection, and end‑to‑end computer vision pipelines.'}
              </p>
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
                {(content.heroChips || ['Python', 'Computer Vision', 'YOLO', 'Deep Learning']).map((s: string) => (
                  <span
                    key={s}
                    className="chip bg-slate-950/80 text-sky-200 border-sky-500/60"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="rounded-full bg-sky-400 px-6 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 hover:bg-sky-300"
                >
                  View Projects
                </a>
                <a
                  href="#resume"
                  className="rounded-full border border-sky-500/70 px-6 py-2 text-sm font-semibold text-sky-200 hover:bg-sky-500/10"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>

            {/* circular image placeholder for future photo */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="relative flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 via-cyan-400 to-sky-600 p-[4px] shadow-[0_0_45px_rgba(56,189,248,0.8)] md:h-72 md:w-72"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950/90 bg-[radial-gradient(circle_at_top,#0ea5e9_0,transparent_55%)]">
                <img
                  src="/image.jpg"
                  alt="Neeraj Kotagiri"
                  className="h-auto w-auto rounded-full object-cover object-center"
                />
              </div>
            </motion.div>
          </section>

          {/* 2️⃣ About Me – AI/ML focus */}
          <section id="about" className="mt-4 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.9)]">
              <h2 className="section-heading mb-3 text-2xl">About Me</h2>
              <p className="text-sm text-slate-300">
                {content.aboutParagraph ||
                  "I'm an AI/ML engineer with a B.Tech in Electronics and Communication Engineering, passionate about solving real‑world problems with computer vision and deep learning."}
              </p>
              <div className="mt-4 grid gap-3 text-sm text-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Location</span>
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Education</span>
                  <span>{content.about?.education || 'B.Tech, ECE'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Focus</span>
                  <span>{content.about?.focus || 'Computer vision, YOLO, real‑time ML systems'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Key project</span>
                  <span>{content.about?.keyProject || 'Traffic Management System with YOLO + ANPR'}</span>
                </div>
              </div>
            </div>

            {/* 3️⃣ Skills – AI/ML oriented */}
            <div
              id="skills"
              className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.9)]"
            >
              <h2 className="section-heading mb-3 text-2xl">Skills</h2>
              <div className="space-y-4 text-sm text-slate-200">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Languages
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {(content.skills?.languages || ['Python', 'SQL', 'Java']).map((s: string) => (
                      <span key={s} className="chip text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    AI / ML
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {(content.skills?.aiMl || ['Machine Learning', 'Deep Learning', 'Computer Vision', 'YOLO']).map(
                      (s: string) => (
                        <span key={s} className="chip text-[11px]">
                          {s}
                        </span>
                      ),
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Tools
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {(content.skills?.tools || ['OpenCV', 'TensorFlow', 'PyTorch', 'Git', 'Docker']).map((s: string) => (
                      <span key={s} className="chip text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4️⃣ Projects – ML focused cards */}
          <section id="projects" className="mt-10 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="section-heading text-2xl">Projects</h2>
              <span className="section-subtitle">Selected Work</span>
            </div>
            {loadingProjects ? (
              <div className="text-center py-8 text-slate-300">
                <p>Loading projects...</p>
              </div>
            ) : projects.filter(p => p.visible !== false).length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {projects.filter(p => p.visible !== false).map((project) => (
                  <ProjectCard
                    key={project.id}
                    name={project.title}
                    tagline={project.tagline || 'Featured project'}
                    description={project.description}
                    extra={project.extra}
                    tech={project.technologies}
                    github={project.link ?? undefined}
                    imageUrl={project.imageUrl}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-300">
                <p>No projects added yet.</p>
              </div>
            )}
          </section>

          {/* 5️⃣ Experience timeline */}
          <section className="mt-10 space-y-4">
            <h2 className="section-heading text-2xl">Experience</h2>
            <div className="relative border-l border-slate-700/70 pl-6">
              {((content.experience as any[]) || [
                {
                  label: 'Internship',
                  title: 'AI / Computer Vision Intern',
                  date: '2024 · Traffic Management System',
                  description:
                    'Worked on a traffic management application using YOLO and ANPR cameras to detect vehicles and road violations in real time.',
                  bullets: [
                    'Implemented YOLO-based vehicle and helmet detection pipelines.',
                    'Processed ANPR camera frames to extract and validate license plates.',
                    'Helped tune models and visualize detection results for reporting.',
                  ],
                },
              ]).map((item, idx) => (
                <div key={idx} className="mb-6 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                    {item.label}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-50">
                      {item.title}
                    </p>
                    <span className="rounded-full bg-slate-900/80 px-3 py-1 text-[11px] text-slate-200">
                      {item.date}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">
                    {item.description}
                  </p>
                  {item.bullets && (
                    <ul className="mt-2 space-y-1 text-xs text-slate-300">
                      {item.bullets.map((b: string, i: number) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 6️⃣ Resume + Contact cards */}
          <section
            id="contact"
            className="mt-10 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]"
          >
            {content.resumeUrl ? (
              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-6">
                <h2 className="section-heading mb-2 text-2xl">Resume</h2>
                <p className="text-sm text-slate-200">
                  Download my full resume with detailed experience, education, and skills.
                </p>
                <a
                  id="resume"
                  href={content.resumeUrl}
                  className="mt-4 inline-flex rounded-full bg-sky-400 px-6 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-300"
                >
                  Download Resume
                </a>
              </div>
            ) : null}

            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-6">
              <h2 className="section-heading mb-2 text-2xl">Contact</h2>
              <p className="mb-3 text-sm text-slate-200">
                I&apos;m open to AI/ML and computer vision roles, internships, and
                interesting project collaborations.
              </p>
              <div className="space-y-2 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <span className="text-sky-400">✉️</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-sky-300"
                  >
                    {profile.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sky-400">📱</span>
                  <a
                    href={`tel:${profile.phone}`}
                    className="hover:text-sky-300"
                  >
                    {profile.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sky-400">💼</span>
                  <a
                    href={content.contact?.linkedin || "https://www.linkedin.com/in/neeraj-kotagiri"}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-300"
                  >
                    LinkedIn
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sky-400">💻</span>
                  <a
                    href={content.contact?.github || "https://github.com/yourusername"}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-300"
                  >
                    GitHub
                  </a>
                </div>
              </div>

              {/* simple contact form UI */}
              <form
                className="mt-4 space-y-3 text-sm"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <div className="grid gap-1">
                  <label className="text-xs text-slate-300">Name</label>
                  <input
                    type="text"
                    className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid gap-1">
                  <label className="text-xs text-slate-300">Email</label>
                  <input
                    type="email"
                    className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="grid gap-1">
                  <label className="text-xs text-slate-300">Message</label>
                  <textarea
                    rows={4}
                    className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-sky-400 px-5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

type ProjectDto = {
  id: number
  title: string
  tagline?: string
  description: string
  extra?: string
  technologies: string[]
  link?: string | null
  imageUrl?: string | null
  visible?: boolean
}

function AdminPage() {
  const [password, setPassword] = React.useState('')
  const [token, setToken] = React.useState<string | null>(
    window.localStorage.getItem('adminToken'),
  )
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [projects, setProjects] = React.useState<ProjectDto[]>([])
  const [profile, setProfile] = React.useState<ProfileData>({
    name: '',
    location: '',
    email: '',
    phone: '',
    role: '',
  })
  const [editingProfile, setEditingProfile] = React.useState(false)
  const [contentJson, setContentJson] = React.useState('')
  const [form, setForm] = React.useState({
    id: 0,
    title: '',
    tagline: '',
    description: '',
    extra: '',
    technologies: '',
    link: '',
    imageUrl: '',
    visible: true,
  })

  const isEditing = form.id !== 0

  React.useEffect(() => {
    if (!token) return
    void fetchProjects()
    void fetchProfile()
    void fetchContent()
  }, [token])

  async function fetchContent() {
    try {
      const res = await fetch(`${API_BASE_URL}/api/content`)
      if (res.ok) {
        const data = await res.json()
        setContentJson(JSON.stringify(data, null, 2))
      }
    } catch {
      // ignore
    }
  }

  async function fetchProjects() {
    try {
      const res = await fetch(`${API_BASE_URL}/api/projects`)
      const data = (await res.json()) as ProjectDto[]
      setProjects(data)
    } catch {
      setError('Failed to load projects')
    }
  }

  async function fetchProfile() {
    try {
      const res = await fetch(`${API_BASE_URL}/api/profile`)
      const data = (await res.json()) as ProfileData
      setProfile(data)
    } catch {
      setError('Failed to load profile')
    }
  }

  async function handleUpdateProfile() {
    if (!token) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/api/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      })
      if (!res.ok) {
        throw new Error('Failed to update profile')
      }
      await fetchProfile()
      setEditingProfile(false)
    } catch (err) {
      setError((err as Error).message || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!res.ok) {
        throw new Error('Invalid password')
      }
      const data = (await res.json()) as { token: string }
      window.localStorage.setItem('adminToken', data.token)
      setToken(data.token)
      setPassword('')
      await fetchProjects()
    } catch (err) {
      setError((err as Error).message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    window.localStorage.removeItem('adminToken')
    setToken(null)
    setProjects([])
  }

  function resetForm() {
    setForm({
      id: 0,
      title: '',
      tagline: '',
      description: '',
      extra: '',
      technologies: '',
      link: '',
      imageUrl: '',
      visible: true,
    })
  }

  function handleEdit(project: ProjectDto) {
    setForm({
      id: project.id,
      title: project.title,
      tagline: project.tagline ?? '',
      description: project.description,
      extra: project.extra ?? '',
      technologies: project.technologies.join(', '),
      link: project.link ?? '',
      imageUrl: project.imageUrl ?? '',
      visible: project.visible ?? true,
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!token) return
    setLoading(true)
    setError(null)
    const payload = {
      title: form.title,
      tagline: form.tagline || undefined,
      description: form.description,
      extra: form.extra || undefined,
      technologies: form.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      link: form.link || null,
      imageUrl: form.imageUrl || null,
      visible: form.visible,
    }

    const method = isEditing ? 'PUT' : 'POST'
    const url = isEditing
      ? `${API_BASE_URL}/api/projects/${form.id}`
      : `${API_BASE_URL}/api/projects`

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        throw new Error('Save failed')
      }
      await fetchProjects()
      resetForm()
    } catch (err) {
      setError((err as Error).message || 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: number) {
    if (!token || !window.confirm('Delete this project?')) return
    try {
      await fetch(`${API_BASE_URL}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      await fetchProjects()
    } catch {
      setError('Delete failed')
    }
  }

  async function handleToggleVisibility(id: number) {
    if (!token) return
    try {
      // Find the current project
      const project = projects.find(p => p.id === id)
      if (!project) return

      // Toggle visibility
      const updatedVisible = project.visible !== false ? false : true

      const payload = {
        title: project.title,
        tagline: project.tagline,
        description: project.description,
        extra: project.extra,
        technologies: project.technologies,
        link: project.link,
        imageUrl: project.imageUrl,
        visible: updatedVisible,
      }

      await fetch(`${API_BASE_URL}/api/projects/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      await fetchProjects()
    } catch {
      setError('Toggle visibility failed')
    }
  }

  if (!token) {
    return (
      <div className="bg-bg-dark text-slate-50 min-h-screen flex flex-col">
        <header className="border-b border-cyan-500/20 bg-[#050811]/95 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 md:px-6">
            <span className="text-lg font-semibold tracking-tight text-cyan-400">
              Neeraj Admin
            </span>
            <span className="text-xs text-slate-400">Project dashboard</span>
          </nav>
        </header>
        <div className="flex flex-1 items-center justify-center px-4 py-6">
          <div className="glass-panel gradient-border w-full max-w-md p-6 space-y-4">
            <h1 className="text-2xl font-semibold text-sky-50">Admin login</h1>
            <p className="text-sm text-slate-300">
              Enter the admin password to manage portfolio projects.
            </p>
          {error && (
            <p className="text-sm text-rose-400 bg-rose-950/40 border border-rose-800/60 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
            <form className="space-y-4" onSubmit={handleLogin}>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-200">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !password}
                className="w-full rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 hover:bg-cyan-300 disabled:opacity-60"
              >
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-dark text-slate-50 min-h-screen px-4 py-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold text-sky-50">
            Admin • Manage Projects
          </h1>
          <button
            onClick={handleLogout}
            className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs text-slate-200 hover:border-sky-500 hover:text-sky-200"
          >
            Log out
          </button>
        </div>
        {error && (
          <p className="text-sm text-rose-400 bg-rose-950/40 border border-rose-800/60 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {/* Profile Management Section */}
        <div className="glass-panel gradient-border p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="section-heading text-base">Profile Settings</h2>
            {!editingProfile && (
              <button
                onClick={() => setEditingProfile(true)}
                className="rounded-lg bg-sky-500 px-3 py-1 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Edit Profile
              </button>
            )}
          </div>

          {editingProfile ? (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault()
                void handleUpdateProfile()
              }}
            >
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">Name</label>
                <input
                  value={profile.name}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Location
                </label>
                <input
                  value={profile.location}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, location: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, email: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">Phone</label>
                <input
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">Role</label>
                <input
                  value={profile.role}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, role: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="rounded-lg border border-slate-600 bg-transparent px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400 hover:text-sky-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid gap-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Name</span>
                <span className="text-slate-50">{profile.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Location</span>
                <span className="text-slate-50">{profile.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Email</span>
                <span className="text-slate-50">{profile.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Phone</span>
                <span className="text-slate-50">{profile.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Role</span>
                <span className="text-slate-50">{profile.role}</span>
              </div>
            </div>
          )}
        </div>

        {/* raw content editor */}
        <div className="glass-panel gradient-border p-4 space-y-3">
          <h2 className="section-heading text-base">Raw site content (JSON)</h2>
          <textarea
            value={contentJson}
            onChange={(e) => setContentJson(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
          />
          <div className="flex gap-2">
            <button
              onClick={async () => {
                try {
                  const parsed = JSON.parse(contentJson)
                  setLoading(true)
                  const res = await fetch(`${API_BASE_URL}/api/content`, {
                    method: 'PUT',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(parsed),
                  })
                  if (!res.ok) throw new Error('Save failed')
                  await fetchContent()
                } catch (err) {
                  setError((err as Error).message || 'Invalid JSON')
                } finally {
                  setLoading(false)
                }
              }}
              className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60"
            >
              Save content
            </button>
            <button
              onClick={() => void fetchContent()}
              className="rounded-lg border border-slate-600 bg-transparent px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400 hover:text-sky-200"
            >
              Reload
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.7fr)]">
          <div className="glass-panel gradient-border p-4 space-y-3">
            <h2 className="section-heading text-base">Add / Edit project</h2>
            <form className="space-y-3" onSubmit={handleSubmit}>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Tagline (short one-liner)
                </label>
                <input
                  value={form.tagline}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, tagline: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  placeholder="e.g., YOLO-powered intelligent monitoring"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  rows={4}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Extra Info (optional - features/details)
                </label>
                <textarea
                  value={form.extra}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, extra: e.target.value }))
                  }
                  rows={3}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  placeholder="Additional features or details about the project"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Technologies (comma separated)
                </label>
                <input
                  value={form.technologies}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, technologies: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Link (optional)
                </label>
                <input
                  value={form.link}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, link: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  placeholder="https://"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs font-medium text-slate-200">
                  Project Image (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      try {
                        const formData = new FormData()
                        formData.append('file', file)

                        const response = await fetch(`${API_BASE_URL}/api/upload-image`, {
                          method: 'POST',
                          headers: {
                            'Authorization': `Bearer ${token}`,
                          },
                          body: formData,
                        })

                        if (response.ok) {
                          const data = await response.json()
                          setForm((f) => ({ ...f, imageUrl: data.imageUrl }))
                        } else {
                          alert('Failed to upload image')
                        }
                      } catch (error) {
                        console.error('Upload error:', error)
                        alert('Failed to upload image')
                      }
                    }
                  }}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 file:mr-4 file:rounded file:border-0 file:bg-sky-500 file:px-2 file:py-1 file:text-xs file:text-slate-950 file:hover:bg-sky-400"
                />
                {form.imageUrl && (
                  <img
                    src={form.imageUrl}
                    alt="preview"
                    className="mt-2 h-20 w-full object-contain rounded"
                  />
                )}
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="visible"
                  checked={form.visible}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, visible: e.target.checked }))
                  }
                  className="rounded border border-slate-700 bg-slate-950/70 text-sky-400 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
                <label htmlFor="visible" className="text-xs font-medium text-slate-200">
                  Show project on portfolio
                </label>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={loading || !form.title || !form.description}
                  className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60"
                >
                  {isEditing ? 'Update project' : 'Add project'}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-slate-600 bg-transparent px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400 hover:text-sky-200"
                  >
                    Cancel edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="glass-panel gradient-border p-4 space-y-3">
            <h2 className="section-heading text-base">Current projects</h2>
            {projects.length === 0 ? (
              <p className="text-xs text-slate-300">
                No projects yet. Add your first project using the form.
              </p>
            ) : (
              <ul className="space-y-3 text-xs text-slate-200">
                {projects.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-sky-50">{p.title}</p>
                        <p className="mt-1 text-[11px] text-slate-300">
                          {p.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span key={t} className="chip text-[10px]">
                              {t}
                            </span>
                          ))}
                        </div>
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex text-[11px] text-sky-300 hover:text-sky-200"
                          >
                            View project ↗
                          </a>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => handleEdit(p)}
                          className="rounded-full border border-sky-600/80 px-2 py-0.5 text-[10px] text-sky-100 hover:bg-sky-500/20"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => void handleToggleVisibility(p.id)}
                          className={`rounded-full border px-2 py-0.5 text-[10px] ${
                            p.visible !== false
                              ? 'border-amber-600/80 text-amber-200 hover:bg-amber-600/20'
                              : 'border-green-600/80 text-green-200 hover:bg-green-600/20'
                          }`}
                        >
                          {p.visible !== false ? 'Hide' : 'Show'}
                        </button>
                        <button
                          onClick={() => void handleDelete(p.id)}
                          className="rounded-full border border-rose-700/80 px-2 py-0.5 text-[10px] text-rose-200 hover:bg-rose-600/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

type ProjectCardProps = {
  name: string
  tagline: string
  description: string
  extra?: string
  tech: string[]
  github?: string
  imageUrl?: string | null
}

const ProjectCard = ({
  name,
  tagline,
  description,
  extra,
  tech,
  github,
  imageUrl,
}: ProjectCardProps) => (
  <motion.article
    variants={container}
    className="group relative overflow-hidden rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950/90 p-4 shadow-sm shadow-slate-950/80 md:p-5"
  >
    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
      <div className="absolute -right-10 top-0 h-40 w-40 rotate-12 bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-32 w-32 -rotate-6 bg-sky-500/10 blur-3xl" />
    </div>
    <div className="relative space-y-2">
      <div className="mb-2 h-32 w-full overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950/90 ring-1 ring-slate-700/70 group-hover:ring-sky-500/60">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-auto w-auto items-center justify-center text-[11px] text-slate-400">
            Project image
          </div>
        )}
      </div>
      <h3 className="text-sm font-semibold text-sky-50 sm:text-base">{name}</h3>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300/80">
        {tagline}
      </p>
      <p className="mt-1 text-xs text-slate-300 sm:text-sm">{description}</p>
      {extra && <p className="mt-1 text-xs text-slate-300 sm:text-sm">{extra}</p>}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <span
            key={t}
            className="chip bg-slate-900/90 text-[11px] text-sky-100/90 border-sky-700/70"
          >
            {t}
          </span>
        ))}
      </div>
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex text-[11px] font-medium text-sky-300 hover:text-sky-200"
        >
          View on GitHub ↗
        </a>
      )}
    </div>
  </motion.article>
)

export default App

