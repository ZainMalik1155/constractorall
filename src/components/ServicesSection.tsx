import { motion } from "framer-motion";
import { Home, Hammer, TreePine, Sun, Droplets } from "lucide-react";
import ServiceCard from "./ServiceCard";
import serviceConstruction from "@/assets/service-construction.jpg";
import serviceRemodeling from "@/assets/service-remodeling.jpg";
import serviceLandscaping from "@/assets/service-landscaping.jpg";
import serviceSolar from "@/assets/service-solar.jpg";
import serviceSolarCleaning from "@/assets/service-solar-cleaning.jpg";

const services = [
  {
    title: "Custom House Construction",
    description: "We build dream homes from the ground up. Our expert team handles every phase — from foundation to finishing — using premium American materials and time-tested construction methods.",
    image: serviceConstruction,
    icon: <Home className="w-6 h-6 text-primary-foreground" />,
    features: ["Custom Architectural Design", "Premium Material Selection", "Full Project Management", "Energy-Efficient Building"],
    accentColor: "bg-accent",
  },
  {
    title: "Luxury Home Remodeling",
    description: "Transform your existing home into a modern masterpiece. From kitchen overhauls to complete interior renovations, we deliver stunning before-and-after results.",
    image: serviceRemodeling,
    icon: <Hammer className="w-6 h-6 text-primary-foreground" />,
    features: ["Kitchen & Bath Renovation", "Open Floor Plan Conversion", "Hardwood & Tile Flooring", "Smart Home Integration"],
    accentColor: "bg-steel",
  },
  {
    title: "Professional Landscaping",
    description: "Create an outdoor paradise with our professional landscaping services. We design and build stunning yards that enhance your home's curb appeal and value.",
    image: serviceLandscaping,
    icon: <TreePine className="w-6 h-6 text-primary-foreground" />,
    features: ["Landscape Design & Planning", "Patio & Hardscape Installation", "Irrigation Systems", "Outdoor Lighting"],
    accentColor: "bg-landscape-green",
  },
  {
    title: "Solar Panel Installation",
    description: "Harness the power of the sun with our professional solar installation services. We design and install high-efficiency systems that reduce your energy costs.",
    image: serviceSolar,
    icon: <Sun className="w-6 h-6 text-primary-foreground" />,
    features: ["Custom System Design", "Tier-1 Panel Brands", "Battery Storage Options", "25-Year Warranty"],
    accentColor: "bg-solar-orange",
  },
  {
    title: "Solar Panel Cleaning & Maintenance",
    description: "Keep your solar investment performing at peak efficiency. Our certified technicians provide thorough cleaning and maintenance to maximize energy output.",
    image: serviceSolarCleaning,
    icon: <Droplets className="w-6 h-6 text-primary-foreground" />,
    features: ["Professional Panel Cleaning", "Performance Monitoring", "Preventive Maintenance", "Annual Service Plans"],
    accentColor: "bg-solar-orange",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-widest">What We Do</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-5">
            Premium Home Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From ground-up construction to solar energy solutions, we provide comprehensive
            home services with unmatched quality and professionalism.
          </p>
        </motion.div>

        <div className="space-y-24 lg:space-y-32">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              reversed={index % 2 === 1}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
