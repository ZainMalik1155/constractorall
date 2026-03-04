import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import serviceConstruction from "@/assets/service-construction.jpg";
import serviceRemodeling from "@/assets/service-remodeling.jpg";
import serviceLandscaping from "@/assets/service-landscaping.jpg";
import serviceSolar from "@/assets/service-solar.jpg";
import galleryBathroom from "@/assets/gallery-bathroom.jpg";
import galleryPatio from "@/assets/gallery-patio.jpg";
import serviceSolarCleaning from "@/assets/service-solar-cleaning.jpg";
import heroConstruction from "@/assets/hero-construction.jpg";

const categories = ["All", "Construction", "Remodeling", "Landscaping", "Solar"];

const projects = [
  { image: serviceConstruction, category: "Construction", title: "Custom Estate — Austin, TX" },
  { image: serviceRemodeling, category: "Remodeling", title: "Kitchen Renovation — Denver, CO" },
  { image: serviceLandscaping, category: "Landscaping", title: "Front Yard Design — Phoenix, AZ" },
  { image: serviceSolar, category: "Solar", title: "Solar Installation — San Diego, CA" },
  { image: galleryBathroom, category: "Remodeling", title: "Master Bath — Nashville, TN" },
  { image: galleryPatio, category: "Landscaping", title: "Outdoor Living — Charlotte, NC" },
  { image: serviceSolarCleaning, category: "Solar", title: "Panel Maintenance — Tampa, FL" },
  { image: heroConstruction, category: "Construction", title: "New Build — Atlanta, GA" },
];

const GallerySection = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="gallery" className="section-padding bg-muted">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-widest">Portfolio</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-5">Our Recent Projects</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Real results from real American homeowners who trusted us with their biggest investment.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "gradient-gold text-primary shadow-lg"
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-xl cursor-pointer premium-shadow"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                  <div>
                    <span className="text-xs text-accent font-semibold uppercase tracking-wider">{project.category}</span>
                    <h4 className="text-primary-foreground font-heading font-semibold text-lg mt-1">{project.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
