import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  BarChart3,
  BrainCircuit,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  FileText,
  User
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Sidebar = ({ currentTab, setCurrentTab }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const loggedUser = JSON.parse(localStorage.getItem("civiq-user") || '{"name":"Citizen User","role":"citizen","avatar":""}');

  const menuItems = [
    { id: "overview", name: "Overview", icon: LayoutDashboard },
    { id: "map", name: "GIS Map View", icon: Map },
    { id: "analytics", name: "Analytics & Trends", icon: BarChart3 },
    { id: "ai", name: "AI Insights & Triage", icon: BrainCircuit },
    { id: "reports", name: "My Submissions", icon: FileText, citizenOnly: true },
    { id: "settings", name: "System Settings", icon: Settings },
  ];

  const filteredMenuItems = menuItems.filter(item => {
    if (item.citizenOnly && loggedUser.role !== "citizen") {
      return false;
    }
    return true;
  });

  return (
    <aside
      className={`relative h-[calc(100vh-80px)] border-r border-border bg-surface transition-all duration-300 flex flex-col justify-between select-none ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Menu Options */}
      <div className="py-6 flex flex-col gap-2">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex items-center gap-4 px-4 py-3 mx-3 rounded-xl font-medium text-sm transition-all cursor-pointer ${
                isActive
                  ? "bg-primary text-white shadow-soft"
                  : "text-text-secondary hover:text-text-primary hover:bg-hover-bg"
              }`}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </button>
          );
        })}
      </div>

      {/* User Information Profile Card & Collapse Button */}
      <div className="border-t border-border p-4">
        {/* Profile Card */}
        <div className="flex items-center gap-3 mb-4 overflow-hidden">
          <img
            src={loggedUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
            alt={loggedUser.name}
            className="h-10 w-10 rounded-xl object-cover flex-shrink-0 border border-border"
          />
          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-text-primary truncate">{loggedUser.name}</span>
              <span className="text-[10px] text-text-muted capitalize truncate">{loggedUser.role}</span>
            </div>
          )}
        </div>

        {/* Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center py-2.5 rounded-xl border border-border text-text-secondary hover:text-text-primary hover:bg-hover-bg cursor-pointer transition-colors"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : (
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ChevronLeft className="h-4 w-4" />
              <span>Collapse Menu</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
