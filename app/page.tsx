"use client"

import { useEffect, useState } from "react"

export default function Dashboard() {
  const [isTwoColumn, setIsTwoColumn] = useState(false)

  useEffect(() => {
    const checkWidth = () => {
      setIsTwoColumn(window.innerWidth >= 768)
    }
    checkWidth()
    window.addEventListener("resize", checkWidth)
    return () => window.removeEventListener("resize", checkWidth)
  }, [])

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center font-bold text-sm">
            D
          </div>
          <span className="font-semibold text-lg">Dashboard</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Overview</a>
          <a href="#" className="hover:text-white transition-colors">Analytics</a>
          <a href="#" className="hover:text-white transition-colors">Settings</a>
        </div>
      </nav>

      {/* Page Header */}
      <header className="px-6 py-8 border-b border-slate-700/50">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mt-1">Welcome back, here is your activity overview</p>
      </header>

      {/* Mode Indicator */}
      <div className="px-6 pt-6">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
          isTwoColumn 
            ? "bg-emerald-500/20 text-emerald-400" 
            : "bg-amber-500/20 text-amber-400"
        }`}>
          <span className={`w-2 h-2 rounded-full ${isTwoColumn ? "bg-emerald-400" : "bg-amber-400"}`} />
          {isTwoColumn ? "Two Column Mode" : "One Column Mode"}
        </div>
      </div>

      {/* Main Content */}
      <main className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Left Column */}
          <div className="space-y-6">
            <ProfileCard />
            <SkillsCard />
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <ActivityCard
              accentColor="bg-indigo-500"
              title="New Project Created"
              description="You created a new project called 'Marketing Dashboard' with 12 tasks and 3 team members assigned."
              timestamp="2 hours ago"
            />
            <ActivityCard
              accentColor="bg-emerald-500"
              title="Task Completed"
              description="Successfully deployed the production build to the staging environment for final review."
              timestamp="5 hours ago"
            />
            <ActivityCard
              accentColor="bg-amber-500"
              title="Team Update"
              description="Sarah joined your team as a frontend developer. Send her a welcome message to get started."
              timestamp="1 day ago"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-700/50 py-6">
        <p className="text-center text-sm text-slate-500">
          Built with Next.js and Tailwind CSS. Responsive at 768px breakpoint.
        </p>
      </footer>
    </div>
  )
}

function ProfileCard() {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face" 
            alt="Profile avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Alex Morgan</h2>
          <p className="text-slate-400 text-sm">Senior Product Designer</p>
        </div>
      </div>
      
      <p className="text-slate-300 text-sm mt-4 leading-relaxed">
        Passionate about creating intuitive user experiences and building products that make a difference. Currently focused on design systems and accessibility.
      </p>

      <div className="flex gap-4 mt-6">
        <div className="flex-1 bg-[#0f172a] rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-white">24</p>
          <p className="text-xs text-slate-400 mt-1">Projects</p>
        </div>
        <div className="flex-1 bg-[#0f172a] rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-white">142</p>
          <p className="text-xs text-slate-400 mt-1">Tasks</p>
        </div>
      </div>
    </div>
  )
}

function SkillsCard() {
  const skills = [
    { name: "HTML", percentage: 90, color: "bg-orange-500" },
    { name: "CSS", percentage: 75, color: "bg-blue-500" },
    { name: "JavaScript", percentage: 60, color: "bg-yellow-500" },
  ]

  return (
    <div className="bg-[#1e293b] rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Skills</h3>
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-slate-300">{skill.name}</span>
              <span className="text-slate-400">{skill.percentage}%</span>
            </div>
            <div className="h-2 bg-[#0f172a] rounded-full overflow-hidden">
              <div 
                className={`h-full ${skill.color} rounded-full transition-all duration-500`}
                style={{ width: `${skill.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ActivityCard({ 
  accentColor, 
  title, 
  description, 
  timestamp 
}: { 
  accentColor: string
  title: string
  description: string
  timestamp: string
}) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-5 flex gap-4">
      <div className={`w-1 ${accentColor} rounded-full shrink-0`} />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-white">{title}</h3>
        <p className="text-sm text-slate-400 mt-1 leading-relaxed line-clamp-2">{description}</p>
        <p className="text-xs text-slate-500 mt-3 text-right">{timestamp}</p>
      </div>
    </div>
  )
}
