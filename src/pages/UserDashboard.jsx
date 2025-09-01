import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../features/auth/AuthContext";
import { getAssignmentsByUser } from "../services/assignmentService";
import api from "../services/api";

const UserDashboard = () => {
  const { userId } = useContext(AuthContext);
  const [assigned, setAssigned] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [incomplete, setIncomplete] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openBranchId, setOpenBranchId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) { setLoading(false); return; }

    const fetchAssigned = async () => {
      try {
        const res = await getAssignmentsByUser(userId);
        console.log("🔑 user in dashboard:", res.data);
        setAssigned(res.data ?? []);
      } catch (err) {
        console.error("❌ Error fetching assigned branches:", err);
        setAssigned([]);
      }
    };

    const fetchCompleted = async () => {
      try {
        const res = await api.get(`/UserLearningProgress/completed?userId=${userId}`);
        return res.data?.data ?? [];
      } catch (err) {
        console.error("❌ Error fetching completed branches:", err);
        return [];
      }
    };

    const fetchAllBranches = async () => {
      try {
        const res = await api.get(`/branch`);
        return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      } catch (err) {
        console.error("❌ Error fetching all branches:", err);
        return [];
      }
    };

    const fetchOverview = async () => {
      setLoading(true);
      try {
        await fetchAssigned();

        const [completedBranches, allBranches] = await Promise.all([
          fetchCompleted(),
          fetchAllBranches(),
        ]);

        setCompleted(completedBranches);

        const completedIds = new Set(
          (completedBranches ?? []).map((b) => b.branchId)
        );

        const incompleteBranches = (allBranches ?? []).filter(
          (branch) => !completedIds.has(branch.id)
        );

        setIncomplete(incompleteBranches);
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, [userId]);

  const toggleBranch = (branchId) => {
    setOpenBranchId(openBranchId === branchId ? null : branchId);
  };

  if (loading) return <div className="p-4">Loading your dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-10">
      <div className="w-full max-w-4xl px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Welcome, {userId || "Guest"}
        </h1>

        {/* Assigned */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">📌 Assigned Branches</h2>
          {assigned && assigned.length > 0 ? (
            <ul className="space-y-3">
              {assigned.map((a) => (
                <li
                  key={a.branch.id}
                  className="bg-yellow-100 p-4 rounded shadow"
                >
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleBranch(a.branch.id)}
                  >
                    <span className="font-medium">{a.branch.title}</span>
                    <span>{openBranchId === a.branch.id ? "▲" : "▼"}</span>
                  </div>

                  {openBranchId === a.branch.id && (
                    <ul className="mt-3 pl-4 space-y-2">
                      {a.branch.leafs.map((leaf) => (
                        <li
                          key={leaf.id}
                          className="cursor-pointer p-2 rounded hover:bg-yellow-200"
                          onClick={() => navigate(`/leaf/${leaf.id}`)}
                        >
                          🎬 {leaf.title}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No branches assigned yet.</p>
          )}
        </section>

        {/* Completed */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">✅ Completed Branches</h2>
          {completed && completed.length > 0 ? (
            <ul className="space-y-3">
              {completed.map((b) => (
                <li
                  key={b.branchId}
                  className="bg-green-100 p-4 rounded shadow"
                >
                  {b.branchTitle}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">
              You haven’t completed any branches yet.
            </p>
          )}
        </section>

        {/* Incomplete */}
        <section>
          <h2 className="text-xl font-semibold mb-3">
            📖 Incomplete Branches - lazy zone
          </h2>
          {incomplete && incomplete.length > 0 ? (
            <ul className="space-y-3">
              {incomplete.map((b) => (
                <li key={b.id} className="bg-gray-100 p-4 rounded shadow">
                  {b.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">
              No incomplete branches found. Nice work!
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default UserDashboard;
