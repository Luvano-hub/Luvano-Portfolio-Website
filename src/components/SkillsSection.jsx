import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Languages
  { name: "Java", category: "languages", icon: "/icons/languages/java.svg" },
  { name: "HTML", category: "languages", icon: "/icons/languages/html5.svg" },
  { name: "CSS", category: "languages", icon: "/icons/languages/css3.svg" },
  { name: "JavaScript", category: "languages", icon: "/icons/languages/javascript.svg" },
  { name: "TypeScript", category: "languages", icon: "/icons/languages/typescript.svg" },
  { name: "React", category: "languages", icon: "/icons/languages/react.svg" },
  { name: "PHP", category: "languages", icon: "/icons/languages/php.svg" },
  { name: "C++", category: "languages", icon: "/icons/languages/cplusplus.svg" },

  // Frameworks
  { name: "Spring Boot", category: "frameworks", icon: "/icons/frameworks/springboot.svg" },
  { name: "Node.js", category: "frameworks", icon: "/icons/frameworks/nodejs.svg" },
  { name: ".NET", category: "frameworks", icon: "/icons/frameworks/dotnet.svg" },

  // Databases
  { name: "MySQL", category: "databases", icon: "/icons/databases/mysql.svg" },
  { name: "PostgreSQL", category: "databases", icon: "/icons/databases/postgresql.svg" },
  { name: "MongoDB", category: "databases", icon: "/icons/databases/mongodb.svg" },

  // App Dev
  { name: "Android Studio", category: "app-dev", icon: "/icons/app-dev/android.svg" },
  { name: "Xcode", category: "app-dev", icon: "/icons/app-dev/xcode.svg" },

  // Cloud
  { name: "AWS", category: "cloud", icon: "/icons/cloud/aws.svg" },
  { name: "Google Cloud", category: "cloud", icon: "/icons/cloud/googlecloud.svg" },

  // Backend Services
  { name: "Firebase", category: "backend-services", icon: "/icons/backend-services/firebase.svg" },
  { name: "Supabase", category: "backend-services", icon: "/icons/backend-services/supabase.svg" },

  // Version Control
  { name: "Git", category: "version-control", icon: "/icons/version-control/git.svg" },
];

const categories = [
  "all", 
  "languages", 
  "frameworks", 
  "databases", 
  "app-dev", 
  "cloud", 
  "backend-services", 
  "version-control"
];

const categoryLabels = {
  "all": "All",
  "languages": "Languages",
  "frameworks": "Frameworks", 
  "databases": "Databases",
  "app-dev": "App Dev",
  "cloud": "Cloud",
  "backend-services": "Backend Services",
  "version-control": "Version Control"
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="bg-card p-4 rounded-lg shadow-xs card-hover flex flex-col items-center justify-center gap-2 min-h-[100px] border border-border"
            >
              <img 
                src={skill.icon} 
                alt={skill.name}
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  // Fallback if image doesn't load
                  e.target.style.display = 'none';
                }}
              />
              <h3 className="font-semibold text-sm text-center">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};