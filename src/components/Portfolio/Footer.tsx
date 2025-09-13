import { motion } from "framer-motion";
import { Heart, Code, Linkedin, Mail, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/20 border-t border-border/50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          {/* Name and Title */}
          <div>
            <h3 className="text-2xl font-bold bg-hero-gradient bg-clip-text text-transparent">
              Mohamed Wahba
            </h3>
            <p className="text-muted-foreground">Senior Software Engineer</p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <motion.a
              href="mailto:devmohamedwahba@gmail.com"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 bg-muted rounded-full hover:bg-primary/20 transition-colors group"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
            </motion.a>
            
            <motion.a
              href="https://www.linkedin.com/in/devmohamed-wahba/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 bg-muted rounded-full hover:bg-tech-accent/20 transition-colors group"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-tech-accent" />
            </motion.a>
            
            <motion.a
              href="https://github.com/devmohamedwahba"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 bg-muted rounded-full hover:bg-success/20 transition-colors group"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-success" />
            </motion.a>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>


          {/* Scroll to Top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mx-auto block px-6 py-2 bg-primary/10 text-primary rounded-full border border-primary/30 hover:bg-primary/20 transition-colors"
          >
            Back to Top
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;