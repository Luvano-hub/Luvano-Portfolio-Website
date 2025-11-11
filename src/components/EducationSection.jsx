import { GraduationCap } from "lucide-react";

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Education</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          My academic journey has provided me with a strong foundation in software engineering principles, 
          problem-solving methodologies, and the technical expertise needed to build or upscale innovative solutions.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bachelor's Degree */}
          <div className="bg-card p-8 rounded-lg shadow-xs card-hover border border-border">
            <div className="mb-6">
              <h3 className="text-2xl font-semibold mb-2 text-primary">
                BS of Science in Information Technology (Software Engineering)
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-medium text-foreground">Eduvos</p>
                </div>
                <span className="text-sm text-muted-foreground bg-primary/10 px-3 py-1 rounded-full ml-auto">
                  02/2023 – 12/2025
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg border-b border-border pb-2">
                Core Courses
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Programming in Java</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Data Structures and Algorithms in Java</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Enterprise Programming in Java</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Software and Security Engineering</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Architecture Design and Quality Assurance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Database Systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Object-Oriented Systems Analysis and Design</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Web Development & e-Commerce</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Project: Mobile Application and Web Services</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Higher certificate */}
          <div className="bg-card p-8 rounded-lg shadow-xs card-hover border border-border">
            <div className="mb-6">
              <h3 className="text-2xl font-semibold mb-2 text-primary">
                HS in Information Technology in Support Services
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-medium text-foreground">IIE Varsity College</p>
                </div>
                <span className="text-sm text-muted-foreground bg-primary/10 px-3 py-1 rounded-full ml-auto">
                  01/2021 – 12/2021
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg border-b border-border pb-2">
                Courses
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Client System Configuration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Computer Architecture</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Digital and Academic Literacies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Help Desk</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Introduction to Cyber Security</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Quantitative Thinking and Techniques</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Network Architecture A</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Work Integrated Learning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};