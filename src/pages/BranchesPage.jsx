import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBranches, deleteBranch } from "../services/branchService";

const BranchesPage = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const fetchedRef = useRef(false);

  const fetchBranches = async () => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    try {
      const res = await getAllBranches();

      const uniqueBranches = res.data.filter(
        (branch, index, self) =>
          index === self.findIndex((b) => b.id === branch.id)
      );

      setBranches(uniqueBranches);
    } catch (err) {
      console.error("Error loading branches:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this branch?")) return;
    try {
      await deleteBranch(id);
      setBranches((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Error deleting branch:", err);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  if (loading) return <div className="p-4">Loading branches...</div>;

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/admin")}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        ← Back to Dashboard
      </button>


      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Branches</h1>
        <button
          onClick={() => navigate("/admin/branches/create")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Create Branch
        </button>
      </div>

      {branches.length === 0 ? (
        <p>No branches found.</p>
      ) : (
        <div className="grid gap-4">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="bg-white rounded-xl shadow p-4 border hover:bg-gray-50 transition cursor-pointer"
              onClick={() => navigate(`/admin/branches/${branch.id}`)}
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">{branch.title}</h2>
                <div
                  className="space-x-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() =>
                      navigate(`/admin/branches/edit/${branch.id}`)
                    }
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(branch.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-gray-700 mt-2">{branch.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BranchesPage;
