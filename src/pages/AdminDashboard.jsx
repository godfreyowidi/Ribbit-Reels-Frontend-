import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {
  assignBranch,
  getAssignmentsByUser,
} from "../services/assignmentService";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [message, setMessage] = useState("");
  const [editingUserId, setEditingUserId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [userAssignments, setUserAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // fetch users
      const userRes = await api.get("/users");
      setUsers(userRes.data?.data ?? []);

      // fetch branches
      const branchRes = await api.get("/branch");
      setBranches(branchRes.data ?? []);
    } catch (err) {
      console.error("❌ Error loading admin data:", err);
    }
  };

  const fetchAssignmentsForUser = async (userId) => {
    try {
      if (!userId) {
        setUserAssignments([]);
        return;
      }
      const res = await getAssignmentsByUser(userId);
      setUserAssignments(res.data ?? []);
    } catch (err) {
      console.log("Failed to fetch assignments:", err);
    }
  };

  const handleAssign = async () => {
    if (!selectedUser || !selectedBranch) {
      setMessage("⚠️ Please select both user and branch.");
      return;
    }

    try {
      const payload = { userId: selectedUser, branchId: selectedBranch };
      console.log("📤 Assigning:", payload);

      await assignBranch(payload);
      setMessage("✅ Branch assigned successfully!");
      await fetchAssignmentsForUser(selectedUser);
    } catch (err) {
      console.error("Assignment failed:", err.response?.data || err.message);
      setMessage("❌ Failed to assign branch.");
    }
  };

  const handleEditClick = (user) => {
    setEditingUserId(user.id);
    setEditForm({
      email: user.email,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl || "",
      role: user.role,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      await api.put(`/users/${editingUserId}`, editForm);
      setEditingUserId(null);
      fetchData();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update user.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      fetchData();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete user.");
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-800">
          ⚡ Admin Dashboard
        </h2>
        <button
          onClick={() => navigate("/admin/branches")}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          📂 View Branches
        </button>
      </div>

      {/* Assignment Section */}
      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h3 className="text-xl font-bold mb-4 text-gray-700">
          Assign Branch to User
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Select User</label>
            <select
              value={selectedUser}
              onChange={async (e) => {
                const userId = e.target.value;
                setSelectedUser(userId);
                await fetchAssignmentsForUser(userId);
              }}
              className="w-full border px-3 py-2 rounded-md shadow-sm focus:ring focus:ring-blue-200"
            >
              <option value="">-- Choose a user --</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.email}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Select Branch
            </label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full border px-3 py-2 rounded-md shadow-sm focus:ring focus:ring-blue-200"
            >
              <option value="">-- Choose a branch --</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleAssign}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow transition"
        >
          Assign Branch
        </button>

        {message && (
          <p className="mt-4 text-center text-sm font-medium text-gray-700">
            {message}
          </p>
        )}

        {/* Show assigned branches for the selected user */}
        {selectedUser && (
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Current Assignments:</h4>
            {userAssignments.length > 0 ? (
              <ul className="list-disc pl-6 text-gray-700">
                {userAssignments.map((a, idx) => (
                  <li key={`${a.branchId}-${idx}`}>{a.branchTitle}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">No branches assigned yet.</p>
            )}
          </div>
        )}
      </div>

      {/* User Management Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-4 text-gray-700">User Management</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                  Email
                </th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                  Name
                </th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                  Role
                </th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u, idx) => (
                  <tr
                    key={u.id}
                    className={`${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } border-t`}
                  >
                    <td className="py-3 px-4">
                      {editingUserId === u.id ? (
                        <input
                          name="email"
                          value={editForm.email}
                          onChange={handleEditChange}
                          className="border px-2 py-1 w-full rounded"
                        />
                      ) : (
                        u.email
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {editingUserId === u.id ? (
                        <input
                          name="displayName"
                          value={editForm.displayName}
                          onChange={handleEditChange}
                          className="border px-2 py-1 w-full rounded"
                        />
                      ) : (
                        u.displayName
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {editingUserId === u.id ? (
                        <select
                          name="role"
                          value={editForm.role}
                          onChange={handleEditChange}
                          className="border px-2 py-1 w-full rounded"
                        >
                          <option value={0}>User</option>
                          <option value={1}>Admin</option>
                        </select>
                      ) : u.role === 1 ? (
                        <span className="text-green-700 font-semibold">
                          Admin
                        </span>
                      ) : (
                        <span className="text-gray-700">User</span>
                      )}
                    </td>
                    <td className="py-3 px-4 space-x-3">
                      {editingUserId === u.id ? (
                        <>
                          <button
                            onClick={handleSave}
                            className="text-green-600 hover:underline"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingUserId(null)}
                            className="text-gray-500 hover:underline"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditClick(u)}
                            className="text-blue-600 hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(u.id)}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
