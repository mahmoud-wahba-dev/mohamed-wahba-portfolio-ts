import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    company: "Vodafone (VOIS)",
    position: "Software Engineer",
    duration: "Sep 2022 – Present",
    location: "Egypt",
    description: "Developing and maintaining software solutions for optical networking and SDN systems. Working with Python, Django, and automation technologies to enhance operational functionality.",
    technologies: ["Python", "Django", "Automation", "SDN", "Optical Networking"],
    current: true
  },
  {
    company: "Trufla Technology",
    position: "Software Engineer", 
    duration: "Jun 2021 – Sep 2022",
    location: "Egypt",
    description: "Built scalable web applications using Django and AWS cloud services. Implemented database solutions and containerized applications for improved deployment efficiency.",
    technologies: ["Python", "Django", "AWS", "MySQL", "Docker"],
    current: false
  },
  {
    company: "Tomorrow Information Technology (ET3)",
    position: "Software Engineer",
    duration: "Apr 2020 – May 2021", 
    location: "Egypt",
    description: "Developed full-stack applications using Django backend and Angular frontend. Managed database systems and implemented containerization for development workflows.",
    technologies: ["Python", "Django", "Angular2", "PostgreSQL", "SQL Server", "Git", "Docker"],
    current: false
  },
  {
    company: "Teradata",
    position: "Software Engineer",
    duration: "Sep 2019 – Mar 2020",
    location: "Egypt", 
    description: "Built data analytics applications using Python Flask and Node.js. Developed frontend interfaces with Angular and worked with Teradata SQL for data processing.",
    technologies: ["Python", "Flask", "Node.js", "Angular2", "Teradata SQL"],
    current: false
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-hero-gradient bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="w-24 h-1 hero-gradient mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-primary/30"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 rounded-full ${exp.current ? 'bg-primary glow-effect' : 'bg-muted-foreground'} border-4 border-background z-10`}></div>
                
                {/* Content Card */}
                <div className={`w-full md:w-1/2 ml-20 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <Card className="card-gradient border-border/50 glow-hover">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge 
                          variant={exp.current ? "default" : "secondary"}
                          className={exp.current ? "hero-gradient text-white" : ""}
                        >
                          {exp.current ? "Current" : "Previous"}
                        </Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-1" />
                          {exp.duration}
                        </div>
                      </div>
                      <CardTitle className="text-xl mb-1">{exp.position}</CardTitle>
                      <div className="flex items-center text-primary font-semibold">
                        <MapPin className="w-4 h-4 mr-1" />
                        {exp.company} • {exp.location}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="outline"
                            className="border-primary/30 text-primary hover:bg-primary/10"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;