import { Code2, Database, Layout, Server, FileSpreadsheet, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Layout,
      color: 'blue',
      skills: [
        { name: 'HTML5', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'JavaScript', level: 88 },
        { name: 'React', level: 85 },
      ],
    },
    {
      title: 'Backend Development',
      icon: Server,
      color: 'cyan',
      skills: [
        { name: 'Node.js', level: 82 },
        { name: 'Express.js', level: 80 },
      ],
    },
    {
      title: 'Database',
      icon: Database,
      color: 'green',
      skills: [
        { name: 'MongoDB', level: 83 },
        { name: 'MySQL', level: 80 },
      ],
    },
    {
      title: 'Tools & Others',
      icon: Wrench,
      color: 'orange',
      skills: [
        { name: 'MS Excel', level: 85 },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; progress: string; icon: string }> = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', progress: 'bg-blue-600', icon: 'bg-blue-100' },
      cyan: { bg: 'bg-cyan-100', text: 'text-cyan-600', progress: 'bg-cyan-600', icon: 'bg-cyan-100' },
      green: { bg: 'bg-green-100', text: 'text-green-600', progress: 'bg-green-600', icon: 'bg-green-100' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', progress: 'bg-orange-600', icon: 'bg-orange-100' },
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Skills</span>
          </h1>
          <p className="text-xl text-gray-600">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, idx) => {
            const colors = getColorClasses(category.color);
            const Icon = category.icon;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 ${colors.icon} rounded-lg flex items-center justify-center`}>
                    <Icon className={colors.text} size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-gray-700">{skill.name}</span>
                        <span className="text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-full ${colors.progress} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Code2 className="text-white" size={24} />
            </div>
            <h3 className="text-2xl font-bold">Full Stack Expertise</h3>
          </div>

          <p className="text-lg mb-6 leading-relaxed">
            As a Full Stack Developer, I bring together frontend and backend technologies to create
            complete web solutions. My expertise in the MERN stack allows me to build scalable,
            efficient, and user-friendly applications from the ground up.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h4 className="font-bold mb-2">Frontend Excellence</h4>
              <p className="text-sm text-white/90">
                Creating responsive, intuitive interfaces with React and modern CSS
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h4 className="font-bold mb-2">Backend Proficiency</h4>
              <p className="text-sm text-white/90">
                Building robust APIs and server logic with Node.js and Express
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h4 className="font-bold mb-2">Database Management</h4>
              <p className="text-sm text-white/90">
                Designing efficient data structures with MongoDB and MySQL
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
