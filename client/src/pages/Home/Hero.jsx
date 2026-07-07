import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldAlert, Sparkles, MapPin, CheckCircle } from "lucide-react";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const floatReverseVariants = {
    animate: {
      y: [0, 10, 0],
      transition: {
        duration: 4.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-bg-base transition-colors duration-300">
      
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-400/20 blur-[100px] dark:bg-blue-600/10 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -z-10 h-96 w-96 translate-x-1/2 rounded-full bg-indigo-400/20 blur-[120px] dark:bg-indigo-600/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Pitch */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* AI Pill Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Civic Operations</span>
            </motion.div>

            {/* Giant Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-text-primary leading-[1.05] mb-6"
            >
              Report Smarter.
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Resolve Faster.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-text-secondary font-medium leading-relaxed max-w-lg mb-8"
            >
              Empower your community with CiviQ. Instantly scan civic issues, trigger automated AI triage, route tickets to local divisions, and track resolution transparently.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Link
                to="/login?tab=register"
                className="rounded-2xl bg-primary text-white text-[15px] font-semibold px-8 py-4 shadow-soft hover:bg-blue-700 btn-lift flex items-center justify-center gap-2"
              >
                <span>Report an Issue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              
              <Link
                to="/dashboard"
                className="rounded-2xl border border-border bg-surface text-text-primary text-[15px] font-semibold px-8 py-4 hover:bg-hover-bg btn-lift flex items-center justify-center gap-2"
              >
                Launch Dashboard
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column - Floating Dashboard Mockup */}
          <div className="lg:col-span-6 relative w-full h-[450px] md:h-[500px]">
            {/* Mesh base container */}
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 dark:from-slate-800/20 dark:to-slate-900/10 rounded-[32px] border border-border shadow-soft overflow-hidden">
              {/* Fake dashboard code lines */}
              <div className="p-6 flex flex-col gap-4 opacity-30 select-none">
                <div className="h-6 w-1/3 bg-text-muted rounded-md" />
                <div className="h-32 w-full bg-text-muted/50 rounded-xl" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-16 bg-text-muted rounded-xl" />
                  <div className="h-16 bg-text-muted rounded-xl" />
                  <div className="h-16 bg-text-muted rounded-xl" />
                </div>
              </div>
            </div>

            {/* Float Card 1: Traffic Outage */}
            <motion.div
              variants={floatVariants}
              animate="animate"
              className="absolute top-8 left-6 md:-left-8 w-72 p-5 rounded-3xl border border-border glassmorphism shadow-premium flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-danger bg-red-100 dark:bg-red-950/40 px-2 py-0.5 rounded-full uppercase">
                  Critical
                </span>
                <span className="text-xs text-text-muted font-medium">CIV-3345</span>
              </div>
              <h4 className="text-sm font-bold text-text-primary">Traffic Signal Outage</h4>
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span className="truncate">Broadway & Columbus Ave</span>
              </div>
              <div className="flex items-center justify-between border-t border-border/50 pt-2 text-[10px] font-medium text-text-muted">
                <span>Triaged by CiviQ AI</span>
                <span className="text-primary font-bold">Deploying Ops</span>
              </div>
            </motion.div>

            {/* Float Card 2: AI Scan Success */}
            <motion.div
              variants={floatReverseVariants}
              animate="animate"
              className="absolute bottom-10 right-4 md:-right-8 w-80 p-5 rounded-3xl border border-border glassmorphism shadow-premium flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-primary">AI Diagnostic Scanner</h4>
                  <p className="text-[11px] text-text-secondary">Pothole Classified (97% accuracy)</p>
                </div>
              </div>
              
              <div className="bg-primary/5 rounded-2xl p-3 border border-primary/10">
                <p className="text-xs text-primary font-semibold">Suggested Department:</p>
                <p className="text-xs text-text-primary font-medium mt-0.5">Road Maintenance & Public Works</p>
              </div>
            </motion.div>

            {/* Tiny Floating KPI Circle */}
            <motion.div
              variants={floatVariants}
              animate="animate"
              className="absolute top-1/2 right-12 md:right-1/4 h-24 w-24 rounded-full border border-border glassmorphism shadow-premium flex flex-col items-center justify-center text-center p-2"
            >
              <span className="text-2xl font-extrabold text-primary">98%</span>
              <span className="text-[9px] font-bold text-text-secondary uppercase">Accuracy</span>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
