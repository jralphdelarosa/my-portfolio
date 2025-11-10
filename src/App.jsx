import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Smartphone, Tv, Database, GitBranch, Award } from 'lucide-react';
import profilePic from "./assets/profile.jpg";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const experiences = [
    {
      company: "ApexTech",
      role: "Android Developer (Android TV)",
      period: "Feb 2025 – May 2025",
      achievements: [
        "Built custom TV UI using XML layouts with MVVM architecture",
        "Integrated ExoPlayer with DPAD navigation",
        "Published TV apps on Google Play Store & Amazon Appstore"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      company: "Yondu Inc.",
      role: "Software Engineer – Android Developer",
      period: "May 2023 – August 2024",
      achievements: [
        "Developed scalable Android applications with MVVM",
        "Implemented features using XML, Kotlin, and Room Database",
        "Collaborated with UI/UX designers for pixel-perfect interfaces"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      company: "OpSolutions",
      role: "Software Developer – Mobile & Android",
      period: "August 2021 – February 2023",
      achievements: [
        "Developed and maintained Android apps",
        "Collaborated with stakeholders on requirements",
        "Integrated libraries and followed best practices"
      ],
      color: "from-green-500 to-emerald-500"
    }
  ];

  const skills = [
    { name: "Kotlin", icon: Code, level: 95 },
    { name: "Android SDK", icon: Smartphone, level: 90 },
    { name: "MVVM & Clean Architecture", icon: Database, level: 90 },
    { name: "Jetpack Compose", icon: Code, level: 75 },
    { name: "Retrofit & APIs", icon: GitBranch, level: 85 },
    { name: "Dagger Hilt", icon: Database, level: 85 },
    { name: "ExoPlayer", icon: Tv, level: 80 },
    { name: "TDD & Testing", icon: Award, level: 70 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-lg z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            JR
          </div>
          <div className="flex gap-6">
            {['Home', 'About', 'Experience', 'Skills', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleSmoothScroll(e, item.toLowerCase())}
                className="hover:text-purple-400 transition-colors duration-300 cursor-pointer"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-purple-500 shadow-2xl shadow-purple-500/50">
                <img 
                  src={profilePic}
                  alt="Profile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                John Ralph R. Dela Rosa
              </h1>
              <p className="text-2xl md:text-3xl text-gray-300 mb-6">Android Developer</p>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-8">
                Building scalable mobile experiences with Kotlin, MVVM, and Clean Architecture. 
                Specialized in Android TV and modern Android development.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-6">
                <a href="mailto:jralphdelarosa@gmail.com" 
                   className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hover:scale-105 transition-transform duration-300">
                  <Mail size={20} />
                  Contact Me
                </a>
                <a href="https://github.com/jralphdelarosa" target="_blank" rel="noopener noreferrer"
                   className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300">
                  <Github size={20} />
                  GitHub
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start text-gray-400 text-sm">
                <a href="tel:+639626854087" className="hover:text-purple-400 transition-colors flex items-center justify-center md:justify-start gap-2">
                  <Phone size={18} />
                  +63 962 685 4087
                </a>
                <a href="https://linkedin.com/in/johnralphdelarosa" target="_blank" rel="noopener noreferrer" 
                   className="hover:text-purple-400 transition-colors flex items-center justify-center md:justify-start gap-2">
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am a dedicated Android Developer with <span className="text-purple-400 font-semibold">3 years of hands-on experience</span> building 
              mobile and TV applications using Kotlin. My professional work primarily involved legacy UI (XML-based), 
              but I have actively upskilled through personal projects using <span className="text-pink-400 font-semibold">Jetpack Compose</span> and 
              modern practices.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I specialize in <span className="text-blue-400 font-semibold">MVVM and Clean Architecture</span>, leveraging tools such as Hilt, Retrofit, 
              and Coroutines to deliver scalable and maintainable applications. With a strong focus on performance, 
              code quality, and user experience, I've contributed to end-to-end development of Android and Android TV apps.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-gray-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Work Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex flex-col sm:flex-row items-start justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.company}</h3>
                    <p className={`text-lg font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                      {exp.role}
                    </p>
                  </div>
                  <span className="text-gray-400 text-sm whitespace-nowrap">{exp.period}</span>
                </div>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-300 flex items-start gap-2">
                      <span className="text-purple-400 mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <skill.icon className="text-purple-400" size={24} />
                  <span className="text-lg font-semibold">{skill.name}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold mb-6 text-center">Additional Technologies</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {['Kotlin Coroutines', 'StateFlow/Flow', 'Room Database', 'Git/GitHub', 'ExoPlayer', 
                'Material Design', 'Ktor', 'SharedPreferences', 'DataStore', 'JUnit', 'Mockito'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            I'm always open to discussing new projects, opportunities, or collaborations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:jralphdelarosa@gmail.com" 
               className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hover:scale-105 transition-transform duration-300 text-lg font-semibold">
              <Mail size={24} />
              Email Me
            </a>
            <a href="https://linkedin.com/in/johnralphdelarosa" target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 text-lg font-semibold">
              <Linkedin size={24} />
              LinkedIn
            </a>
            <a href="https://github.com/jralphdelarosa" target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 text-lg font-semibold">
              <Github size={24} />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center text-gray-400">
          <p>© 2025 John Ralph Dela Rosa. Built with React & Tailwind CSS.</p>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}