import { Github, Linkedin, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          KUMARI SHIVKRITI
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Software Developer
        </p>
        <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Building and deploying full-stack applications with hands-on experience in Java, JavaScript, Node.js,
          Express, and MongoDB. Passionate about writing clean, efficient code and delivering scalable solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <a
            href="tel:+919835564480"
            className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors"
          >
            <Phone size={20} />
            <span>+91 9835564480</span>
          </a>
          <a
            href="mailto:kumarishivkriti@gmail.com"
            className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors"
          >
            <Mail size={20} />
            <span>kumarishivkriti@gmail.com</span>
          </a>
          <div className="flex items-center gap-2 text-gray-300">
            <MapPin size={20} />
            <span>Bengaluru, Karnataka</span>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <a
            href="https://www.linkedin.com/in/kumarishivkriti"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <Linkedin size={20} />
            <span>LinkedIn</span>
            <ExternalLink size={16} />
          </a>
          <a
            href="https://github.com/kumarishivkriti"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Github size={20} />
            <span>GitHub</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
