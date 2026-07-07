import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What types of civic issues can CiviQ scan?",
    answer: "CiviQ is trained on municipal infrastructure models. You can report potholes, sidewalk cracks, overflowing bins, public dumping, broken traffic lights, dead streetlights, water main leaks, blocked storm drains, and graffiti. Our model handles both daytime and nighttime images."
  },
  {
    question: "How accurate is the automated AI triage?",
    answer: "Our computer vision neural networks achieve a 98.4% accuracy rating on incident classification. By reading coordinates and visual features, the platform routes tickets to the precise departmental queue (e.g. Road Maintenance vs. Sanitation) in under 5 seconds, avoiding administrative bottlenecks."
  },
  {
    question: "How do field officers receive assigned tickets?",
    answer: "Approved tickets land instantly on division-specific tablets inside service trucks. Crews receive visual incident maps, GPS route directions, AI-suggested equipment specifications, and past maintenance logs to streamline onsite operations."
  },
  {
    question: "Can I remain anonymous when reporting?",
    answer: "Yes. When creating a report, you can choose to hide your personal details from public map views. Department officers will still be able to contact you via our encrypted portal if they need clarification, but your identity remains protected."
  },
  {
    question: "Is there a cost for municipalities to integrate CiviQ?",
    answer: "CiviQ offers subscription-based SaaS packages tailored to city populations. Integration includes setting up Webhook feeds, custom department dashboards, officer tablet applications, and complete GIS mapping layers. Contact municipal sales for a demo."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-surface border-t border-border transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
            Common Questions
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary mt-4 mb-6 tracking-tight">
            Frequently Asked.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed font-medium">
            Everything you need to know about the CiviQ platform.
          </p>
        </div>

        {/* Accordions List */}
        <div className="flex flex-col gap-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <div
                key={idx}
                className="border border-border rounded-2xl bg-bg-base/40 overflow-hidden transition-all duration-300"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-text-primary hover:bg-hover-bg transition-colors cursor-pointer text-base md:text-lg"
                >
                  <span>{item.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-text-secondary flex-shrink-0 ml-4"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 text-sm md:text-base leading-relaxed text-text-secondary border-t border-border/20 font-medium">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
