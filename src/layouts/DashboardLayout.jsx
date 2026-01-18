import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen w-screen bg-slate-950 text-white flex overflow-x-hidden">
      {/* Sidebar */}
      <aside className="w-64 shrink-0">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen px-10 py-8 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="w-full max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
