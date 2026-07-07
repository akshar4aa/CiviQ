import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  AlertTriangle,
  Clock,
  CheckCircle,
  Brain,
  ChevronRight,
  TrendingUp,
  MapPin,
  Sparkles,
  Camera,
  FolderSync,
  AlertCircle,
  UserCheck,
  Building
} from "lucide-react";
import { toast } from "sonner";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { getComplaints, addComplaint, updateComplaint } from "../../services/mockData";
import { useTheme } from "../../context/ThemeContext";

// Register Chart.js components
import { Chart as ChartJS, registerables } from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
ChartJS.register(...registerables);

// Import Leaflet components dynamically to prevent server-side render issues, or direct imports since client-only SPA
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// SVG Marker Custom Pin Builder
const createCustomPin = (priority) => {
  const colors = {
    critical: "#EF4444", // red
    high: "#F59E0B", // orange
    medium: "#2563EB", // blue
    low: "#10B981" // green
  };
  const color = colors[priority] || "#6366F1";
  
  return L.divIcon({
    html: `
      <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
        <span style="position: absolute; width: 36px; height: 36px; background-color: ${color}; opacity: 0.2; border-radius: 50%; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></span>
        <div style="position: relative; width: 20px; height: 20px; background-color: ${color}; border: 3px solid white; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.15);"></div>
      </div>
    `,
    className: "custom-leaflet-marker",
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  
  // Tab State: 'overview', 'map', 'analytics', 'ai', 'reports', 'settings'
  const [currentTab, setCurrentTab] = useState("overview");
  const [user, setUser] = useState(null);
  
  // Data State
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  
  // Reporting Modal State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [newReport, setNewReport] = useState({
    title: "",
    description: "",
    category: "Infrastructure",
    priority: "medium",
    address: "",
    imageLink: ""
  });

  // Verify auth session
  useEffect(() => {
    const loggedUser = localStorage.getItem("civiq-user");
    if (!loggedUser) {
      toast.warning("Please sign in to access the dashboard.");
      navigate("/login");
      return;
    }
    setUser(JSON.parse(loggedUser));
    
    // Fetch initial mock complaints
    const data = getComplaints();
    setComplaints(data);
    setFilteredComplaints(data);
  }, [navigate]);

  // Apply filters whenever filters or complaints change
  useEffect(() => {
    let result = [...complaints];
    
    // Search
    if (searchTerm) {
      result = result.filter(c => 
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Category Filter
    if (filterCategory !== "all") {
      result = result.filter(c => c.category === filterCategory);
    }

    // Status Filter
    if (filterStatus !== "all") {
      result = result.filter(c => c.status === filterStatus);
    }

    // Priority Filter
    if (filterPriority !== "all") {
      result = result.filter(c => c.priority === filterPriority);
    }
    
    // Filter by citizen submissions if current user is citizen and on "My Submissions"
    if (user && user.role === "citizen" && currentTab === "reports") {
      result = result.filter(c => c.reporter.name === user.name);
    }

    setFilteredComplaints(result);
  }, [searchTerm, filterCategory, filterStatus, filterPriority, complaints, user, currentTab]);

  const handleCreateReport = (e) => {
    e.preventDefault();
    if (!newReport.title || !newReport.description || !newReport.address) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const created = addComplaint({
      title: newReport.title,
      description: newReport.description,
      category: newReport.category,
      priority: newReport.priority,
      location: {
        lat: 37.7749 + (Math.random() - 0.5) * 0.04,
        lng: -122.4194 + (Math.random() - 0.5) * 0.04,
        address: newReport.address,
        district: "District " + Math.floor(1 + Math.random() * 10)
      },
      reporter: {
        name: user.name,
        email: user.email,
        avatar: user.avatar
      },
      images: [
        newReport.imageLink || "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=800&q=80"
      ]
    });

    setComplaints(getComplaints());
    setIsReportModalOpen(false);
    setNewReport({
      title: "",
      description: "",
      category: "Infrastructure",
      priority: "medium",
      address: "",
      imageLink: ""
    });
    toast.success(`Complaint created! CiviQ AI has classified it as ${created.aiAnalysis.class}.`);
  };

  // Mock auto image link generator to make it easy for testing
  const setMockReportImage = (categoryName) => {
    const images = {
      Infrastructure: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=800&q=80", // pothole
      Safety: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=800&q=80", // signal
      Sanitation: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80", // trash
      Utilities: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80" // lamp
    };
    setNewReport(prev => ({
      ...prev,
      category: categoryName,
      imageLink: images[categoryName] || images.Infrastructure
    }));
  };

  // KPI calculations
  const totalCount = complaints.length;
  const criticalCount = complaints.filter(c => c.priority === "critical").length;
  const inProgressCount = complaints.filter(c => c.status === "in_progress").length;
  const resolvedCount = complaints.filter(c => c.status === "resolved").length;

  // Chart Data: Category Distribution
  const categoryCounts = complaints.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  const doughnutData = {
    labels: Object.keys(categoryCounts),
    datasets: [
      {
        data: Object.values(categoryCounts),
        backgroundColor: [
          "#2563EB", // Infrastructure (blue)
          "#EF4444", // Safety (red)
          "#10B981", // Sanitation (green)
          "#F59E0B", // Utilities (orange)
          "#4F46E5"  // Traffic (indigo)
        ],
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  };

  // Chart Data: Weekly Trends (Simulated)
  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Reports Created",
        data: [14, 25, 18, 30, 22, 12, 9],
        backgroundColor: "#2563EB",
        borderRadius: 8
      },
      {
        label: "Issues Resolved",
        data: [10, 16, 22, 15, 28, 14, 11],
        backgroundColor: "#10B981",
        borderRadius: 8
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: isDark ? "#94A3B8" : "#64748B",
          font: { family: "Inter", weight: "500" }
        }
      }
    },
    scales: {
      y: {
        grid: { color: isDark ? "#222F43" : "#E2E8F0" },
        ticks: { color: isDark ? "#94A3B8" : "#64748B" }
      },
      x: {
        grid: { display: false },
        ticks: { color: isDark ? "#94A3B8" : "#64748B" }
      }
    }
  };

  // Quick Action: Triage the critical ones
  const handleAssignToSelf = (id) => {
    updateComplaint(id, {
      status: "in_progress",
      officer: {
        name: user.name,
        department: user.department || "Public Works Division",
        avatar: user.avatar
      },
      statusDescription: `Officer ${user.name} approved the AI triage and assigned the case to themselves.`
    });
    setComplaints(getComplaints());
    toast.success("Successfully assigned ticket to yourself!");
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-text-primary transition-colors duration-300">
      <Navbar />

      <div className="flex flex-1">
        {/* Sidebar Nav */}
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Dashboard Content Container */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 text-left">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-text-primary">
                {currentTab === "overview" && "Municipal Control Center"}
                {currentTab === "map" && "GIS Live Incident Map"}
                {currentTab === "analytics" && "Analytics & Performance"}
                {currentTab === "ai" && "AI Auto-Triage Queue"}
                {currentTab === "reports" && "My Submitted Issues"}
                {currentTab === "settings" && "System Settings"}
              </h1>
              <p className="text-sm text-text-secondary font-medium mt-1">
                {currentTab === "overview" && `Overview of active civic complaints in San Francisco.`}
                {currentTab === "map" && "Geographic breakdown of reports showing priority heat indicators."}
                {currentTab === "analytics" && "Performance summaries and weekly resolution graphs."}
                {currentTab === "ai" && "Pending AI diagnostics waiting for departmental confirmations."}
                {currentTab === "reports" && "History of complaints you have uploaded to CiviQ."}
                {currentTab === "settings" && "Manage CiviQ notifications, API integrations, and configurations."}
              </p>
            </div>

            {/* Create Report Button (Citizen Action) or Admin Action */}
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="rounded-2xl bg-primary text-white text-[15px] font-bold px-6 py-3 shadow-soft hover:bg-blue-700 btn-lift flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="h-5 w-5" />
              <span>Report New Issue</span>
            </button>
          </div>

          {/* TAB: OVERVIEW */}
          {currentTab === "overview" && (
            <div className="flex flex-col gap-8">
              
              {/* KPI Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Metric 1 */}
                <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex items-center justify-between hover:shadow-card transition-shadow">
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Total Reports</p>
                    <h3 className="text-3xl font-extrabold text-text-primary mt-1.5">{totalCount}</h3>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-blue-500/10 text-primary flex items-center justify-center">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex items-center justify-between hover:shadow-card transition-shadow">
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Critical Alerts</p>
                    <h3 className="text-3xl font-extrabold text-danger mt-1.5">{criticalCount}</h3>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-red-500/10 text-danger flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex items-center justify-between hover:shadow-card transition-shadow">
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">In Progress</p>
                    <h3 className="text-3xl font-extrabold text-warning mt-1.5">{inProgressCount}</h3>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-warning flex items-center justify-center">
                    <Clock className="h-6 w-6" />
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex items-center justify-between hover:shadow-card transition-shadow">
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Issues Resolved</p>
                    <h3 className="text-3xl font-extrabold text-success mt-1.5">{resolvedCount}</h3>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 text-success flex items-center justify-center">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                </div>

              </div>

              {/* Map Preview & AI recommendation Panel (Split) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Map Block */}
                <div className="lg:col-span-8 bg-surface border border-border p-6 rounded-3xl shadow-soft flex flex-col gap-4 min-h-[350px] text-left">
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-bold text-text-primary">Live GIS Locator</h3>
                    <button
                      onClick={() => setCurrentTab("map")}
                      className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Full Map View</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex-grow rounded-2xl overflow-hidden border border-border relative z-0 h-[280px]">
                    <MapContainer
                      center={[37.7749, -122.4194]}
                      zoom={12}
                      scrollWheelZoom={false}
                      className="h-full w-full"
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      {complaints.map((c) => (
                        <Marker
                          key={c.id}
                          position={[c.location.lat, c.location.lng]}
                          icon={createCustomPin(c.priority)}
                        >
                          <Popup>
                            <div className="font-sans text-left text-xs p-1">
                              <p className="font-bold text-text-primary">{c.title}</p>
                              <p className="text-[10px] text-text-secondary mt-1">{c.location.address}</p>
                              <button
                                onClick={() => navigate(`/complaint/${c.id}`)}
                                className="w-full mt-2 py-1 text-center bg-primary text-white text-[10px] font-bold rounded-lg cursor-pointer hover:bg-blue-600 block"
                              >
                                View Details
                              </button>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  </div>
                </div>

                {/* AI recommendation panel */}
                <div className="lg:col-span-4 bg-surface border border-border p-6 rounded-3xl shadow-soft flex flex-col gap-4 text-left">
                  <div className="flex items-center justify-between border-b border-border/50 pb-3">
                    <div className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-accent animate-pulse" />
                      <h3 className="text-base font-bold text-text-primary">AI Copilot Actions</h3>
                    </div>
                    <span className="text-[10px] font-bold text-accent bg-cyan-500/10 px-2 py-0.5 rounded-full uppercase">
                      Online
                    </span>
                  </div>

                  <div className="flex-grow flex flex-col gap-4 overflow-y-auto max-h-[280px] pr-1">
                    {complaints.filter(c => c.status === "reported" || c.priority === "critical").length === 0 ? (
                      <p className="text-xs text-text-secondary font-medium">All priority issues resolved or in-progress!</p>
                    ) : (
                      complaints
                        .filter(c => c.status === "reported" || c.priority === "critical")
                        .slice(0, 3)
                        .map((c) => (
                          <div
                            key={c.id}
                            className="p-3.5 rounded-2xl bg-bg-base border border-border flex flex-col gap-2 hover:border-primary/40 transition-colors"
                          >
                            <div className="flex justify-between items-start gap-2">
                              <span className="text-[10px] font-bold text-danger leading-none uppercase">Critical priority</span>
                              <span className="text-[9px] text-text-muted font-bold">{c.id}</span>
                            </div>
                            <h4 className="text-xs font-bold text-text-primary truncate">{c.title}</h4>
                            <p className="text-[10px] text-text-secondary leading-normal line-clamp-2">{c.description}</p>
                            
                            {user && user.role === "officer" && !c.officer && (
                              <button
                                onClick={() => handleAssignToSelf(c.id)}
                                className="w-full mt-1.5 py-1.5 bg-primary text-white text-[10px] font-bold rounded-xl cursor-pointer hover:bg-blue-600 btn-lift flex items-center justify-center gap-1.5"
                              >
                                <UserCheck className="h-3 w-3" />
                                <span>Assign to Myself</span>
                              </button>
                            )}
                            <Link
                              to={`/complaint/${c.id}`}
                              className="w-full text-center py-1.5 rounded-xl border border-border bg-surface text-text-secondary hover:text-text-primary text-[10px] font-bold"
                            >
                              Inspect Ticket
                            </Link>
                          </div>
                        ))
                    )}
                  </div>
                </div>

              </div>

              {/* Filtering Controls & Recent Complaints Table */}
              <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft text-left">
                
                {/* Title and Search */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6 border-b border-border/50 pb-5">
                  <h3 className="text-lg font-bold text-text-primary">Recent Incident Log</h3>
                  
                  {/* Search and Filters buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    {/* Search Field */}
                    <div className="relative">
                      <Search className="absolute left-3.5 top-2.5 h-4.5 w-4.5 text-text-muted" />
                      <input
                        type="text"
                        placeholder="Search ID, title, keyword..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="h-10 pl-10 pr-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none transition-all focus:bg-surface focus:border-primary focus:ring-4 focus:ring-primary/5 min-w-[200px]"
                      />
                    </div>

                    {/* Filter Indicators (Category) */}
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="h-10 px-3 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none transition-all"
                    >
                      <option value="all">All Categories</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Safety">Safety</option>
                      <option value="Sanitation">Sanitation</option>
                      <option value="Utilities">Utilities</option>
                    </select>

                    {/* Filter Indicators (Priority) */}
                    <select
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                      className="h-10 px-3 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none transition-all"
                    >
                      <option value="all">All Priorities</option>
                      <option value="critical">Critical</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto select-none">
                  {filteredComplaints.length === 0 ? (
                    <div className="py-12 text-center text-text-muted flex flex-col items-center">
                      <AlertCircle className="h-12 w-12 text-text-muted mb-4" />
                      <h4 className="text-sm font-bold text-text-primary">No complaints match filters</h4>
                      <p className="text-xs mt-1">Try resetting the priority or category filters.</p>
                    </div>
                  ) : (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border/80 text-xs font-bold uppercase tracking-wider text-text-secondary text-left">
                          <th className="pb-3 pr-4">Ticket ID</th>
                          <th className="pb-3 pr-4">Issue Details</th>
                          <th className="pb-3 pr-4">Category</th>
                          <th className="pb-3 pr-4">Priority</th>
                          <th className="pb-3 pr-4">Status</th>
                          <th className="pb-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/50">
                        {filteredComplaints.map((c) => {
                          const statusColors = {
                            reported: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
                            triaged: "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400",
                            in_progress: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
                            resolved: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                          };

                          const priorityColors = {
                            critical: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400",
                            high: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400",
                            medium: "bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300",
                            low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                          };

                          return (
                            <tr key={c.id} className="group hover:bg-hover-bg/30 transition-colors">
                              <td className="py-4 pr-4 font-bold text-text-primary text-xs">{c.id}</td>
                              <td className="py-4 pr-4 max-w-xs md:max-w-md">
                                <div className="font-bold text-text-primary truncate">{c.title}</div>
                                <div className="text-xs text-text-secondary truncate mt-0.5">{c.location.address}</div>
                              </td>
                              <td className="py-4 pr-4">
                                <span className="text-[10px] font-bold text-text-secondary bg-hover-bg border border-border px-2.5 py-1 rounded-full uppercase">
                                  {c.category}
                                </span>
                              </td>
                              <td className="py-4 pr-4">
                                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${priorityColors[c.priority] || "bg-slate-100"}`}>
                                  {c.priority}
                                </span>
                              </td>
                              <td className="py-4 pr-4">
                                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${statusColors[c.status] || "bg-slate-100"}`}>
                                  {c.status.replace("_", " ")}
                                </span>
                              </td>
                              <td className="py-4 text-right">
                                <button
                                  onClick={() => navigate(`/complaint/${c.id}`)}
                                  className="p-1.5 rounded-xl border border-border hover:border-primary bg-surface hover:text-primary transition-all cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold"
                                >
                                  <span>Details</span>
                                  <ChevronRight className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* TAB: MAP VIEW (FULLSCREEN) */}
          {currentTab === "map" && (
            <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft h-[600px] text-left flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/50 pb-4">
                <h3 className="text-base font-bold text-text-primary">Interactive City Grid Locator</h3>
                
                {/* Active Filters */}
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="h-9 px-3 rounded-xl border border-border bg-bg-base text-xs font-semibold outline-none"
                  >
                    <option value="all">All Priorities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>

                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="h-9 px-3 rounded-xl border border-border bg-bg-base text-xs font-semibold outline-none"
                  >
                    <option value="all">All Categories</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Safety">Safety</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Utilities">Utilities</option>
                  </select>
                </div>
              </div>

              {/* Map */}
              <div className="flex-grow rounded-2xl overflow-hidden border border-border relative z-0">
                <MapContainer
                  center={[37.7749, -122.4194]}
                  zoom={13}
                  scrollWheelZoom={true}
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {filteredComplaints.map((c) => (
                    <Marker
                      key={c.id}
                      position={[c.location.lat, c.location.lng]}
                      icon={createCustomPin(c.priority)}
                    >
                      <Popup>
                        <div className="font-sans text-left text-xs p-1 min-w-[150px]">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[9px] font-bold text-danger uppercase">{c.priority}</span>
                            <span className="text-[9px] text-text-muted font-bold">{c.id}</span>
                          </div>
                          <p className="font-bold text-text-primary truncate">{c.title}</p>
                          <p className="text-[10px] text-text-secondary mt-1 line-clamp-2">{c.description}</p>
                          <button
                            onClick={() => navigate(`/complaint/${c.id}`)}
                            className="w-full mt-3 py-1.5 text-center bg-primary text-white text-[10px] font-bold rounded-xl cursor-pointer hover:bg-blue-600 block"
                          >
                            Inspect Details
                          </button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          )}

          {/* TAB: ANALYTICS */}
          {currentTab === "analytics" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
              
              {/* Detailed Metrics Panel */}
              <div className="lg:col-span-8 bg-surface border border-border p-6 rounded-3xl shadow-soft h-[420px] flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-text-primary">Weekly Incident Resolution Rates</h3>
                  <p className="text-xs text-text-secondary mt-0.5 font-medium">Comparison between created and resolved complaints.</p>
                </div>
                <div className="flex-grow h-72 mt-4 relative">
                  <Bar data={barData} options={chartOptions} />
                </div>
              </div>

              {/* Category Doughnut Panel */}
              <div className="lg:col-span-4 bg-surface border border-border p-6 rounded-3xl shadow-soft h-[420px] flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-text-primary">Category Split</h3>
                  <p className="text-xs text-text-secondary mt-0.5 font-medium">Incident share by category division.</p>
                </div>
                <div className="flex-grow h-60 mt-6 relative flex items-center justify-center">
                  <Doughnut data={doughnutData} options={{ ...chartOptions, scales: undefined }} />
                </div>
              </div>

            </div>
          )}

          {/* TAB: AI INSIGHTS */}
          {currentTab === "ai" && (
            <div className="flex flex-col gap-6 text-left">
              
              {/* Top Summary Banner */}
              <div className="p-6 rounded-3xl border border-primary/20 bg-primary/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <Sparkles className="h-5 w-5" />
                    <span>Active Copilot Engines Online</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1 font-medium leading-relaxed max-w-2xl">
                    CiviQ's core AI reads report descriptions and photographs to auto-assign priority scores, classify categories, and generate auto-replies. Below are the currently triaged tickets.
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-surface border border-border px-4 py-2 rounded-2xl shadow-sm text-xs font-bold text-text-primary">
                  <FolderSync className="h-4 w-4 text-accent" />
                  <span>Model v4.2 Stable</span>
                </div>
              </div>

              {/* List of Pending AI Triages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {complaints.map((c) => (
                  <div
                    key={c.id}
                    className="bg-surface border border-border p-6 rounded-3xl shadow-soft flex flex-col gap-4 hover:shadow-card transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase">
                          {c.category}
                        </span>
                        <span className="text-[10px] font-extrabold text-accent bg-cyan-500/10 px-2.5 py-1 rounded-full uppercase">
                          AI Accuracy: {c.aiAnalysis.confidence * 100}%
                        </span>
                      </div>
                      <span className="text-xs font-bold text-text-muted">{c.id}</span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-text-primary truncate">{c.title}</h4>
                      <p className="text-xs text-text-secondary leading-relaxed font-medium mt-1 line-clamp-3">{c.description}</p>
                    </div>

                    <div className="bg-bg-base/60 border border-border rounded-2xl p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-text-secondary flex items-center gap-1.5">
                          <Building className="h-3.5 w-3.5 text-primary" />
                          Department
                        </span>
                        <span className="font-bold text-text-primary">{c.aiAnalysis.suggestedDepartment}</span>
                      </div>

                      <div className="flex items-center justify-between text-xs border-t border-border/40 pt-2 mt-1">
                        <span className="font-bold text-text-secondary flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5 text-warning" />
                          Risk Score
                        </span>
                        <span className="font-bold text-text-primary">{c.aiAnalysis.urgencyRating}/100</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      {user && user.role === "officer" && !c.officer && (
                        <button
                          onClick={() => handleAssignToSelf(c.id)}
                          className="flex-1 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-blue-700 btn-lift cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <UserCheck className="h-4 w-4" />
                          Approve Triage
                        </button>
                      )}
                      <Link
                        to={`/complaint/${c.id}`}
                        className="flex-1 text-center py-2.5 rounded-xl border border-border text-text-secondary hover:text-text-primary text-xs font-bold hover:bg-hover-bg"
                      >
                        Inspect Details
                      </Link>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB: REPORTS */}
          {currentTab === "reports" && (
            <div className="bg-surface border border-border p-6 rounded-3xl shadow-soft text-left">
              <h3 className="text-base font-bold text-text-primary mb-6">Submissions by {user?.name}</h3>
              
              <div className="overflow-x-auto">
                {filteredComplaints.length === 0 ? (
                  <div className="py-12 text-center text-text-muted flex flex-col items-center">
                    <Camera className="h-12 w-12 text-text-muted mb-4 animate-pulse" />
                    <h4 className="text-sm font-bold text-text-primary">No complaints submitted by you</h4>
                    <p className="text-xs mt-1">Submit a complaint via the <strong>Report New Issue</strong> button above.</p>
                  </div>
                ) : (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/80 text-xs font-bold uppercase tracking-wider text-text-secondary text-left">
                        <th className="pb-3 pr-4">Ticket ID</th>
                        <th className="pb-3 pr-4">Issue Details</th>
                        <th className="pb-3 pr-4">Category</th>
                        <th className="pb-3 pr-4">Priority</th>
                        <th className="pb-3 pr-4">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {filteredComplaints.map((c) => (
                        <tr key={c.id} className="group hover:bg-hover-bg/30 transition-colors">
                          <td className="py-4 pr-4 font-bold text-text-primary text-xs">{c.id}</td>
                          <td className="py-4 pr-4 max-w-xs md:max-w-md">
                            <div className="font-bold text-text-primary truncate">{c.title}</div>
                            <div className="text-xs text-text-secondary truncate mt-0.5">{c.location.address}</div>
                          </td>
                          <td className="py-4 pr-4">
                            <span className="text-[10px] font-bold text-text-secondary bg-hover-bg border border-border px-2.5 py-1 rounded-full uppercase">
                              {c.category}
                            </span>
                          </td>
                          <td className="py-4 pr-4 text-xs font-bold uppercase">{c.priority}</td>
                          <td className="py-4 pr-4">
                            <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
                              {c.status.replace("_", " ")}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <button
                              onClick={() => navigate(`/complaint/${c.id}`)}
                              className="p-1.5 rounded-xl border border-border hover:border-primary bg-surface hover:text-primary transition-all cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold"
                            >
                              <span>Inspect Details</span>
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: SETTINGS */}
          {currentTab === "settings" && (
            <div className="bg-surface border border-border p-8 rounded-[28px] shadow-soft max-w-2xl mx-auto text-left flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-bold text-text-primary">Platform System Preferences</h3>
                <p className="text-xs text-text-secondary font-medium mt-0.5">Manage dashboard layouts and webhook integrations.</p>
              </div>

              <div className="flex flex-col gap-4 border-t border-border pt-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-bg-base/60 border border-border">
                  <div>
                    <h4 className="text-xs font-bold text-text-primary">E-mail Notifications</h4>
                    <p className="text-[10px] text-text-secondary mt-0.5">Alert citizen when AI completes initial scan and routes department.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-5 w-5 border border-border rounded-md text-primary accent-primary" />
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-bg-base/60 border border-border">
                  <div>
                    <h4 className="text-xs font-bold text-text-primary">Officer Dispatch SMS Webhooks</h4>
                    <p className="text-[10px] text-text-secondary mt-0.5">Send instant SMS notifications to supervisor on high priority cases.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-5 w-5 border border-border rounded-md text-primary accent-primary" />
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-bg-base/60 border border-border">
                  <div>
                    <h4 className="text-xs font-bold text-text-primary">GIS Map Dark Layers</h4>
                    <p className="text-[10px] text-text-secondary mt-0.5">Toggle dark map styling tiles in Leaflet widgets.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-5 w-5 border border-border rounded-md text-primary accent-primary" />
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* REPORT ISSUE FORM MODAL */}
      <AnimatePresence>
        {isReportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-surface border border-border p-8 rounded-[28px] shadow-premium max-w-lg w-full text-left flex flex-col gap-6"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold text-text-primary">Report a Civic Complaint</h3>
                </div>
                <button
                  onClick={() => setIsReportModalOpen(false)}
                  className="p-1 rounded-lg border border-border text-text-secondary hover:text-text-primary cursor-pointer hover:bg-hover-bg"
                >
                  ✕
                </button>
              </div>

              {/* Form fields */}
              <form onSubmit={handleCreateReport} className="flex flex-col gap-4">
                
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-secondary">Short Summary *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Large pothole on Mission street"
                    value={newReport.title}
                    onChange={(e) => setNewReport(prev => ({ ...prev, title: e.target.value }))}
                    className="h-11 px-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none focus:bg-surface focus:border-primary"
                  />
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-secondary">Full Details / Hazard *</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Describe size, risks, timing, etc."
                    value={newReport.description}
                    onChange={(e) => setNewReport(prev => ({ ...prev, description: e.target.value }))}
                    className="p-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none focus:bg-surface focus:border-primary resize-none"
                  />
                </div>

                {/* Categories preset selector */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-secondary">Incident Category & Mock Image</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Infrastructure", "Safety", "Sanitation", "Utilities"].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setMockReportImage(cat)}
                        className={`py-2 rounded-xl text-[10px] font-bold border transition-colors cursor-pointer ${
                          newReport.category === cat
                            ? "bg-primary border-primary text-white"
                            : "bg-bg-base/40 border-border text-text-secondary hover:text-text-primary hover:bg-hover-bg"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-secondary">Exact Location / Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 850 Mission St, San Francisco, CA"
                    value={newReport.address}
                    onChange={(e) => setNewReport(prev => ({ ...prev, address: e.target.value }))}
                    className="h-11 px-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none focus:bg-surface focus:border-primary"
                  />
                </div>

                {/* Priority Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-secondary">Assigned Severity</label>
                  <select
                    value={newReport.priority}
                    onChange={(e) => setNewReport(prev => ({ ...prev, priority: e.target.value }))}
                    className="h-11 px-4 rounded-xl border border-border bg-bg-base/40 text-xs font-semibold outline-none"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                    <option value="critical">Critical (Emergency Dispatch)</option>
                  </select>
                </div>

                {/* Submit button */}
                <div className="flex gap-4 border-t border-border pt-6 mt-2">
                  <button
                    type="button"
                    onClick={() => setIsReportModalOpen(false)}
                    className="flex-1 py-3 rounded-xl border border-border hover:bg-hover-bg text-xs font-bold text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-primary text-white text-xs font-bold shadow-soft hover:bg-blue-700 btn-lift flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Run AI Triage & Save</span>
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
