import { Badge } from "./badge"

const skillGroups = [
  {
    title: "Programming & Development",
    skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Data & Analytics",
    skills: ["SQL", "Power BI", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "AWS (Learning)"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-28">

        <h2 className="text-3xl font-bold mb-14">Skills</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-6 text-gray-900">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}