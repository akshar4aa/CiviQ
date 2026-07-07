import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-bg-base transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Banner with subtle dark blue/indigo gradient */}
        <div className="relative rounded-[32px] overflow-hidden border border-border bg-gradient-to-br from-slate-900 to-indigo-950 p-10 md:p-16 text-center shadow-premium">
          
          {/* Subtle light blobs inside */}
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

          {/* AI Sparkles badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ready for your city</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl mx-auto mb-6">
            Ready to upgrade your city's infrastructure feed?
          </h2>

          {/* Supporting Text */}
          <p className="text-base md:text-lg text-slate-300 max-w-xl mx-auto mb-10 leading-relaxed font-medium">
            Join other progressive municipalities today. Deploy CiviQ to eliminate ticket routing bottlenecks, increase resident satisfaction, and restore infrastructure faster.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login?tab=register"
              className="w-full sm:w-auto rounded-2xl bg-white text-slate-900 text-[15px] font-bold px-8 py-4 shadow-soft hover:bg-slate-100 btn-lift flex items-center justify-center gap-2"
            >
              <span>Get Started Now</span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto rounded-2xl border border-white/10 bg-white/5 text-white text-[15px] font-bold px-8 py-4 hover:bg-white/10 btn-lift flex items-center justify-center"
            >
              Contact Sales Demo
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CTA;
