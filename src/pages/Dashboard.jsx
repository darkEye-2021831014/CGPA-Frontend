import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);

  const [regColIndex, setRegColIndex] = useState("");
  const [nameIndex, setNameIndex] = useState("");
  const [cgIndex, setCgIndex] = useState("");
  const [gradeIndex, setGradeIndex] = useState("");
  const [marksIndex, setMarksIndex] = useState("");
  const [creditColIndex, setCreditColIndex] = useState("");

  const [credit, setCredit] = useState("");
  const [loading, setLoading] = useState(false);

  // Helper to allow only integers (positive or negative)
  const handleIntegerInput = (setter) => (e) => {
    const value = e.target.value;
    if (value === "" || /^-?\d+$/.test(value)) {
      setter(value);
    }
  };

  const handleSubmit = async () => {
    if (!file || regColIndex === "") {
      alert("Please select PDF and provide registration column index");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("pdf", file);
      formData.append("regNumber", parseInt(regColIndex, 10));
      formData.append("name", parseInt(nameIndex || -1, 10));
      formData.append("cg", parseInt(cgIndex || -1, 10));
      formData.append("letterGrade", parseInt(gradeIndex || -1, 10));
      formData.append("marks", parseInt(marksIndex || -1, 10));
      formData.append("creditCol", parseInt(creditColIndex || -1, 10));
      formData.append("credit", parseFloat(credit));

      const response = await api.submitResults(formData);
      console.log("Backend response:", response);
      alert("PDF processed successfully!");
      setFile(null);
    } catch (err) {
      console.error(err);
      alert("Failed to process PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-black flex items-center justify-center px-6">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-10 w-full max-w-6xl space-y-6">
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/results")}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Generate Results
          </button>
        </div>

        <h2 className="text-3xl text-white font-semibold text-center">
          Upload Result PDF
        </h2>

        {/* File Selector */}
        <label className="flex items-center justify-center border-2 border-dashed border-white/40 rounded-xl py-10 cursor-pointer hover:bg-white/10 transition">
          <span className="text-white/70">
            {file ? file.name : "Click to Select PDF"}
          </span>

          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* Credit */}
        <input
          type="number"
          step="0.01"
          placeholder="Course Credit"
          className="w-full px-4 py-3 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
          value={credit}
          onChange={(e) => setCredit(e.target.value)}
        />

        {/* Column Index Inputs in One Row */}
        <div className="grid grid-cols-6 gap-4">
          <input
            type="text"
            placeholder="Reg Index"
            className="px-3 py-2 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={regColIndex}
            onChange={handleIntegerInput(setRegColIndex)}
          />

          <input
            type="text"
            placeholder="Name Index"
            className="px-3 py-2 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={nameIndex}
            onChange={handleIntegerInput(setNameIndex)}
          />

          <input
            type="text"
            placeholder="CG Index"
            className="px-3 py-2 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={cgIndex}
            onChange={handleIntegerInput(setCgIndex)}
          />

          <input
            type="text"
            placeholder="Grade Index"
            className="px-3 py-2 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={gradeIndex}
            onChange={handleIntegerInput(setGradeIndex)}
          />

          <input
            type="text"
            placeholder="Marks Index"
            className="px-3 py-2 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={marksIndex}
            onChange={handleIntegerInput(setMarksIndex)}
          />

          <input
            type="text"
            placeholder="Credit Column Index"
            className="px-3 py-2 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={creditColIndex}
            onChange={handleIntegerInput(setCreditColIndex)}
          />
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold hover:scale-[1.02] transition"
        >
          {loading ? "Processing..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
