import { Award, Heart, Target, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A dedicated Full Stack Developer with a passion for creating innovative web solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="/33f1fc4e-8171-4008-ab90-d0cd44b4f33e.jpg"
              alt="Anshika Yadav"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">My Journey</h2>
            <p className="text-gray-600 leading-relaxed">
              I'm Anshika Yadav, a Full Stack Developer with a strong foundation in both frontend and backend technologies.
              I completed my BCA from Budaun Institute of Management and Technology, Budaun (2022-2025) and am currently
              pursuing my MCA from GLA University, Mathura (2025-2027).
            </p>
            <p className="text-gray-600 leading-relaxed">
              My expertise lies in the MERN stack, where I combine creativity with technical skills to build scalable
              and user-friendly web applications. I'm passionate about writing clean code, solving complex problems,
              and continuously learning new technologies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Beyond coding, I believe in the power of collaboration and effective communication. I enjoy working in
              teams where I can contribute my skills while learning from others.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="text-blue-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Goal-Oriented</h3>
            <p className="text-sm text-gray-600">Focused on delivering results that exceed expectations</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="text-cyan-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Quality First</h3>
            <p className="text-sm text-gray-600">Committed to writing clean and maintainable code</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-green-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Passionate</h3>
            <p className="text-sm text-gray-600">Love for technology drives continuous learning</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-orange-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Team Player</h3>
            <p className="text-sm text-gray-600">Collaborative approach to problem-solving</p>
          </div>
        </div>
      </div>
    </div>
  );
}
