import { motion } from "framer-motion";
import { MapPin, Languages } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import profilePhoto from "/mohamed-wahba.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-hero-gradient bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 hero-gradient mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative mx-auto w-80 h-80 rounded-2xl overflow-hidden glow-effect">
              <img 
                src={profilePhoto} 
                alt="Mohamed Wahba"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-hero-gradient opacity-10"></div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-4 border-primary/30 rounded-full"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-tech-accent/20 rounded-full"></div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="text-lg leading-relaxed text-muted-foreground">
              <p className="mb-6">
                A talented experienced developer with a strong academic background. 
                Proven ability to maintain and enhance company software with the aim 
                of improving operational functionality in line with business requirements.
              </p>
              <p>
                Looking for opportunities to grow into senior roles while contributing 
                to innovative projects and driving technological excellence.
              </p>
            </div>

            {/* Personal Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <Card className="card-gradient border-border/50 glow-hover">
                <CardContent className="p-6 text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-2">Location</h3>
                  <p className="text-muted-foreground">Egypt</p>
                </CardContent>
              </Card>

              <Card className="card-gradient border-border/50 glow-hover">
                <CardContent className="p-6 text-center">
                  <Languages className="h-8 w-8 text-tech-accent mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-2">Languages</h3>
                  <p className="text-muted-foreground">Arabic (Native)</p>
                  <p className="text-muted-foreground">English (Good)</p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;