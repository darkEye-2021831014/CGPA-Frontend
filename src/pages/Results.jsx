import { useState } from "react";
import { api } from "../services/api";
import { pdfGenerator } from "../utils/pdfGenerator";

export default function Results() {
  const [results, setResults] = useState([]);

  const generate = async () => {
    const data = await api.generateResults();
    setResults(Array.isArray(data) ? data : []);
  };

  const clearAll = async () => {
    if (!confirm("Clear all results?")) return;

    await api.clearResults();
    setResults([]);
  };

  const downloadPDF = () => {
    pdfGenerator(results);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-10">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-cyan-500 mb-10">
          Student Result Dashboard
        </h1>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mb-8 flex-wrap">
          <button
            onClick={generate}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg shadow"
          >
            Generate Results
          </button>

          <button
            onClick={downloadPDF}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow"
          >
            Download PDF
          </button>

          <button
            onClick={clearAll}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow"
          >
            Clear All
          </button>
        </div>

        {/* Results Table */}
        <div className="bg-white shadow-xl rounded-xl overflow-hidden border">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-700 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 border">Rank</th>
                <th className="px-4 py-3 border">Reg Number</th>
                <th className="px-4 py-3 border">Name</th>
                <th className="px-4 py-3 border text-center">CGPA</th>
                <th className="px-4 py-3 border text-center">Grade</th>
                <th className="px-4 py-3 border text-center">Total Credit</th>
              </tr>
            </thead>

            <tbody>
              {results.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-gray-400">
                    No results generated yet
                  </td>
                </tr>
              )}

              {results.map((r) => (
                <tr key={r.reg} className="hover:bg-cyan-50 transition">
                  <td className="px-4 py-3 border text-center font-semibold">
                    {r.rank}
                  </td>

                  <td className="px-4 py-3 border">{r.reg}</td>

                  <td className="px-4 py-3 border">{r.name}</td>

                  <td className="px-4 py-3 border text-center">
                    {Number(r.cg).toFixed(2)}
                  </td>

                  <td className="px-4 py-3 border text-center">{r.letter}</td>

                  <td className="px-4 py-3 border text-center">{r.credit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
