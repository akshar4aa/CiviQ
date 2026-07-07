import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  User,
  Shield,
  MapPin,
  CheckCircle,
  Brain,
  MessageSquare,
  FileLock2,
  Sparkles,
  Send,
  Wrench,
  ChevronRight,
  Camera
} from "lucide-react";
import { toast } from "sonner";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { getComplaintById, updateComplaint, addComment } from "../../services/mockData";
import { useTheme } from "../../context/ThemeContext";

// Leaflet Map Components
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// SVG Pin Builder
const createDetailPin = (priority) => {
  const colors = {
    critical: "#EF4444",
    high: "#F59E0B",
    medium: "#2563EB",
    low: "#10B981"
  };
  const color = colors[priority] || "#6366F1";
  
  return L.divIcon({
    html: `
      <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
        <span style="position: absolute; width: 36px; height: 36px; background-color: ${color}; opacity: 0.2; border-radius: 50%; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></span>
        <div style="position: relative; width: 22px; height: 22px; background-color: ${color}; border: 3px solid white; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.2);"></div>
      </div>
    `,
    className: "custom-leaflet-marker",
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });
};

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();

  // States
  const [complaint, setComplaint] = useState(null);
  const [user, setUser] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [officerNotesText, setOfficerNotesText] = useState("");
  const [statusUpdate, setStatusUpdate] = useState("");

  // Load complaint and user session
  useEffect(() => {
    const loggedUser = localStorage.getItem("civiq-user");
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    }
    
    const details = getComplaintById(id);
    if (!details) {
      toast.error("Complaint not found.");
      navigate("/dashboard");
      return;
    }
    setComplaint(details);
    setOfficerNotesText(details.officerNotes || "");
    setStatusUpdate(details.status);
  }, [id, navigate]);

  if (!complaint) return null;

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const senderName = user ? user.name : "Anonymous Citizen";
    const senderRole = user ? user.role : "citizen";
    const senderAvatar = user ? user.avatar : null;

    const added = addComment(complaint.id, commentText, senderName, senderRole, senderAvatar);
    if (added) {
      setComplaint(getComplaintById(complaint.id));
      setCommentText("");
      toast.success("Comment posted successfully!");
    }
  };

  const handleUpdateStatus = (e) => {
    e.preventDefault();
    const descriptions = {
      reported: "Issue marked as reported and awaiting review.",
      triaged: "AI computer vision classification approved by municipal dispatcher.",
      in_progress: "Dispatch order sent. Crew assigned and site inspection scheduled.",
      resolved: "Maintenance action completed. Rubble/leak repaired, checked and verified by local inspector."
    };

    const updated = updateComplaint(complaint.id, {
      status: statusUpdate,
      statusDescription: descriptions[statusUpdate] || `Officer updated status to ${statusUpdate}`
    });

    if (updated) {
      setComplaint(getComplaintById(complaint.id));
      toast.success(`Status updated to ${statusUpdate.replace("_", " ")}!`);
    }
  };

  const handleSaveNotes = (e) => {
    e.preventDefault();
    const updated = updateComplaint(complaint.id, {
      officerNotes: officerNotesText
    });
    if (updated) {
      setComplaint(getComplaintById(complaint.id));
      toast.success("Officer private notes saved!");
    }
  };

  // Helper to post the AI draft response into comments
  const handleSendAIDraft = () => {
    if (!complaint.aiAnalysis?.autoDraftResponse) return;
    const added = addComment(
      complaint.id,
      complaint.aiAnalysis.autoDraftResponse,
      "CiviQ AI",
      "ai",
      null
    );
    if (added) {
      setComplaint(getComplaintById(complaint.id));
      toast.success("AI draft response sent to citizen!");
    }
  };

  const statusColors = {
    reported: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200 dark:border-blue-900/30",
    triaged: "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200 dark:border-purple-900/30",
    in_progress: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30",
    resolved: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30"
  };

  const priorityColors = {
    critical: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 border border-red-200 dark:border-red-900/30",
    high: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border border-orange-200 dark:border-orange-900/30",
    medium: "bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border border-slate-200 dark:border-slate-700/30",
    low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30"
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-text-primary transition-colors duration-300">
      <Navbar />

      <main className="flex-grow p-6 md:p-10 max-w-7xl mx-auto w-full">
        
        {/* Back navigation & Actions row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-left">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-bold text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-2 text-xs font-bold text-text-muted bg-surface border border-border px-3 py-1.5 rounded-xl shadow-sm">
            <span>Ticket:</span>
            <span className="text-text-primary">{complaint.id}</span>
          </div>
        </div>

        {/* Heading Panel */}
        <div className="bg-surface border border-border p-8 rounded-[28px] shadow-soft mb-8 text-left">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[10px] font-bold text-text-secondary bg-hover-bg border border-border px-3 py-1 rounded-full uppercase tracking-wider">
              {complaint.category}
            </span>
            <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${priorityColors[complaint.priority]}`}>
              {complaint.priority} Priority
            </span>
            <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${statusColors[complaint.status]}`}>
              {complaint.status.replace("_", " ")}
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-text-primary">
            {complaint.title}
          </h1>

          <p className="text-sm text-text-secondary leading-relaxed font-medium mt-4 max-w-4xl">
            {complaint.description}
          </p>

          <div className="border-t border-border mt-6 pt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-text-secondary font-medium">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <span>Reported: {new Date(complaint.dateReported).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              <span>Submitted by: {complaint.reporter.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="truncate">{complaint.location.address}</span>
            </div>
          </div>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: Image Gallery (with AI bounding box overlay) & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            
            {/* Incident Image Gallery card */}
            <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft">
              <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                <Camera className="h-5 w-5 text-primary" />
                <span>Incident Imagery</span>
              </h3>

              <div className="relative rounded-2xl overflow-hidden border border-border bg-black aspect-video select-none group">
                <img
                  src={complaint.images[0]}
                  alt="Incident File"
                  className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-102"
                />

                {/* AI computer vision bounding box simulation */}
                <div className="absolute top-[20%] left-[25%] right-[25%] bottom-[25%] border-2 border-dashed border-cyan-400 shadow-[0_0_10px_#22d3ee] rounded-lg pointer-events-none flex flex-col items-start p-1.5">
                  <span className="bg-cyan-500 text-white font-extrabold text-[8px] uppercase tracking-wider px-2 py-0.5 rounded shadow-md leading-none">
                    {complaint.aiAnalysis?.class.split(" / ")[0]} ({(complaint.aiAnalysis?.confidence * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>

              {/* Extra imagery slots */}
              {complaint.images.length > 1 && (
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {complaint.images.map((img, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-border aspect-square bg-slate-100">
                      <img src={img} alt="Incident slot" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Map Locator */}
            <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft h-[350px] flex flex-col gap-4">
              <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>GIS Coordinates</span>
              </h3>
              
              <div className="flex-grow rounded-2xl overflow-hidden border border-border relative z-0">
                <MapContainer
                  center={[complaint.location.lat, complaint.location.lng]}
                  zoom={14}
                  scrollWheelZoom={false}
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker
                    position={[complaint.location.lat, complaint.location.lng]}
                    icon={createDetailPin(complaint.priority)}
                  >
                    <Popup>
                      <div className="font-sans text-xs p-1">
                        <p className="font-bold text-text-primary">{complaint.id}</p>
                        <p className="text-[10px] text-text-secondary mt-1">{complaint.location.address}</p>
                      </div>
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Chronological Timeline, comments / chat, officer panels */}
          <div className="lg:col-span-7 flex flex-col gap-8 text-left">
            
            {/* Timeline progression */}
            <div className="bg-surface border border-border p-8 rounded-3xl shadow-soft">
              <h3 className="text-base font-bold text-text-primary mb-6 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Resolution Progression</span>
              </h3>

              {/* Vertical timeline steps */}
              <div className="relative pl-6 border-l-2 border-border flex flex-col gap-6 select-none">
                {complaint.timeline.map((step) => {
                  const isDone = true; // since it represents logs
                  
                  return (
                    <div key={step.id} className="relative">
                      {/* Node Bullet */}
                      <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary border-4 border-surface" />
                      
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="text-sm font-bold text-text-primary leading-none">
                            {step.title}
                          </h4>
                          <p className="text-xs text-text-secondary mt-1.5 leading-relaxed font-medium">
                            {step.description}
                          </p>
                        </div>
                        <span className="text-[10px] text-text-muted font-bold flex-shrink-0">
                          {new Date(step.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Assistant panel (Suggestions, Draft replying) */}
            <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-cyan-400/5 blur-xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-border/50 pb-3">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-accent animate-pulse" />
                  <h3 className="text-base font-bold text-text-primary">AI Copilot Analysis</h3>
                </div>
                <span className="text-[10px] font-bold text-accent bg-cyan-500/10 px-2 py-0.5 rounded-full uppercase">
                  Confidence: {complaint.aiAnalysis?.confidence * 100}%
                </span>
              </div>

              {/* Suggestions grid */}
              <div className="flex flex-col gap-4">
                
                {/* Proposed materials / Actions */}
                <div className="p-4 rounded-2xl bg-bg-base/60 border border-border flex gap-3.5 items-start">
                  <div className="h-9 w-9 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-text-primary">Suggested Dispatch Logistics</h4>
                    <p className="text-[11px] text-text-secondary leading-relaxed mt-1 font-medium">
                      Requires: <span className="text-text-primary font-bold">1 Inspection Unit</span>, scheduled for standard 2-person maintenance crew. Suggested Equipment: {complaint.category === "Infrastructure" ? "Cold asphalt patch compound, road cones, leveling rake." : "Bulk refuse loaders / utility safety harnesses."}
                    </p>
                  </div>
                </div>

                {/* Draft auto notice */}
                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                      <Sparkles className="h-4 w-4" />
                      <span>Draft Public Dispatch Notice</span>
                    </div>
                    {user && user.role === "officer" && (
                      <button
                        onClick={handleSendAIDraft}
                        className="text-[10px] font-extrabold text-primary hover:underline cursor-pointer flex items-center gap-0.5"
                      >
                        <span>Send Draft</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed font-medium italic">
                    "{complaint.aiAnalysis?.autoDraftResponse}"
                  </p>
                </div>

              </div>
            </div>

            {/* Officer private notes (Officer Only) */}
            {user && user.role === "officer" && (
              <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft">
                <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FileLock2 className="h-5 w-5 text-warning" />
                  <span>Internal Officer Notes</span>
                </h3>

                <form onSubmit={handleSaveNotes} className="flex flex-col gap-3">
                  <textarea
                    rows="3"
                    value={officerNotesText}
                    onChange={(e) => setOfficerNotesText(e.target.value)}
                    placeholder="Enter private inspection notes, material orders or internal timelines..."
                    className="w-full p-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none focus:bg-surface focus:border-primary resize-none"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-text-muted font-semibold flex items-center gap-1">
                      <Shield className="h-3 w-3 text-warning" />
                      Restricted to authorized municipal staff.
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-surface border border-border hover:bg-hover-bg text-text-primary text-xs font-bold cursor-pointer transition-colors"
                    >
                      Save Private Notes
                    </button>
                  </div>
                </form>

                {/* Status Update Form */}
                <form onSubmit={handleUpdateStatus} className="mt-6 pt-6 border-t border-border/60 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
                    <label className="text-xs font-bold text-text-secondary">Incident Workflow Status</label>
                    <select
                      value={statusUpdate}
                      onChange={(e) => setStatusUpdate(e.target.value)}
                      className="h-11 px-3 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none focus:bg-surface"
                    >
                      <option value="reported">Reported</option>
                      <option value="triaged">Triaged (AI Approved)</option>
                      <option value="in_progress">In Progress (Officer Assigned)</option>
                      <option value="resolved">Resolved (Closed)</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-xl bg-primary text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Update Case Status</span>
                  </button>
                </form>
              </div>
            )}

            {/* Public Activity Feed / Comments log */}
            <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex flex-col gap-6">
              <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <span>Citizen & Staff Activity Feed</span>
              </h3>

              {/* Feed Lists */}
              <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-1">
                {complaint.comments.length === 0 ? (
                  <p className="text-xs text-text-muted text-center py-6">No discussions yet. Write a message below to start.</p>
                ) : (
                  complaint.comments.map((comment) => {
                    const isAI = comment.role === "ai";
                    const isOfficer = comment.role === "officer";

                    return (
                      <div
                        key={comment.id}
                        className={`flex gap-3 p-3.5 rounded-2xl border text-left ${
                          isAI
                            ? "bg-cyan-500/5 border-cyan-500/10 self-start"
                            : isOfficer
                            ? "bg-indigo-500/5 border-indigo-500/10 self-start"
                            : "bg-bg-base/60 border-border"
                        }`}
                      >
                        {/* Avatar */}
                        {isAI ? (
                          <div className="h-9 w-9 rounded-xl bg-cyan-500 text-white flex items-center justify-center flex-shrink-0 font-extrabold text-xs shadow-sm">
                            AI
                          </div>
                        ) : (
                          <img
                            src={comment.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
                            alt={comment.sender}
                            className="h-9 w-9 rounded-xl object-cover flex-shrink-0 border border-border"
                          />
                        )}

                        {/* Text bubble */}
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-text-primary">{comment.sender}</span>
                            <span className="text-[9px] font-bold text-text-muted capitalize">
                              {comment.role}
                            </span>
                          </div>
                          <p className="text-xs text-text-secondary mt-1 font-medium leading-relaxed">
                            {comment.message}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Write Comments form */}
              <form onSubmit={handlePostComment} className="flex gap-3 border-t border-border pt-4 mt-2">
                <input
                  type="text"
                  placeholder="Post an update, coordinate team instructions or thank officers..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-grow h-11 px-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none focus:bg-surface focus:border-primary"
                />
                <button
                  type="submit"
                  className="h-11 w-11 rounded-xl bg-primary text-white hover:bg-blue-700 transition-colors flex items-center justify-center cursor-pointer flex-shrink-0"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </form>
            </div>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};

export default ComplaintDetail;
