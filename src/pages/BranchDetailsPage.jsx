import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBranchById } from "../services/branchService";
import { getLeavesByBranchId } from "../services/leafService";

const BranchDetailsPage = () => {
  const { branchId } = useParams();
  const navigate = useNavigate();
  const [branch, setBranch] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBranchData = async () => {
      try {
        const [branchRes, leavesRes] = await Promise.all([
          getBranchById(branchId),
          getLeavesByBranchId(branchId),
        ]);
        setBranch(branchRes.data);
        setLeaves(leavesRes.data);
      } catch (err) {
        console.error("Failed to fetch branch data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (branchId) fetchBranchData();
  }, [branchId]);

  const handleStartLearning = () => {
    navigate(`/branches/${branchId}/leaves`);
  };

  if (loading) return <p className="p-4">Loading branch...</p>;
  if (!branch) return <p className="p-4">Branch not found.</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">{branch.title}</h1>
      <p className="text-gray-700">{branch.description}</p>

      <div className="text-sm text-gray-500">
        Total leaves: {leaves.length}
      </div>

      <button
        onClick={handleStartLearning}
        className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Start Learning
      </button>

      {leaves.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Included Leaves</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-800">
            {leaves.map((leaf) => (
              <li key={leaf.id}>{leaf.text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default BranchDetailsPage;
