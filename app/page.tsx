"use client"

import { useEffect, useState } from "react"

export default function ResponsiveDemo() {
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
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      {/* Mode Banner */}
      <div
        className={`mb-8 rounded-xl p-4 text-center font-semibold text-lg transition-all border ${
          isTwoColumn
            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
            : "bg-amber-50 text-amber-700 border-amber-200"
        }`}
      >
        {isTwoColumn ? "Two Column Mode" : "One Column Mode"}
        <span className="block text-sm font-normal mt-1 opacity-75">
          {isTwoColumn
            ? "Screen width >= 768px - Content displayed side by side"
            : "Screen width < 768px - Content stacked vertically"}
        </span>
      </div>

      {/* Responsive Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Column 1 - Profile Card */}
        <div>
          <ProfileCard />
        </div>

        {/* Column 2 - Feed Posts */}
        <div className="space-y-4">
          <PostCard
            title="Getting Started with React"
            content="Learn the fundamentals of building modern web applications with React and discover best practices for component architecture."
          />
          <PostCard
            title="Design Systems 101"
            content="Explore how to create consistent, scalable design systems that improve collaboration between designers and developers."
          />
          <PostCard
            title="The Future of Web Development"
            content="A deep dive into emerging trends and technologies shaping the next generation of web experiences."
          />
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-12 text-center text-sm text-slate-400">
        <p>Resize your browser window to see the layout change at 768px</p>
        <p className="mt-1">
          Built with CSS Grid:{" "}
          <code className="bg-slate-200 text-slate-600 px-2 py-1 rounded text-xs font-mono">
            grid-cols-1 md:grid-cols-2
          </code>
        </p>
      </div>
    </div>
  )
}

function ProfileCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      {/* Avatar */}
      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold mb-4">
          JD
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Jane Doe</h2>
        <p className="text-slate-500 text-sm mt-1">Product Designer</p>
      </div>

      {/* Bio */}
      <p className="text-slate-600 text-sm mt-4 text-center leading-relaxed">
        Passionate about creating intuitive user experiences and building products that make a difference. Based in San Francisco.
      </p>

      {/* Stats */}
      <div className="flex justify-center gap-8 mt-6 pt-6 border-t border-slate-100">
        <div className="text-center">
          <p className="text-2xl font-bold text-slate-800">2.4k</p>
          <p className="text-xs text-slate-500 uppercase tracking-wide mt-1">Followers</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-slate-800">186</p>
          <p className="text-xs text-slate-500 uppercase tracking-wide mt-1">Posts</p>
        </div>
      </div>
    </div>
  )
}

function PostCard({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{content}</p>
    </div>
  )
}
