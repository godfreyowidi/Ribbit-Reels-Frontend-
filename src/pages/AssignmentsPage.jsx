import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../features/auth/AuthContext";
import { Link } from "react-router-dom";
import api from "../services/api";

const AssignmentsPage = () => {
  const { user } = useContext(AuthContext);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await api.get(`/assignments/user/${user.id}`);
        setAssignments(res.data);
      } catch (err) {
        console.error("Failed to fetch assignments", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchAssignments();
    }
  }, [user]);

  if (loading) return <p className="p-4">Loading assigned branches...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Assigned Branches</h1>
      {assignments.length === 0 ? (
        <p>No branches have been assigned to you.</p>
      ) : (
        <ul className="space-y-4">
          {assignments.map((assignment) => (
            <li
              key={assignment.id}
              className="border p-4 rounded-xl bg-white shadow"
            >
              <h2 className="text-lg font-semibold">
                {assignment.branchTitle}
              </h2>
              <p className="text-sm text-gray-600">
                Assigned by: {assignment.assignedByName || "Manager"}
              </p>
              <Link
                to={`/branches/${assignment.branchId}/leaves`}
                className="text-blue-600 hover:underline text-sm mt-2 inline-block"
              >
                View Branch
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AssignmentsPage;
