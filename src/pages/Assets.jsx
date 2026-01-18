import { useEffect, useState } from "react";
import { getAssets } from "../services/api";

export default function Assets() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    getAssets().then((data) => setAssets(Array.isArray(data) ? data : []));
  }, []);

  return (
    <div>
      <h1 className="text-4xl text-white font-bold">Assets</h1>

      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <table className="w-full text-slate-200">
          <thead>
            <tr className="border-b border-slate-700 text-slate-300">
              <th className="text-left py-2">ID</th>
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Public</th>
              <th className="text-left py-2">Region</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((a) => (
              <tr key={a.id} className="border-b border-slate-800">
                <td className="py-2">{a.id}</td>
                <td className="py-2">{a.name}</td>
                <td className="py-2">{a.public ? "Public" : "Private"}</td>
                <td className="py-2">{a.region || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
