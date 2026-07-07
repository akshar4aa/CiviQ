import { motion } from "framer-motion";
import CountUpComponent from "react-countup";
import { CheckCircle2, Clock, Cpu, Landmark } from "lucide-react";

// Safe ESM/CJS interoperability resolution for react-countup
const CountUp = typeof CountUpComponent === "function"
  ? CountUpComponent
  : (CountUpComponent.default || CountUpComponent);

const Stats = () => {
  const statsData = [
    {
      id: 1,
      value: 18420,
      suffix: "+",
      label: "Civic Issues Solved",
      description: "Potholes, lights, water mains and litter cleaned.",
      icon: CheckCircle2,
      color: "text-success",
      bg: "bg-emerald-500/10"
    },
    {
      id: 2,
      value: 99.2,
      suffix: "%",
      decimals: 1,
      label: "AI Triage Accuracy",
      description: "Automated routing eliminates manual triage delays.",
      icon: Cpu,
      color: "text-accent",
      bg: "bg-cyan-500/10"
    },
    {
      id: 3,
      value: 2.4,
      suffix: "h",
      decimals: 1,
      label: "Avg. Resolution Time",
      description: "Dispatch alerts land directly on department tablets.",
      icon: Clock,
      color: "text-primary",
      bg: "bg-blue-500/10"
    },
    {
      id: 4,
      value: 84,
      suffix: "%",
      label: "Admin Savings",
      description: "Decreased manual entry and phone agent operations.",
      icon: Landmark,
      color: "text-secondary",
      bg: "bg-indigo-500/10"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="py-20 border-y border-border bg-surface transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Statistics Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {statsData.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.id}
                variants={cardVariants}
                className="group relative p-8 rounded-3xl border border-border bg-bg-base/40 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col items-start text-left hover:-translate-y-1"
              >
                {/* Icon Wrapper */}
                <div className={`h-12 w-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6`}>
                  <Icon className="h-6 w-6" />
                </div>

                {/* Big Metric */}
                <div className="text-4xl font-extrabold text-text-primary mb-2 flex items-baseline">
                  <CountUp
                    end={stat.value}
                    decimals={stat.decimals || 0}
                    duration={2.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  <span>{stat.suffix}</span>
                </div>

                {/* Label */}
                <h4 className="text-base font-bold text-text-primary mb-1">{stat.label}</h4>
                <p className="text-sm text-text-secondary leading-relaxed">{stat.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Stats;
