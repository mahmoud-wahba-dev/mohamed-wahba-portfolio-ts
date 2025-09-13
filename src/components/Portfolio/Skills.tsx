import { motion } from "framer-motion";
import { 
  SiPython, SiDjango, SiJavascript, SiReact, SiAngular, SiNodedotjs,
  SiPhp, SiCplusplus, SiMysql, SiPostgresql, SiMongodb,
  SiGit, SiDocker, SiAmazon, SiHtml5, SiCss3, SiBootstrap,
  SiTeradata, SiFlask, SiRuby
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: "💻",
    skills: [
      { name: "Python", icon: SiPython, level: 95 },
      { name: "JavaScript", icon: SiJavascript, level: 90 },
      { name: "Java", icon: FaJava, level: 80 },
      { name: "PHP", icon: SiPhp, level: 85 },
      { name: "Ruby", icon: SiRuby, level: 75 },
      { name: "C++", icon: SiCplusplus, level: 80 },
    ]
  },
  {
    title: "Frameworks & Libraries",
    icon: "🔧",
    skills: [
      { name: "Django", icon: SiDjango, level: 95 },
      { name: "Flask", icon: SiFlask, level: 90 },
      { name: "React", icon: SiReact, level: 85 },
      { name: "Angular", icon: SiAngular, level: 80 },
      { name: "Node.js", icon: SiNodedotjs, level: 85 },
    ]
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: "MySQL", icon: SiMysql, level: 90 },
      { name: "PostgreSQL", icon: SiPostgresql, level: 90 },
      { name: "MongoDB", icon: SiMongodb, level: 85 },
      { name: "SQL Server", icon: FaDatabase, level: 80 },
      { name: "Teradata", icon: SiTeradata, level: 75 },
    ]
  },
  {
    title: "Tools & Technologies",
    icon: "⚙️",
    skills: [
      { name: "Git", icon: SiGit, level: 95 },
      { name: "Docker", icon: SiDocker, level: 85 },
      { name: "AWS", icon: SiAmazon, level: 80 },
      { name: "HTML5", icon: SiHtml5, level: 95 },
      { name: "CSS3", icon: SiCss3, level: 90 },
      { name: "Bootstrap", icon: SiBootstrap, level: 85 },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-hero-gradient bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-24 h-1 hero-gradient mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
            >
              <Card className="card-gradient border-border/50 h-full glow-hover">
                <CardHeader className="text-center pb-6">
                  <div className="text-4xl mb-2">{category.icon}</div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                        className="group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <skill.icon className="w-6 h-6 text-primary group-hover:text-tech-accent transition-colors" />
                            <span className="font-medium">{skill.name}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                          <motion.div
                            className="h-full bg-hero-gradient rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;