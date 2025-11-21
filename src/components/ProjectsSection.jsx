import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "EduCarpool (full-stack Android app)",
    description: "Real-time Android carpooling platform built for university students. Utilizes Google Maps API for navigation and Supabase for backend services to facilitate safe and efficient ride-sharing among peers.",
    image: "/projects/EduCarpool.png",
    tags: ["Java", "Google Maps API", "Supabase"],
    demoUrl: "https://github.com/Luvano-hub/EduCarpool",
    githubUrl: "https://github.com/Luvano-hub/EduCarpool",
  },
  {
    id: 2,
    title: "Shop_luvanski: C2C E-Commerce Platform (Full Stack)",
    description: "C2C E-commerce platform built with PHP/MySQL to empower informal small-scale vendors in the South African market.",
    image: "/projects/Shopluvanski.jpg",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    demoUrl: "http://shopluvanski.great-site.net/register.php",
    githubUrl: "https://github.com/Luvano-hub/shop_luvanski",
  },
  {
    id: 3,
    title: " Portfolio Website ",
    description:
      "Visually dynamic React portfolio with animated backgrounds and Tailwind CSS styling. Showcases projects with smooth interactions and a clean responsive design.",
    image: "/projects/PortfolioWebsite.png",
    tags: ["React", " Javasript ", "Node.js", "CSS"],
    demoUrl: "https://luvano-portfolio-website.vercel.app/",
    githubUrl: "https://github.com/Luvano-hub/Luvano-Portfolio-Website",
  },
  {
    id: 4,
    title: "Evogym - Fitness Website (Frontend)",
    description: "A modern, responsive gym website built with React, TypeScript, and Tailwind CSS. Features smooth animations with Framer Motion, custom UI components, and a clean, professional design perfect for fitness businesses.", 
    image: "/projects/fitness-website-screenshot.png",
    tags: ["TypeScript", "React", "TailwindCSS"],
    demoUrl: "https://typescript-fitness-website-ogpi1dovp-luvanos-projects.vercel.app/", 
    githubUrl: "	https://github.com/Luvano-hub/Typescript-Fitness-Website",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. All coding projects are built from the ground up, from planning and designing all the way to solving real-world problems with code.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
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
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/*  Spring Boot project */}
        <div className="text-center mt-8 mb-6">
          <p className="text-muted-foreground text-lg">
            🚀 <strong>Full-stack Spring Boot project</strong> coming soon!
          </p>
        </div>

        <div className="text-center mt-6">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Luvano-hub"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};