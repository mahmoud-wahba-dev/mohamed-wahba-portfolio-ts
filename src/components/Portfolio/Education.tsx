import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const education = [
  {
    institution: "Information Technology Institute (ITI)",
    degree: "Professional Diploma in Open Source",
    duration: "2018 – 2019",
    type: "Professional Certificate",
    highlights: ["Open Source Technologies", "Software Development", "Web Technologies"],
    grade: null
  },
  {
    institution: "Zagazig University",
    degree: "B.Sc. Computer and Information",
    duration: "2011 – 2015",
    type: "Bachelor's Degree",
    highlights: ["Computer Science", "Information Systems", "Software Engineering"],
    grade: "Project Grade: Excellent"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-hero-gradient bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1 hero-gradient mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="card-gradient border-border/50 h-full glow-hover group">
                <CardHeader className="relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <GraduationCap className="w-8 h-8 text-primary" />
                      <Badge variant="outline" className="border-primary/30 text-primary">
                        {edu.type}
                      </Badge>
                    </div>
                    
                    <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                      {edu.degree}
                    </CardTitle>
                    
                    <div className="text-primary font-semibold mb-2">
                      {edu.institution}
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      {edu.duration}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {edu.grade && (
                    <div className="flex items-center space-x-2 p-3 bg-success/10 rounded-lg border border-success/20">
                      <Award className="w-5 h-5 text-success" />
                      <span className="text-success font-medium">{edu.grade}</span>
                    </div>
                  )}
                  
                  <div>
                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">
                      Key Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, highlightIndex) => (
                        <Badge 
                          key={highlightIndex}
                          variant="secondary"
                          className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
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

export default Education;