import { motion } from "framer-motion";
import { Camera, BrainCircuit, Users, Award } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Citizen Reports",
      description: "Quickly take a photo of the issue, check your location on our responsive map, describe the hazard, and upload it in seconds.",
      icon: Camera,
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400"
    },
    {
      id: "02",
      title: "AI Scans & Triage",
      description: "CiviQ's AI scans metadata, extracts tags, prioritizes urgency, drafts a citizen receipt, and alerts relevant divisions.",
      icon: BrainCircuit,
      color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
    },
    {
      id: "03",
      title: "Officer Dispatch",
      description: "Division supervisors verify the triage, assign field crews, and dispatch details directly to mobile truck devices.",
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
    },
    {
      id: "04",
      title: "Community Resolves",
      description: "Crews complete the repair, upload closing photographs, notify citizens, and mark the issue as verified resolved.",
      icon: Award,
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 border-t border-border bg-surface transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
            The Flow
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary mt-4 mb-6 tracking-tight">
            How CiviQ Works.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed font-medium">
            Bridging the gap between active citizens and public workers with simple, automated pipelines.
          </p>
        </div>

        {/* Steps Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-[68px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-300 via-indigo-300 to-emerald-300 dark:from-blue-900/40 dark:via-indigo-900/40 dark:to-emerald-900/40 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                className="relative bg-bg-base/40 border border-border p-8 rounded-3xl flex flex-col items-center text-center shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Step ID Header Badge */}
                <div className="absolute top-4 right-6 text-sm font-extrabold text-text-muted select-none">
                  {step.id}
                </div>

                {/* Styled Step Icon Wrapper */}
                <div className={`h-16 w-16 rounded-2xl ${step.color} flex items-center justify-center mb-6 shadow-sm border border-border/10`}>
                  <Icon className="h-7 w-7" />
                </div>

                {/* Step Description */}
                <h3 className="text-lg font-bold text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed font-medium">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
