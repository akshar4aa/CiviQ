import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Scan, MapPin, Building2, CheckCircle2, ChevronRight, FileJson } from "lucide-react";

const DEMO_PRESETS = [
  {
    id: "pothole",
    name: "Road Pothole",
    image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
    category: "Infrastructure",
    class: "Major Asphalt Pothole (Depth: 6in)",
    confidence: 97.4,
    department: "Road Maintenance Division",
    priority: "High",
    urgency: 88,
    tags: ["Pothole", "Traffic Hazard", "Asphalt Repair"],
    response: "Emergency road repair team dispatched to Mission St for temporary cold patching. Crew scheduled for asphalt leveling."
  },
  {
    id: "trash",
    name: "Sidewalk Litter",
    image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=80",
    category: "Sanitation",
    class: "Bulk Dumping & Obstruction",
    confidence: 94.2,
    department: "Sanitation & Waste Management",
    priority: "Medium",
    urgency: 58,
    tags: ["Illegal Dumping", "Pedestrian Obstruction", "Litter"],
    response: "Bulk clearance team has scheduled a flatbed truck for sidewalk debris pickup within 24 hours."
  },
  {
    id: "signal",
    name: "Dead Traffic Light",
    image: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=600&q=80",
    category: "Safety",
    class: "Traffic Control Signal Outage",
    confidence: 99.1,
    department: "SFMTA Signal Operations",
    priority: "Critical",
    urgency: 98,
    tags: ["Signal Blackout", "Traffic Collision Risk", "Intersection Gridlock"],
    response: "Critical signal outage webhook triggered. Urgent notice sent to Transit Operations. Officer Robert Vance dispatched to direct traffic."
  },
  {
    id: "water",
    name: "Burst Water Main",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    category: "Utilities",
    class: "Gushing Water Pipeline Rupture",
    confidence: 98.6,
    department: "Public Utilities Commission",
    priority: "Critical",
    urgency: 95,
    tags: ["Water Main Burst", "Flooding Hazard", "Resource Loss"],
    response: "Main isolation valve dispatch sent. SFPUC utility crew dispatched for street excavation and clamp repair."
  }
];

const AIShowcase = () => {
  const [selectedPreset, setSelectedPreset] = useState(DEMO_PRESETS[0]);
  const [scanState, setScanState] = useState("idle"); // idle, scanning, completed
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    // Reset scanner state when selecting a new preset
    setScanState("idle");
    setScanProgress(0);
  }, [selectedPreset]);

  const handleScan = () => {
    setScanState("scanning");
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanState("completed");
          return 100;
        }
        return prev + 5;
      });
    }, 80);
  };

  return (
    <section id="ai-showcase" className="py-24 bg-bg-base border-t border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
            AI Technology Demonstration
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary mt-4 mb-6 tracking-tight">
            See the AI Triage in Action.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed font-medium">
            Test our computer vision classification. Select a mock report below to simulate classification, department routing, and auto-response generation.
          </p>
        </div>

        {/* Demo Widget Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-surface border border-border p-8 md:p-12 rounded-[32px] shadow-premium relative overflow-hidden">
          
          {/* Preset Selector Sidebar (Left) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-2">
              Select Incident Preset
            </h3>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-none">
              {DEMO_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPreset(preset)}
                  className={`flex-shrink-0 flex items-center justify-between gap-4 px-6 py-4 rounded-2xl font-semibold text-sm transition-all cursor-pointer ${
                    selectedPreset.id === preset.id
                      ? "bg-primary text-white shadow-soft"
                      : "bg-bg-base text-text-secondary hover:text-text-primary border border-border hover:bg-hover-bg"
                  }`}
                >
                  <span>{preset.name}</span>
                  <ChevronRight className={`h-4 w-4 hidden lg:block ${selectedPreset.id === preset.id ? "text-white" : "text-text-muted"}`} />
                </button>
              ))}
            </div>

            <div className="hidden lg:block border-t border-border mt-6 pt-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Running CiviQ Vision Model v4.2</span>
              </div>
              <p className="text-[11px] text-text-muted mt-2">
                Scans image pixel tensors, parses lighting vectors, cross-references historical municipal tickets, and runs geolocation matching.
              </p>
            </div>
          </div>

          {/* Interactive Scanning Console (Center/Right) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Image Box */}
            <div className="md:col-span-6 flex flex-col gap-4">
              <div className="relative h-64 md:h-80 w-full rounded-[24px] overflow-hidden border border-border bg-black group">
                <img
                  src={selectedPreset.image}
                  alt={selectedPreset.name}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />

                {/* Laser Scanning Line Overlay */}
                {scanState === "scanning" && (
                  <motion.div
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] z-10"
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                )}

                {/* Status Indicator Overlays */}
                {scanState === "idle" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs">
                    <button
                      onClick={handleScan}
                      className="rounded-2xl bg-white text-slate-900 font-bold px-6 py-3.5 shadow-md flex items-center gap-2 cursor-pointer btn-lift text-sm"
                    >
                      <Scan className="h-4 w-4 text-primary animate-pulse" />
                      Run AI Diagnosis
                    </button>
                  </div>
                )}

                {scanState === "scanning" && (
                  <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 flex items-center justify-between text-white text-xs">
                    <span className="font-bold flex items-center gap-2">
                      <Scan className="h-3.5 w-3.5 animate-spin text-cyan-400" />
                      Scanning Tensors...
                    </span>
                    <span>{scanProgress}%</span>
                  </div>
                )}

                {scanState === "completed" && (
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    Scan Verified
                  </div>
                )}
              </div>

              {scanState === "scanning" && (
                <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${scanProgress}%` }}
                    transition={{ ease: "easeInOut" }}
                  />
                </div>
              )}
            </div>

            {/* AI Results Output */}
            <div className="md:col-span-6 flex flex-col gap-6">
              <AnimatePresence mode="wait">
                {scanState === "completed" ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded-full">
                        {selectedPreset.category}
                      </span>
                      <h4 className="text-lg font-bold text-text-primary mt-1">
                        {selectedPreset.class}
                      </h4>
                      <p className="text-xs text-text-muted font-medium mt-0.5">
                        Confidence Score: <span className="text-emerald-500 font-extrabold">{selectedPreset.confidence}%</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {/* Department */}
                      <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-bg-base/60 border border-border">
                        <Building2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase text-text-muted leading-tight">Routed Department</p>
                          <p className="text-xs font-bold text-text-primary mt-0.5 truncate">{selectedPreset.department}</p>
                        </div>
                      </div>

                      {/* Urgency */}
                      <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-bg-base/60 border border-border">
                        <Scan className="h-5 w-5 text-accent flex-shrink-0" />
                        <div className="w-full">
                          <div className="flex justify-between items-center text-[10px] font-bold uppercase text-text-muted leading-tight">
                            <span>Urgency Rating</span>
                            <span className={selectedPreset.priority === "Critical" ? "text-danger" : "text-primary"}>
                              {selectedPreset.urgency}/100 ({selectedPreset.priority})
                            </span>
                          </div>
                          <div className="w-full bg-border h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                selectedPreset.priority === "Critical" ? "bg-danger" : "bg-primary"
                              }`}
                              style={{ width: `${selectedPreset.urgency}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Auto Drafted Response */}
                    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-primary">
                        <Sparkles className="h-4 w-4" />
                        <span>AI Auto-Draft Dispatch Receipt</span>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed font-medium">
                        "{selectedPreset.response}"
                      </p>
                    </div>

                    {/* Reset Button */}
                    <button
                      onClick={() => setScanState("idle")}
                      className="w-full py-3 rounded-2xl border border-border hover:bg-hover-bg text-text-secondary hover:text-text-primary text-xs font-bold transition-all cursor-pointer"
                    >
                      Clear Scan Results
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-border rounded-3xl text-text-muted min-h-[300px]"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-bg-base flex items-center justify-center mb-4">
                      <FileJson className="h-6 w-6 text-text-muted" />
                    </div>
                    <h4 className="text-sm font-bold text-text-primary mb-1">Awaiting AI Scanning</h4>
                    <p className="text-xs max-w-xs leading-relaxed font-medium">
                      Select an incident preset, then click the <strong>Run AI Diagnosis</strong> button on the image to view the triage output.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AIShowcase;
