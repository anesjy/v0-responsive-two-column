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
    <div className="min-h-screen bg-background p-6 md:p-10">
      {/* Mode Banner */}
      <div
        className={`mb-8 rounded-lg p-4 text-center font-semibold text-lg transition-colors ${
          isTwoColumn
            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100"
            : "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100"
        }`}
      >
        {isTwoColumn ? "Two Column Mode" : "One Column Mode"}
        <span className="block text-sm font-normal mt-1 opacity-75">
          {isTwoColumn
            ? "Screen width ≥ 768px — Content displayed side by side"
            : "Screen width < 768px — Content stacked vertically"}
        </span>
      </div>

      {/* Responsive Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Column 1 */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground border-b pb-2">
            Column One
          </h2>
          <Card
            title="Getting Started"
            description="Welcome to our responsive layout demo. This card is in the first column and will stack on top when the screen is narrow."
            color="blue"
          />
          <Card
            title="Features"
            description="Our platform offers a variety of tools to help you build amazing web applications with ease."
            color="blue"
          />
          <Card
            title="Documentation"
            description="Comprehensive guides and API references to help you integrate quickly and efficiently."
            color="blue"
          />
        </div>

        {/* Column 2 */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground border-b pb-2">
            Column Two
          </h2>
          <Card
            title="Resources"
            description="Access tutorials, code samples, and community forums to accelerate your development."
            color="purple"
          />
          <Card
            title="Support"
            description="Our dedicated team is here to help you with any questions or issues you might encounter."
            color="purple"
          />
          <Card
            title="Updates"
            description="Stay informed about the latest features, improvements, and best practices."
            color="purple"
          />
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-10 text-center text-sm text-muted-foreground">
        <p>Resize your browser window to see the layout change at 768px</p>
        <p className="mt-1">
          Built with CSS Grid:{" "}
          <code className="bg-muted px-2 py-1 rounded text-xs">
            grid-cols-1 md:grid-cols-2
          </code>
        </p>
      </div>
    </div>
  )
}

function Card({
  title,
  description,
  color,
}: {
  title: string
  description: string
  color: "blue" | "purple"
}) {
  const colorClasses =
    color === "blue"
      ? "border-l-blue-500 bg-blue-50 dark:bg-blue-950"
      : "border-l-purple-500 bg-purple-50 dark:bg-purple-950"

  return (
    <div
      className={`rounded-lg border border-border border-l-4 p-4 ${colorClasses}`}
    >
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
