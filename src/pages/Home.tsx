import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  Github,
} from "lucide-react";

export default function Home() {
  const socialLinks = [
    {
      name: "Facebook",
      url: "https://facebook.com/sharifwr5",
      icon: Facebook,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/shariful__556",
      icon: Instagram,
    },
    {
      name: "Twitter",
      url: "https://twitter.com/sharifbg50",
      icon: Twitter,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/shakibwr01",
      icon: Linkedin,
    },
    {
      name: "GitHub",
      url: "https://github.com/sharifwr01",
      icon: Github,
    },
  ];

  const education = [
    {
      level: "SSC",
      year: "2023",
      stream: "Science",
    },
    {
      level: "HSC",
      year: "2025",
      stream: "Humanities",
    },
    {
      level: "Diploma in Engineering",
      year: "Currently Running",
      stream: "Engineering",
    },
  ];

  const languages = [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Enough to work" },
    { name: "Hindi", level: "Good, Enough to work" },
    { name: "Urdu", level: "Good" },
    { name: "Spanish", level: "Still Learning" },
  ];

  const programmingLanguages = [
    { name: "Python", level: 85 },
    { name: "JavaScript", level: 70 },
    { name: "Java", level: 60 },
  ];

  const frameworks = [
    "React",
    "Django",
    "Flask",
    "Node.js",
    "Next.js",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header / Profile Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-8">
            {/* Circular Profile Photo */}
            <div className="relative">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">
                <img
                  src="/profile.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full border-4 border-blue-500 opacity-20 animate-pulse"></div>
            </div>

            {/* Name and Title */}
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-2">
                Shariful Islam (Shakib)
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">
                Full Stack Developer | Engineering Student
              </p>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
                Passionate about building modern web applications with React, Django, and Node.js. Currently pursuing Diploma in Engineering.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 flex-wrap justify-center">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
                    title={social.name}
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="p-6 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col gap-3">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {edu.level}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {edu.stream}
                  </div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white">
                    {edu.year}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Language Knowledge
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {languages.map((lang, index) => (
              <div
                key={index}
                className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {lang.name}
                  </span>
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {lang.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programming Languages Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Programming Languages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programmingLanguages.map((lang, index) => (
              <div key={index} className="flex flex-col items-center gap-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-slate-200 dark:text-slate-700"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeDasharray={`${(lang.level / 100) * 351.86} 351.86`}
                      className="text-blue-600 dark:text-blue-400 transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">
                      {lang.level}%
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {lang.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frameworks Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Frameworks & Technologies
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {frameworks.map((framework, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                {framework}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Get In Touch
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Feel free to reach out through any of my social media channels or email me directly.
          </p>
          <a
            href="mailto:sharifspk142536@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            <Mail size={20} />
            Send Email
          </a>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-8">
            © 2025 Shariful Islam. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}

