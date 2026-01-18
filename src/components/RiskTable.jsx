export default function RiskTable({ risks = [], onSelect }) {
  if (!Array.isArray(risks) || risks.length === 0) {
    return <div className="text-slate-400">No risks found</div>;
  }

  return (
    <table className="w-full text-sm text-slate-200">
      <thead>
        <tr className="border-b border-slate-700 text-slate-300">
          <th className="text-left py-2">CVE</th>
          <th className="text-left py-2">Severity</th>
          <th className="text-left py-2">Instance</th>
          <th className="text-left py-2">Public</th>
          <th className="text-left py-2">Score</th>
        </tr>
      </thead>

      <tbody>
        {risks.map((r) => (
          <tr
            key={r.id || r.cve}
            onClick={() => onSelect?.(r)}
            className="cursor-pointer hover:bg-slate-800"
          >
            <td className="py-2">{r.cve}</td>
            <td className="py-2">{r.severity}</td>
            <td className="py-2">{r.instance || r.instance_id}</td>
            <td className="py-2">{r.public ? "Public" : "Private"}</td>
            <td className="py-2">{r.risk_score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
