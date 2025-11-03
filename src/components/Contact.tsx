import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen py-20 px-4 bg-gray-950 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Get In Touch
        </h2>

        <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
          <p className="text-xl text-gray-300 text-center mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <a
              href="mailto:kumarishivkriti@gmail.com"
              className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Mail size={32} className="text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-gray-200">kumarishivkriti@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+919835564480"
              className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Phone size={32} className="text-green-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <p className="text-gray-200">+91 9835564480</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
              <MapPin size={32} className="text-purple-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-gray-200">Bengaluru, Karnataka</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/kumarishivkriti"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <Linkedin size={24} />
              <span className="font-semibold">Connect on LinkedIn</span>
              <ExternalLink size={18} />
            </a>
            <a
              href="https://github.com/kumarishivkriti"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <Github size={24} />
              <span className="font-semibold">View GitHub</span>
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-500">
          <p>&copy; 2025 Kumari Shivkriti. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
}
