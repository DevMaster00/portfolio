import React, { useState, FormEvent, ChangeEvent } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Briefcase, User, Coffee, Sun, Moon, File } from 'lucide-react';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false); // State for controlling modal visibility
  const [passcode, setPasscode] = useState<string>(''); // State to store the passcode input
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false); // State for dark mode toggle

  const handlePasscodeChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setPasscode(e.target.value);
  };

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    // Replace 'yourSecretPasscode' with the desired passcode
    if (passcode === 'HireSurya2025') {
      setIsModalOpen(false); // Close modal after correct passcode
      // Trigger the download after the correct passcode
      const link = document.createElement('a');
      link.href = '/resume.pdf';  // Ensure the PDF file is available in the public folder
      link.download = 'Resume.pdf';
      link.click();
    } else {
      alert('Incorrect passcode!');
    }
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-black'} relative`}>
      {/* Dark Mode Toggle Button */}
      <button
        onClick={toggleDarkMode}
        className="absolute top-6 right-6 bg-white dark:bg-gray-800 text-black dark:text-white px-6 py-2 rounded-lg shadow-lg hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />} {/* Sun or Moon icon based on dark mode */}
      </button>

 {/* Hero Section */}
<header className={`bg-gradient-to-r ${isDarkMode ? 'from-gray-900 to-indigo-700' : 'from-gray-200 to-indigo-300'} text-white`}>
  <div className="container mx-auto px-6 py-24">
    <div className="max-w-3xl">
      <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-gray-200">Hi, I'm Surya</h1> {/* Lighter in light mode */}
      <p className="text-xl mb-8 text-gray-800 dark:text-gray-300">
        Full Stack Developer & Team Leader, passionate about building exceptional web experiences for your business.
      </p>
      <div className="flex space-x-4">
        <a
          href="https://github.com/DevMaster00"
          className="flex items-center gap-2 bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors dark:bg-gray-800 dark:text-white dark:hover:bg-gray-600"
        >
          <Github size={20} />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/surya9/"
          className="flex items-center gap-2 bg-transparent border-2 border-white text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
        >
          <Linkedin size={20} />
          LinkedIn
        </a>
      </div>
    </div>
  </div>
</header>

      {/* About Section */}
<section className="py-20">
  <div className="container mx-auto px-6">
    <div className="flex flex-col md:flex-row gap-12 items-center">
      <div className="md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800"
          alt="Coding workspace"
          className="rounded-lg shadow-lg"
        />
      </div>
      <div className="md:w-1/2">
        <div className="flex items-center gap-2 text-blue-600 mb-4">
          <User size={24} />
          <h2 className="text-2xl font-bold text-black dark:text-white">About Me</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          With over 6+ years of multinational experience in custom web & app development, I specialize in building scalable applications
          using modern technologies. I'm passionate about clean code, user experience, and solving complex problems.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold mb-2 text-black dark:text-white">Frontend</h3>
            <p className="text-gray-600 dark:text-gray-300">React, NextJS, TypeScript, Tailwind CSS</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold mb-2 text-black dark:text-white">Backend</h3>
            <p className="text-gray-600 dark:text-gray-300">Node.js, Springboot, Python, MongoDB, PostgreSQL</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Projects Section */}
<section className="bg-white dark:bg-gray-800 py-20">
  <div className="container mx-auto px-6">
    <div className="flex items-center gap-2 text-blue-600 mb-12">
      <Code2 size={24} />
      <h2 className="text-2xl font-bold text-black dark:text-white">Featured Projects</h2>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Map through the array of projects */}
      {[
        {
          id: 1,
          title: "Personal Portfolio",
          description: "Created a personalized, responsive portfolio to showcase my skills, projects, and achievements. Features include a contact form, blog section, and dark/light mode toggle.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=500",
          codeLink: "https://github.com/DevMaster00",
          demoLink: "https://devsurya.netlify.app/"
        },
        {
          id: 2,
          title: "Eco Shoppe",
          description: "Developed a full-featured e-commerce website with shopping cart, product search, and order management functionalities. Integrated payment gateways and user authentication.",
          image: "/assets/ecomm.jpg",
          codeLink: "https://github.com/DevMaster00",
          demoLink: "https://ecoshoppe.netlify.app/"
        },
        {
          id: 3,
          title: "Tasker",
          description: "Built a task management app with features like task creation, deadlines, priority tags, and progress tracking. Includes user authentication and task categorization.",
          image: "/assets/tech.jpg",
          codeLink: "https://github.com/DevMaster00",
          demoLink: "https://devtasker.netlify.app/"
        }
      ].map((project) => (
        <div key={project.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ease-in-out">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
            <div className="flex gap-2">
              <a href={project.codeLink} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500" aria-label="View project code">
                <Github size={16} />
                Code
              </a>
              <a href={project.demoLink} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500" aria-label="View live demo">
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>



{/* Experience Section */}
<section className="py-20">
  <div className="container mx-auto px-6">
    <div className="flex items-center gap-2 text-blue-600 mb-12">
      <Briefcase size={24} />
      <h2 className="text-2xl font-bold text-black dark:text-white">Work Experience</h2>
    </div>
    <div className="space-y-8">
      {[
        {
          role: "Full Stack Developer",
          company: "Tech Corp",
          period: "2023 - Present",
          description: "Led the frontend development team in building modern web applications. Developed and maintained full-stack applications using React and Node.js."
        },
        {
          role: "BackEnd Developer",
          company: "FinTech Corp",
          period: "2020 - 2022",
          description: "Implemented middleware solutions using Java and MVC architecture. Contributed to database design and integration with JSON and NoSQL, and deployed production-ready applications through a CI/CD pipeline."
        },
        {
          role: "FrontEnd Developer",
          company: "Telecom Corp",
          period: "2019 - 2020",
          description: "Involved in the frontend development team in building web applications using React and Node.js."
        }
      ].map((job, index) => (
        <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-1 text-black dark:text-white">{job.role}</h3>
          <p className="text-blue-600 mb-2">{job.company}</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{job.period}</p>
          <p className="text-gray-600 dark:text-gray-300">{job.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Modal for passcode input */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h3 className="text-2xl font-bold mb-4 text-black">Enter Passcode or Connect</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="password"
                value={passcode}
                onChange={handlePasscodeChange}
                placeholder="Enter passcode"
                className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg"
              />
              <div className="flex justify-between items-center">
              <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Coffee size={24} />
            <h2 className="text-2xl font-bold">Let's Connect</h2>
          </div>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out if you'd like to collaborate!
          </p>
          <div className="flex justify-center space-x-6">
            {/* Connect Button */}
            <a href="mailto:ayrus9@proton.me" className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              <Mail size={20} />
              Connect
            </a>
            {/* Download Resume Button */}
            <button
              onClick={() => setIsModalOpen(true)} // Show the modal when the button is clicked
              className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <File size={20} />
              Download Resume
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 py-8">
        <div className="container mx-auto px-6 text-center">
          <p>© {new Date().getFullYear()} Wyvern Tech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
