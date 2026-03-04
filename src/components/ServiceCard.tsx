import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { type ReactNode } from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: ReactNode;
  features: string[];
  accentColor: string;
  reversed?: boolean;
  index: number;
}

const ServiceCard = ({ title, description, image, icon, features, accentColor, reversed, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reversed ? "lg:direction-rtl" : ""}`}
    >
      {/* Image side */}
      <div className={`relative group ${reversed ? "lg:order-2" : ""}`}>
        <div className="relative overflow-hidden rounded-2xl premium-shadow">
          <img
            src={image}
            alt={title}
            className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${accentColor}`}>
              {icon}
            </div>
          </div>
        </div>
        {/* Floating accent element */}
        <div className={`absolute -top-4 ${reversed ? '-left-4' : '-right-4'} w-24 h-24 rounded-2xl ${accentColor} opacity-20 animate-float-slow -z-10`} />
      </div>

      {/* Content side */}
      <div className={reversed ? "lg:order-1 lg:text-right" : ""}>
        <h3 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">{title}</h3>
        <p className="text-muted-foreground text-lg mb-6 leading-relaxed">{description}</p>
        <ul className={`space-y-3 mb-8 ${reversed ? "lg:ml-auto" : ""}`}>
          {features.map((feature) => (
            <li key={feature} className={`flex items-center gap-3 ${reversed ? "lg:flex-row-reverse" : ""}`}>
              <div className={`w-2 h-2 rounded-full ${accentColor}`} />
              <span className="text-foreground/80">{feature}</span>
            </li>
          ))}
        </ul>
        <Button variant="outline" className="group border-foreground/20 hover:border-accent hover:bg-accent/5" asChild>
          <a href="#contact">
            Learn More
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
