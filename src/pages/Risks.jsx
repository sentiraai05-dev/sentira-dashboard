import { useEffect, useState } from "react";
import { getRisks } from "../services/api";
import { useSearchParams } from "react-router-dom";

export default function Risks() {
  const [searchParams] = useSearchParams();
  const urlSeverity = searchParams.get("severity");

  const [risks, setRisks] = useState([]);
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [selectedRisk, setSelectedRisk] = useState(null);

  useEffect(() => {
    if (urlSeverity) setSeverityFilter(urlSeverity);
  }, [urlSeverity]);

  useEffect(() => {
    getRisks(2).then((data) => setRisks(Array.isArray(data) ? data : []));
  }, []);

  const filtered =
    severityFilter === "ALL"
      ? risks
      : risks.filter((r) => r.severity === severityFilter);

  const counts = {
    CRITICAL: risks.filter((r) => r.severity === "CRITICAL").length,
    HIGH: risks.filter((r) => r.severity === "HIGH").length,
    MEDIUM: risks.filter((r) => r.severity === "MEDIUM").length,
    LOW: risks.filter((r) => r.severity === "LOW").length,
  };

  return (
    <div>
      <h1 className="text-4xl text-white font-bold">Risks</h1>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setSeverityFilter("ALL")}
          className="px-4 py-2 rounded bg-slate-700 text-white"
        >
          Total: {risks.length}
        </button>
        <button
          onClick={() => setSeverityFilter("CRITICAL")}
          className="px-4 py-2 rounded bg-red-700 text-white"
        >
          Critical: {counts.CRITICAL}
        </button>
        <button
          onClick={() => setSeverityFilter("HIGH")}
          className="px-4 py-2 rounded bg-orange-600 text-white"
        >
          High: {counts.HIGH}
        </button>
        <button
          onClick={() => setSeverityFilter("MEDIUM")}
          className="px-4 py-2 rounded bg-yellow-500 text-black"
        >
          Medium: {counts.MEDIUM}
        </button>
        <button
          onClick={() => setSeverityFilter("LOW")}
          className="px-4 py-2 rounded bg-green-600 text-white"
        >
          Low: {counts.LOW}
        </button>
      </div>

      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <table className="w-full text-slate-200">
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
            {filtered.map((r) => (
              <tr
                key={r.id || r.cve}
                onClick={() => setSelectedRisk(r)}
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
      </div>

      {selectedRisk && (
        <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Selected Risk Details</h3>
          <div className="grid grid-cols-2 gap-4 text-slate-200">
            <div>
              <p className="text-slate-400 text-sm">CVE</p>
              <p>{selectedRisk.cve}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Severity</p>
              <p>{selectedRisk.severity}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Instance</p>
              <p>{selectedRisk.instance || selectedRisk.instance_id}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Public</p>
              <p>{selectedRisk.public ? "Yes" : "No"}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Risk Score</p>
              <p>{selectedRisk.risk_score}</p>
            </div>
          </div>

          <button
            onClick={() => setSelectedRisk(null)}
            className="mt-6 text-cyan-400 hover:underline"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
