import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = {
  CRITICAL: "#b91c1c",
  HIGH: "#f97316",
  MEDIUM: "#eab308",
  LOW: "#22c55e",
};

export default function RiskDonut({ data = [], onSelectSeverity }) {
  if (!Array.isArray(data) || data.length === 0) {
    return <div className="text-slate-400">No risk data available</div>;
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[320px]">
      <h3 className="text-white font-semibold mb-4">Risk Severity</h3>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={70}
            outerRadius={110}
            onClick={(entry) => {
              if (onSelectSeverity) onSelectSeverity(entry.name);
            }}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] || "#64748b"} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
