import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express.js'],
      color: 'blue',
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team collaboration features, and progress tracking.',
      tags: ['React', 'Node.js', 'MySQL', 'WebSocket'],
      color: 'cyan',
    },
    {
      title: 'Blog Platform',
      description: 'A modern blogging platform with rich text editor, user profiles, comments system, and content management.',
      tags: ['React', 'Express.js', 'MongoDB'],
      color: 'green',
    },
    {
      title: 'Weather Dashboard',
      description: 'An interactive weather dashboard displaying real-time weather data with beautiful visualizations and forecasts.',
      tags: ['React', 'JavaScript', 'API Integration'],
      color: 'orange',
    },
    {
      title: 'Portfolio CMS',
      description: 'A content management system for portfolio websites with drag-and-drop interface and customizable templates.',
      tags: ['React', 'Node.js', 'MongoDB'],
      color: 'blue',
    },
    {
      title: 'Social Media Analytics',
      description: 'An analytics dashboard for social media metrics with data visualization and export features using MS Excel integration.',
      tags: ['React', 'Node.js', 'MySQL', 'MS Excel'],
      color: 'cyan',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { gradient: string; tag: string }> = {
      blue: { gradient: 'from-blue-500 to-blue-600', tag: 'bg-blue-100 text-blue-700' },
      cyan: { gradient: 'from-cyan-500 to-cyan-600', tag: 'bg-cyan-100 text-cyan-700' },
      green: { gradient: 'from-green-500 to-green-600', tag: 'bg-green-100 text-green-700' },
      orange: { gradient: 'from-orange-500 to-orange-600', tag: 'bg-orange-100 text-orange-700' },
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-xl text-gray-600">
            A showcase of my work and technical expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const colors = getColorClasses(project.color);

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`h-48 bg-gradient-to-br ${colors.gradient} p-6 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                  <h3 className="text-2xl font-bold text-white text-center z-10">
                    {project.title}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed min-h-[4.5rem]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${colors.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2">
                      <Github size={18} />
                      <span>Code</span>
                    </button>
                    <button className="flex-1 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-200 flex items-center justify-center gap-2">
                      <ExternalLink size={18} />
                      <span>Demo</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Interested in Working Together?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            I'm always excited to work on new projects and collaborate with other developers.
            Let's build something amazing together!
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
