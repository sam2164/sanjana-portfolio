export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
      <div className="absolute inset-0 accent-glow pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-[2fr_1fr] gap-24">
        <div>
          <h1 className="text-7xl font-extrabold tracking-tight mb-8 text-gray-900">
            Sanjana Madan
          </h1>
          <div className="h-1 w-24 bg-indigo-500 rounded-full mb-10" />

          <p className="text-2xl text-gray-800 mb-8 max-w-3xl">
            I build thoughtfully designed software and work with data to solve
            real-world problems.
          </p>

          <p className="text-gray-600 text-lg max-w-3xl leading-relaxed">
            Final year Computer Science student with hands-on experience across
            software development, analytics, and real-world projects, focused on
            clarity, structure, and impact.
          </p>
        </div>
        <div className="relative pl-12 border-l border-gray-200">
          <div className="mb-14">
            <p className="text-sm text-gray-500 mb-2">Currently</p>
            <p className="text-xl font-semibold text-gray-900">
              Software Developer Intern
            </p>
            <p className="text-gray-600">@ Codemarks</p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-4">Focus</p>
            <ul className="space-y-3 text-gray-700">
              <li>• Software development</li>
              <li>• Data analytics & visualization</li>
              <li>• Problem solving</li>
              <li>• Clean UI & systems thinking</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  )
}