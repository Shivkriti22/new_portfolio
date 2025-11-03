import { GraduationCap, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap size={32} className="text-blue-400" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-blue-400 mb-2">
                  Computer Science Engineering
                </h4>
                <p className="text-gray-300">Jain University</p>
                <p className="text-gray-400">Bangalore, Karnataka</p>
                <p className="text-gray-400">2022 - Present</p>
                <p className="text-gray-300 font-semibold mt-2">CGPA: 7.74</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-blue-400 mb-2">
                  Intermediate
                </h4>
                <p className="text-gray-300">Women's University</p>
                <p className="text-gray-400">Jamshedpur, Jharkhand</p>
                <p className="text-gray-400">2020 - 2022</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-purple-500 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase size={32} className="text-purple-400" />
              <h3 className="text-2xl font-bold">Professional Competencies</h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">•</span>
                <span>Proficient in API testing (Postman), debugging, and deployment using Vercel</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">•</span>
                <span>Skilled in building scalable full-stack applications with clean architecture</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">•</span>
                <span>Strong understanding of Agile methodology and version control</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">•</span>
                <span>Adept at problem-solving, collaboration, and adapting to new technologies</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
