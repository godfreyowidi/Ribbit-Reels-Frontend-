import { useEffect, useState } from "react";
import axios from "axios";

const BranchesPage = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get("/api/branches");
        setBranches(res.data.data);
      } catch (err) {
        console.error("Error loading branches:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  if (loading) return <div className="p-4">Loading branches...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Explore Branches</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="bg-white rounded-xl shadow p-4 border hover:bg-gray-50 transition"
          >
            <h2 className="text-xl font-semibold">{branch.title}</h2>
            <p className="text-gray-700">{branch.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BranchesPage;
