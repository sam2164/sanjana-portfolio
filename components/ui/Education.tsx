export default function Education() {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-28">

        <h2 className="text-3xl font-bold mb-14">Education</h2>

        <div className="space-y-14">
          <div className="grid md:grid-cols-[1fr_3fr] gap-10">
            <div className="text-sm text-gray-500">
              2022 — 2026
            </div>

            <div>
              <p className="text-xl font-semibold text-gray-900 mb-1">
                Bachelor of Technology — Computer Science
              </p>

              <p className="text-gray-600 mb-2">
                Specialization in Data Science
              </p>

              <p className="text-gray-700">
                Presidency University, Bengaluru
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-[1fr_3fr] gap-10">
            <div className="text-sm text-gray-500">
              2020 — 2022
            </div>

            <div>
              <p className="text-lg font-medium text-gray-900 mb-1">
                Higher Secondary Education (12th)
              </p>

              <p className="text-gray-600 mb-1">
                Science Stream
              </p>

              <p className="text-gray-700">
                Reva University, Bengaluru
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-[1fr_3fr] gap-10">
            <div className="text-sm text-gray-500">
              2019 — 2020
            </div>

            <div>
              <p className="text-lg font-medium text-gray-900 mb-1">
                Secondary School Education (10th)
              </p>

              <p className="text-gray-700">
                Vibgyor High, Bengaluru
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}