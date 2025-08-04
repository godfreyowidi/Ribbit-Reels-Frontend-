import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../features/auth/AuthContext";
import HomePage from "./HomePage";

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [assigned, setAssigned] = useState(null);
  const [completed, setCompleted] = useState(null);
  const [incomplete, setIncomplete] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        setLoading(true);
        const [assignedRes, completedRes, allRes] = await Promise.all([
          axios.get(`/api/assignments/user/${user.id}`),
          axios.get(`/api/UserLearningProgress/completed?userId=${user.id}`),
          axios.get(`/api/branches`),
        ]);

        const assignedBranches = assignedRes.data.data;
        const completedBranches = completedRes.data.data;
        const allBranches = allRes.data.data;

        setAssigned(assignedBranches);
        setCompleted(completedBranches);

        const completedIds = new Set(completedBranches.map(b => b.branchId));
        const incompleteBranches = allBranches.filter(branch => !completedIds.has(branch.id));
        setIncomplete(incompleteBranches);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchOverview();
  }, [user]);

  return (
    <HomePage
      loading={loading}
      user={user}
      assigned={assigned}
      completed={completed}
      incomplete={incomplete}
    />
  );
};

export default UserDashboard;
