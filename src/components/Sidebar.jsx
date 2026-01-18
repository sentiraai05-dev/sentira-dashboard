import { NavLink } from "react-router-dom";
import { LayoutDashboard, Server, AlertTriangle, Scan, Settings } from "lucide-react";

const linkClass =
  "flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition";

const activeClass = "bg-slate-800 text-white";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-slate-950 border-r border-slate-800 p-5">
      <div className="mb-10">
        <h1 className="text-white text-2xl font-bold">SentiraAI</h1>
        <p className="text-slate-400 text-sm">Cloud Risk Intelligence</p>
      </div>

      <nav className="flex flex-col gap-2">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <NavLink
          to="/assets"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <Server size={18} /> Assets
        </NavLink>

        <NavLink
          to="/risks"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <AlertTriangle size={18} /> Risks
        </NavLink>

        <NavLink
          to="/scans"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <Scan size={18} /> Scans
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <Settings size={18} /> Settings
        </NavLink>
      </nav>
    </div>
  );
}
