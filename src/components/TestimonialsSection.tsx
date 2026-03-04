import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    name: "Robert Mitchell",
    location: "Austin, TX",
    image: testimonial1,
    rating: 5,
    text: "PrestigeBuild transformed our outdated ranch into a stunning modern home. The attention to detail and quality of craftsmanship exceeded every expectation. Worth every penny.",
  },
  {
    name: "Sarah Thompson",
    location: "Denver, CO",
    image: testimonial2,
    rating: 5,
    text: "From the initial consultation to the final walkthrough, the team was professional, transparent, and incredibly skilled. Our solar installation is saving us over $200/month.",
  },
  {
    name: "Jake & Maria Rodriguez",
    location: "Phoenix, AZ",
    image: testimonial3,
    rating: 5,
    text: "They built our dream home from scratch. The process was smooth and the result is absolutely breathtaking. Our neighbors can't stop complimenting the landscaping.",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="section-padding gradient-navy relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-widest">Testimonials</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mt-3">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-2xl p-8 md:p-12 text-center"
            >
              <Quote className="w-10 h-10 text-accent/40 mx-auto mb-6" />
              <p className="text-primary-foreground/90 text-lg md:text-xl leading-relaxed mb-8 font-body">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
                />
                <div className="text-left">
                  <div className="font-heading font-semibold text-primary-foreground">{testimonials[current].name}</div>
                  <div className="text-sm text-primary-foreground/50">{testimonials[current].location}</div>
                </div>
                <div className="flex gap-1 ml-4">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:border-accent hover:text-accent transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-accent w-6" : "bg-primary-foreground/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:border-accent hover:text-accent transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
