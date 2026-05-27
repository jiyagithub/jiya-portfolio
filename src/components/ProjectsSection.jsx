import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Envirosense",
    description:
      "Engineered a real-time environmental monitoring system using Arduino, DHT22, Modbus RTU, Python, and Flask featuring live dashboard visualization, alerts, CSV data logging, and real-time analytics for industrial-style monitoring.",
    image: "/projects/project1.png",
    tags: ["Flask", "Python"],
    demoUrl: "https://envirosense-z1ov.onrender.com",
    githubUrl: "https://github.com/Adityabt/envirosense",
  },

  {
    id: 2,
    title: "BOVISION",
    description:
      "Built BOVISION, an AI powered cattle breed classification system using AGPN ResNet50 with attention mechanisms and Grad CAM visualization to deliver accurate breed prediction with interpretable insights through an interactive web application.",
    image: "/projects/project2.png",
    tags: [
      "Python",
      "PyTorch",
      "ResNet50",
      "AGPN CBAM Attention and MVFF",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    demoUrl: "https://web-production-fb38a9.up.railway.app",
    githubUrl: "https://github.com/Adityabt/cattle-breed-classifier",
  },

  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A personal space showcasing my journey as an ECE student featuring my projects, skills, and passion for full stack development and AI/ML.",
    image: "/projects/project3.png",
    tags: ["Python", "React", "Node.js", "TailwindCSS", "ReactJS"],
    demoUrl: "https://jiya-portfolio-blue.vercel.app/#hero",
    githubUrl: "https://github.com/jiyagithub/jiya-portfolio",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A collection of hands-on projects that reflect my journey in full
          stack web development and AI/ML from responsive web applications to
          intelligent, data-driven solutions, each project represents a
          real-world problem tackled with curiosity and code.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span
                      key={key}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>

                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <FaGithub size={23} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            target="_blank"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            href="https://github.com/jiyagithub"
          >
            Check My Github
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
