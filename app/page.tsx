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
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
        <div className="w-9 h-9 rounded-lg bg-indigo-500 flex items-center justify-center font-bold text-lg">
          A
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Overview</a>
          <a href="#" className="hover:text-white transition-colors">Projects</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      {/* Page Header */}
      <header className="px-6 py-8 border-b border-slate-700/50">
        <h1 className="text-3xl font-bold text-white">Anes Ahmed</h1>
        <p className="text-slate-400 mt-1">Junior IT Technician — Network Technology & IT Support</p>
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
      <main className="p-6 flex-1">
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
              title="Manual QA Tester"
              description="Tested web applications, identified and documented bugs, and collaborated with developers to improve system quality at Nation Dev Stockholm."
              timestamp="2026"
            />
            <ActivityCard
              accentColor="bg-emerald-500"
              title="Security Research"
              description="Identified and responsibly disclosed a security vulnerability on the Nation.dev exam platform to the internship coordinator."
              timestamp="Recently"
            />
            <ActivityCard
              accentColor="bg-amber-500"
              title="Thesis: SSH Hardening"
              description="Completed YH komvuxarbete on Ubuntu Server security using SSH key authentication, MFA with Google Authenticator, UFW firewall, and PAM modules."
              timestamp="This week"
            />
            <ActivityCard
              accentColor="bg-purple-500"
              title="Network & Cloud Labs"
              description="Configured VLANs, routing, DNS and DHCP in Cisco Packet Tracer. Launched AWS EC2 instances and managed S3 storage."
              timestamp="2025–2026"
            />
            <ActivityCard
              accentColor="bg-blue-500"
              title="AI Web Development"
              description="Used AI-based tools including v0 and Lovable to build and deploy web applications, demonstrating practical GenAI literacy."
              timestamp="Ongoing"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-6">
        <p className="text-center text-sm text-slate-500">
          Built by Anes Ahmed — YH Nätverksteknik, Jensen Campus Stockholm | anesjemal1@gmail.com
        </p>
      </footer>
    </div>
  )
}

function ProfileCard() {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">
          A
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Anes Ahmed</h2>
          <p className="text-slate-400 text-sm">Junior IT Technician & QA Tester</p>
        </div>
      </div>
      
      <p className="text-slate-300 text-sm mt-4 leading-relaxed">
        Driven and service-oriented junior IT technician with a background in network technology. Experienced in IT support, troubleshooting, virtualization, and working with Active Directory, Microsoft 365, AWS, and Linux environments. Currently based in Stockholm.
      </p>

      <div className="flex gap-4 mt-6">
        <div className="flex-1 bg-[#0f172a] rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-white">4</p>
          <p className="text-xs text-slate-400 mt-1">Languages</p>
        </div>
        <div className="flex-1 bg-[#0f172a] rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-white">5</p>
          <p className="text-xs text-slate-400 mt-1">Labs</p>
        </div>
      </div>
    </div>
  )
}

function SkillsCard() {
  const skills = [
    { name: "Windows 10/11", percentage: 85, color: "bg-blue-500" },
    { name: "Cisco Networking", percentage: 80, color: "bg-cyan-500" },
    { name: "Linux/Ubuntu", percentage: 70, color: "bg-orange-500" },
    { name: "Network Security", percentage: 60, color: "bg-emerald-500" },
    { name: "AWS Cloud", percentage: 55, color: "bg-amber-500" },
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
