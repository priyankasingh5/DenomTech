import React from 'react'
import { Link } from 'react-router-dom';

export default function Services() {
    const services = [
    {
      title: "Web Development",
      desc: "High-performance websites and apps using React/Next.js with SEO and analytics integration.",
    },
    {
      title: "UI/UX Design",
      desc: "User-friendly interfaces designed in Figma for clean, modern digital experiences.",
    },
    {
      title: "Mobile Apps",
      desc: "Cross-platform mobile apps with seamless performance and responsive layouts.",
    },
    {
      title: "Cloud & DevOps",
      desc: "Reliable deployments and automation using AWS, Docker, and CI/CD pipelines.",
    },
    {
      title: "Branding",
      desc: "Build your digital identity with logos, design systems, and marketing assets.",
    },
    {
      title: "AI & Automation",
      desc: "Custom AI-driven tools and workflow automation tailored for businesses.",
    },
  ];

  return (
     <section className="px-6 sm:px-10 md:px-20 py-12 md:py-16">
      {/* ---- Heading ---- */}
      <h2 className="text-4xl sm:text-5xl md:text-7xl text-[#FFFFFF] font-syne font-bold mb-2">
        Services
      </h2>
      <p className="text-base sm:text-lg text-[#949494] font-medium font-rubik mb-10">
        What we provide
      </p>

      <hr className="opacity-50 mt-12 md:mt-28" />

      <div className="max-w-6xl mx-auto text-center py-12 md:py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Our Services
        </h1>
        <p className="text-lg text-[#949494] mb-12">
          Build faster with DenomTech’s modern digital solutions.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:bg-gray-700 transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-blue-400">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-4">Our Process</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {["Discover", "Design", "Build", "Launch"].map((step, idx) => (
              <div
                key={idx}
                className="bg-gray-800 rounded-xl p-4 shadow hover:shadow-lg transition"
              >
                <span className="text-blue-400 font-bold text-lg">
                  {idx + 1}.
                </span>{" "}
                {step}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <Link
            to="/Contact"
            target="_top"
            className="px-6 py-3 bg-blue-500 text-white font-medium rounded-xl shadow hover:bg-blue-600 transition"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  )
}
