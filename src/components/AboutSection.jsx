import { Briefcase, Code, Smartphone, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Software Developer
            </h3>

            <p className="text-muted-foreground">
              BSc Information Technology (Software Engineering) graduate specializing in Java development, with proficiency in multiple languages. A full-stack developer experienced in taking projects from initial planning and design all the way to solving real-life problems with code. 
            </p>

            <p className="text-muted-foreground">
              Skilled in delivering robust, database-driven applications using enterprise Java, Spring Boot, web services, mobile solutions, and cloud (AWS, GCP). Applies object-oriented design and agile methodologies to build scalable, efficient, and user-focused systems. Passionate about software engineering and leveraging technology to create impactful solutions
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href="/Luvano_Zaal_CV.pdf"
                download="Luvano_Zaal_CV.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Web Development</h4>
                  <p className="text-muted-foreground">
                    Building responsive, full-stack web applications using Java with Spring Boot, complemented by modern frontend technologies including JavaScript, React, TypeScript, and CSS for comprehensive web solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">App Development</h4>
                  <p className="text-muted-foreground">
                    Developing full-stack Android (Java) and iOS (Swift/Xcode) apps with real-time features, seamless API connectivity, and robust backend service integration.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Project Management</h4>
                  <p className="text-muted-foreground">
                   Leading agile development with efficient sprint planning, version control, and automated CI/CD pipelines. Successfully managed collaborative projects like EduCarpool, receiving excellent feedback from stakeholders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};