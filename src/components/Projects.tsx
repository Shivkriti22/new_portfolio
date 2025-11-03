import { ExternalLink, Code } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  status?: string;
}

const projects: Project[] = [
  {
    title: 'Wanderlust',
    description: 'Full Stack Travel Blogging Website',
    features: [
      'Implemented JWT-based authentication',
      'File upload APIs and MongoDB schema validation',
      'Review and listing functionality'
    ],
    tech: ['Node.js', 'MongoDB', 'JWT', 'Express']
  },
  {
    title: 'Glowvana',
    description: 'Cosmetic E-Commerce Platform',
    features: [
      'Responsive e-commerce website design',
      'Product catalog, cart, and checkout flows',
      'Deployed frontend on Vercel for scalability'
    ],
    tech: ['CSS', 'Node.js', 'MongoDB', 'Vercel']
  },
  {
    title: 'MeetVerse',
    description: 'Web-Based Video Communication Platform',
    features: [
      'Real-time video calling using React.js',
      'Integrated Node.js signaling server',
      'Live communication functionality'
    ],
    tech: ['React.js', 'Node.js'],
    status: 'In Progress'
  },
  {
    title: 'Sigma GPT',
    description: 'Integrated Full-Stack Web Chat',
    features: [
      'ChatGPT-powered web chat with 97% accuracy',
      'Chat history persistence',
      'Seamless continuity across user sessions'
    ],
    tech: ['Express.js', 'Node.js', 'MongoDB'],
    status: 'In Progress'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-all hover:transform hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Code size={24} className="text-blue-400" />
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
                {project.status && (
                  <span className="px-3 py-1 text-xs bg-yellow-900 text-yellow-300 rounded-full">
                    {project.status}
                  </span>
                )}
              </div>

              <p className="text-gray-300 mb-4 font-semibold">{project.description}</p>

              <ul className="space-y-2 mb-6">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
