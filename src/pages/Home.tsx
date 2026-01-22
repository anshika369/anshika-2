import { ArrowRight, Code2, Database, Globe, Sparkles, GraduationCap, Layers } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="space-y-7 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              <Sparkles size={16} /> Full Stack Developer
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Hi, I’m{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Anshika Yadav
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              I design and develop clean, scalable, and user-friendly web applications.
              My focus is on writing maintainable code and building real-world solutions
              using modern full stack technologies.
            </p>

            <p className="text-gray-600">
              Currently pursuing <strong>MCA</strong> at <strong>GLA University</strong>, I enjoy
              transforming ideas into impactful digital products while continuously
              improving my technical and problem-solving skills.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all flex items-center gap-2">
                Explore My Work <ArrowRight size={18} />
              </button>
              <button className="px-8 py-3 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition-all">
                Let’s Collaborate
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <img
              src="/33f1fc4e-8171-4008-ab90-d0cd44b4f33e.jpg"
              alt="Anshika Yadav"
              className="relative rounded-3xl shadow-2xl w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* About / Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all">
            <GraduationCap className="text-blue-600 mb-4" size={28} />
            <h3 className="text-xl font-bold mb-2">Strong Academic Foundation</h3>
            <p className="text-gray-600">
              Solid understanding of computer science fundamentals, databases,
              and software development concepts through MCA coursework.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all">
            <Layers className="text-cyan-600 mb-4" size={28} />
            <h3 className="text-xl font-bold mb-2">Hands-on Project Experience</h3>
            <p className="text-gray-600">
              Built multiple academic and personal projects focusing on real-life
              use cases, clean UI, and efficient backend logic.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all">
            <Sparkles className="text-green-600 mb-4" size={28} />
            <h3 className="text-xl font-bold mb-2">Continuous Learner</h3>
            <p className="text-gray-600">
              Passionate about learning new technologies, improving code quality,
              and staying updated with modern web development trends.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">What I Do</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Code2 className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Frontend Development</h3>
            <p className="text-gray-600">
              Creating responsive, accessible, and visually appealing interfaces
              using React, HTML, CSS, JavaScript, and Tailwind CSS.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
              <Database className="text-cyan-600" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Backend Development</h3>
            <p className="text-gray-600">
              Developing secure and scalable backend systems using Node.js,
              Express.js, MongoDB, and MySQL.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Globe className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">End-to-End Solutions</h3>
            <p className="text-gray-600">
              From planning to deployment, I focus on delivering complete
              full stack solutions with clean architecture.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Let’s Build Something Meaningful</h2>
        <p className="max-w-2xl mx-auto text-lg opacity-90 mb-8">
          I’m open to internships, entry-level opportunities, and collaborative
          projects where I can learn, grow, and contribute effectively.
        </p>
        <button className="px-10 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-all">
          Start a Conversation
        </button>
      </section>
    </div>
  );
}
