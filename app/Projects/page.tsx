import { projects } from "@/lib/projects"
import { notFound } from "next/navigation"

export default function ProjectPage({
  params,
}: {
  params: { slug: string }
}) {
  const project = projects.find(p => p.slug === params.slug)

  if (!project) return notFound()

  return (
    <main className="max-w-3xl mx-auto px-6 py-28">
      <h1 className="text-4xl font-bold mb-6">{project.title}</h1>

      <p className="text-gray-600 mb-8">{project.details}</p>

      <div>
        <h3 className="font-semibold mb-2">Technologies Used</h3>
        <ul className="list-disc list-inside text-gray-600">
          {project.tech.map(t => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </main>
  )
}