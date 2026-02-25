import Reveal from "./Reveal"

export default function About() {
  return (
    <section className="bg-white">
      <div className="max-w-4xl mx-auto px-6 py-28">
        <Reveal>
          <h2 className="text-3xl font-bold mb-8">About Me</h2>

          <div className="grid md:grid-cols-2 gap-10">
            <p className="text-gray-600 leading-relaxed">
              I am a final year Computer Science (Data Science) student at
              Presidency University, Bengaluru. I enjoy working with data to
              uncover patterns and generate insights.
            </p>

            <p className="text-gray-600 leading-relaxed">
              My experience includes Python, SQL, Excel, Power BI, Pandas, and
              NumPy, with projects focused on analytics and machine learning.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}