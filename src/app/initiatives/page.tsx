export default function SolutionsPage() {
  const solutions = [
    { title: "Universal Education", desc: "Provide free and accessible education globally." },
    { title: "Healthcare Systems", desc: "Affordable and accessible healthcare for all." },
    { title: "Economic Opportunities", desc: "Jobs, entrepreneurship, and skill development." },
    { title: "Gender Equality Programs", desc: "Equal rights and participation in all sectors." },
    { title: "Sustainable Development", desc: "Policies for protecting resources for future generations." },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Solutions for Human Development</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {solutions.map((s, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
