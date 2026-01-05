// components/AboutMission.jsx
import { ShieldCheck, Globe, Users } from "lucide-react";

export default function AboutMission() {
  const values = [
    {
      icon: <ShieldCheck className="text-green-700" />,
      title: "Vetted Ethics",
      desc: "Every supplier is audited for fair wages and carbon neutrality.",
    },
    {
      icon: <Globe className="text-green-700" />,
      title: "Zero Plastic",
      desc: "From product to packaging, we use 100% compostable materials.",
    },
    {
      icon: <Users className="text-green-700" />,
      title: "Community Driven",
      desc: "5% of every digital guide sale funds reforestation projects.",
    },
  ];

  return (
    <section className="bg-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-indigo-900/10 text-6xl font-bold absolute -mt-10 select-none">
            OUR STORY
          </h2>
          <h1 className="text-4xl font-bold text-stone-900 mb-6">
            Born from a need for better choices.
          </h1>
          <p className="text-stone-600 leading-relaxed mb-4">
            EcoPulse started in a small apartment with a simple question:
            <em> "Why is sustainable living so complicated?"</em>
          </p>
          <p className="text-stone-600 leading-relaxed">
            We realized that people don't just need products; they need
            knowledge. By combining physical reusable goods with digital
            education, we provide a holistic path to a lighter footprint.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
            alt="Eco-friendly forest"
          />
        </div>
        n
      </div>

      {/* Core Values */}
      <div className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-2xl shadow-sm border border-stone-100"
            >
              <div className="mb-4">{v.icon}</div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                {v.title}
              </h3>
              <p className="text-stone-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
