import { motion } from "framer-motion";
import { MapPin, Brain, Zap, Radio, CheckCircle, BarChart } from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "Real-time GIS Mapping",
      description: "Pinpoint municipal failures instantly. Visualize city-wide issues on beautiful map layers with active filters and status codes.",
      icon: MapPin,
      color: "from-blue-500 to-indigo-500",
      delay: 0.1
    },
    {
      title: "Intelligent AI Triage",
      description: "CiviQ's custom computer vision scans uploads, verifies urgency scores, tags categories, and routes cases in under 5 seconds.",
      icon: Brain,
      color: "from-cyan-500 to-blue-500",
      delay: 0.2
    },
    {
      title: "Automated Dispatch",
      description: "Direct department pipelines. Once verified, tickets appear on tablets in departmental trucks with turn-by-turn routing.",
      icon: Zap,
      color: "from-indigo-500 to-purple-500",
      delay: 0.3
    },
    {
      title: "Citizen Transparencies",
      description: "End the bureaucratic black hole. Track progress through visual timelines, leave feedback, and chat directly with inspectors.",
      icon: Radio,
      color: "from-purple-500 to-pink-500",
      delay: 0.4
    },
    {
      title: "Officer Action Console",
      description: "A centralized command center for public teams. Capture repair images, update status records, and note field insights.",
      icon: CheckCircle,
      color: "from-emerald-500 to-teal-500",
      delay: 0.5
    },
    {
      title: "Predictive Analytics",
      description: "Uncover structural municipal trends. Identify recurring safety hotspots or water pipe bursts before failures expand.",
      icon: BarChart,
      color: "from-pink-500 to-red-500",
      delay: 0.6
    }
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="features" className="py-24 bg-bg-base transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Header Description */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-20"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
            Platform Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary mt-4 mb-6 tracking-tight">
            Designed for Modern Cities.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed font-medium">
            Discover a fast, secure, and intuitive infrastructure feedback loop built to handle millions of monthly reports.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={idx}
                className="group relative p-8 rounded-3xl border border-border bg-surface shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: feature.delay }}
              >
                <div>
                  {/* Icon with subtle gradient background */}
                  <div className={`h-12 w-12 rounded-2xl bg-gradient-to-tr ${feature.color} text-white flex items-center justify-center mb-6 shadow-md`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  {/* Feature Text */}
                  <h3 className="text-lg font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>

                <div className="h-1 w-0 bg-gradient-to-r from-primary to-secondary mt-8 rounded-full group-hover:w-full transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;
