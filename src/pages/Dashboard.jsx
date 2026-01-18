import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import RiskDonut from "../components/RiskDonut";
import RiskTable from "../components/RiskTable";
import { getSummary, getRisks } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [risks, setRisks] = useState([]);
  const [donutData, setDonutData] = useState([]);

  useEffect(() => {
    async function load() {
      const summaryRes = await getSummary();
      setSummary(summaryRes);

      const donut = [
        { name: "CRITICAL", value: summaryRes.critical_risks ?? 0 },
        { name: "HIGH", value: summaryRes.high_risks ?? 0 },
        { name: "MEDIUM", value: summaryRes.medium_risks ?? 0 },
        { name: "LOW", value: summaryRes.low_risks ?? 0 },
      ];
      setDonutData(donut);

      const risksRes = await getRisks(2);
      setRisks(Array.isArray(risksRes) ? risksRes : []);
    }

    load();
  }, []);

  const handleDonutSelect = (severity) => {
    navigate(`/risks?severity=${severity}`);
  };

  return (
    <div>
      <h1 className="text-4xl text-white font-bold">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6 mt-10">
        <StatCard title="Total Assets" value={summary?.total_assets ?? "-"} />
        <StatCard title="Public Assets" value={summary?.public_assets ?? "-"} />
        <StatCard title="High Risks" value={summary?.high_risks ?? "-"} />
        <StatCard title="Risk Score" value={summary?.risk_score ?? "-"} />
      </div>

      <div className="mt-10">
        <RiskDonut data={donutData} onSelectSeverity={handleDonutSelect} />
      </div>

      <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">Risk Findings</h3>
        <RiskTable risks={risks} />
      </div>
    </div>
  );
}
