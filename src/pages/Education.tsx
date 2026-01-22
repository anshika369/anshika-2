import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Education</span>
          </h1>
          <p className="text-xl text-gray-600">
            Academic journey and qualifications
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-blue-600" size={32} />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap justify-between items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      Master of Computer Applications (MCA)
                    </h3>
                    <p className="text-lg text-blue-600 font-semibold">GLA University</p>
                  </div>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    Pursuing
                  </span>
                </div>

                <div className="space-y-2 text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-gray-400" />
                    <span>Mathura, Uttar Pradesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-gray-400" />
                    <span>2025 - 2027</span>
                  </div>
                </div>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  Currently pursuing Master of Computer Applications to deepen my knowledge in advanced
                  computing concepts, software development methodologies, and emerging technologies.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-cyan-600">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-cyan-600" size={32} />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap justify-between items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      Bachelor of Computer Applications (BCA)
                    </h3>
                    <p className="text-lg text-cyan-600 font-semibold">
                      Budaun Institute of Management and Technology
                    </p>
                  </div>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Completed
                  </span>
                </div>

                <div className="space-y-2 text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-gray-400" />
                    <span>Budaun, Uttar Pradesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-gray-400" />
                    <span>2022 - 2025</span>
                  </div>
                </div>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  Completed Bachelor of Computer Applications with a strong foundation in computer science
                  fundamentals, programming languages, database management, and web development technologies.
                  Gained hands-on experience in building full-stack applications during academic projects.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Key Achievements</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></span>
              <span>Strong academic background in Computer Science and Applications</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></span>
              <span>Specialized in Full Stack Development with MERN stack</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></span>
              <span>Hands-on experience with real-world projects and modern development practices</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></span>
              <span>Continuous learner adapting to new technologies and frameworks</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
