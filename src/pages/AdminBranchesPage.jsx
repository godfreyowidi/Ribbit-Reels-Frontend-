import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAllBranches,
  deleteBranch,
} from "../services/branchService";

const AdminBranchesPage = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBranches = async () => {
    try {
      const res = await getAllBranches();
      setBranches(res.data.data);
    } catch (err) {
      console.error("Error fetching branches:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this branch?")) return;
    try {
      await deleteBranch(id);
      fetchBranches(); // Refresh the list
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Branches</h1>
        <Link
          to="/admin/branches/create"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Create Branch
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="bg-white border rounded-xl shadow p-4"
          >
            <h2 className="text-lg font-semibold">{branch.title}</h2>
            <p className="text-sm text-gray-600">{branch.description}</p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleDelete(branch.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBranchesPage;
