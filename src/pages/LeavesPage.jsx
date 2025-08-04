import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getBranchById } from "../services/branchService";
import { getLeavesByBranchId } from "../services/leafService";
import { getUserProgress } from "../services/progressService";
import { AuthContext } from "../features/auth/AuthContext";

const LeavesPage = () => {
  const { branchId } = useParams();
  const { user } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);
  const [branch, setBranch] = useState(null);
  const [completedLeafIds, setCompletedLeafIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const completedCount = completedLeafIds.length;
  const totalCount = leaves.length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const isCompleted = progressPercent === 100;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [branchRes, leavesRes] = await Promise.all([
          getBranchById(branchId),
          getLeavesByBranchId(branchId),
        ]);

        setBranch(branchRes.data);
        setLeaves(leavesRes.data);

        const progressRes = await getUserProgress(user.id, branchId);
        setCompletedLeafIds(progressRes.data.completedLeafIds || []);
      } catch (err) {
        console.error("Failed to fetch data or progress:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id && branchId) fetchData();
  }, [user, branchId]);

  if (loading) return <p className="p-4">Loading leaves...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{branch?.title} - Leaves</h1>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-700 mb-1">
          <span>
            Progress: {progressPercent}% ({completedCount} of {totalCount})
          </span>
          {isCompleted && (
            <span className="text-blue-600 font-semibold">COMPLETED</span>
          )}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-3 transition-all duration-300 ${
              isCompleted ? "bg-blue-600" : "bg-green-500"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {leaves.length === 0 ? (
        <p>No leaves found for this branch.</p>
      ) : (
        <div className="space-y-6">
          {leaves.map((leaf) => (
            <div
              key={leaf.id}
              className="border rounded-xl p-4 shadow bg-white space-y-2"
            >
              <video
                src={leaf.videoUrl}
                controls
                className="w-full max-h-96 rounded"
              />
              <p className="text-gray-700">{leaf.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeavesPage;
