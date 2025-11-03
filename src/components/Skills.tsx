import { Code2, Database, Wrench, Palette, Users } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: <Code2 size={24} />,
    skills: ['Java', 'JavaScript', 'HTML', 'CSS', 'SQL', 'NoSQL'],
    color: 'blue'
  },
  {
    title: 'Frameworks',
    icon: <Code2 size={24} />,
    skills: ['Node.js', 'Express.js', 'React.js'],
    color: 'green'
  },
  {
    title: 'Databases',
    icon: <Database size={24} />,
    skills: ['MongoDB', 'MySQL'],
    color: 'purple'
  },
  {
    title: 'Tools & Practices',
    icon: <Wrench size={24} />,
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Responsive Design', 'Usability Testing'],
    color: 'orange'
  },
  {
    title: 'Additional Skills',
    icon: <Palette size={24} />,
    skills: ['UI/UX Design'],
    color: 'pink'
  },
  {
    title: 'Soft Skills',
    icon: <Users size={24} />,
    skills: ['Leadership', 'Time Management', 'Team Collaboration', 'Adaptability', 'Continuous Learning'],
    color: 'cyan'
  }
];

const colorClasses: Record<string, { border: string; text: string }> = {
  blue: { border: 'hover:border-blue-500', text: 'text-blue-400' },
  green: { border: 'hover:border-green-500', text: 'text-green-400' },
  purple: { border: 'hover:border-purple-500', text: 'text-purple-400' },
  orange: { border: 'hover:border-orange-500', text: 'text-orange-400' },
  pink: { border: 'hover:border-pink-500', text: 'text-pink-400' },
  cyan: { border: 'hover:border-cyan-500', text: 'text-cyan-400' }
};

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-gray-900 p-6 rounded-lg border border-gray-800 ${colorClasses[category.color].border} transition-colors`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className={colorClasses[category.color].text}>
                  {category.icon}
                </span>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm hover:bg-gray-700 transition-colors"
                  >
                    {skill}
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
