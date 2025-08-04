import { useEffect, useState } from "react";
import api from "../services/api";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [branches] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [message, setMessage] = useState("");
  const [editingUserId, setEditingUserId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
  }, [users]);

  const fetchData = async () => {
    try {
      // Fetch users
      const userRes = await api.get("/users");

      const usersData = userRes.data?.data ?? [];
      setUsers(usersData);

      // Fetch branches
      const branchRes = await api.get("/branches");
      console.log("✅ /branches success:", branchRes);

      const branchesData = branchRes.data?.data ?? [];
      console.log("🌿 Parsed branchesData:", branchesData);

      // Uncomment below when you're ready to show branches in UI
      // setBranches(branchesData);
    } catch (err) {
      console.error("❌ Error loading admin data:", err);
    }
  };

  const handleAssign = async () => {
    if (!selectedUser || !selectedBranch) {
      setMessage("Please select both user and branch.");
      return;
    }

    try {
      await api.post("/assignments", {
        userId: selectedUser,
        branchId: selectedBranch,
      });
      setMessage("✅ Branch assigned successfully!");
    } catch (err) {
      console.error("Assignment failed:", err);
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
      alert("❌ Failed to update user.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      fetchData();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("❌ Failed to delete user.");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <p className="mb-6">Manage branches and assign them to users below.</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="block font-medium mb-1">Select User</label>
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">-- Choose a user --</option>
            {Array.isArray(users) &&
              users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.email}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Select Branch</label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">-- Choose a branch --</option>
            {Array.isArray(branches) &&
              branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleAssign}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Assign Branch
      </button>

      {message && <p className="mt-4 text-center">{message}</p>}

      <hr className="my-8" />

      <h3 className="text-xl font-bold mb-4">User Management</h3>
      <table className="w-full border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 text-left">Email</th>
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Role</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(users) && users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="py-2 px-4">
                  {editingUserId === u.id ? (
                    <input
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                      className="border px-2 py-1 w-full"
                    />
                  ) : (
                    u.email
                  )}
                </td>
                <td className="py-2 px-4">
                  {editingUserId === u.id ? (
                    <input
                      name="displayName"
                      value={editForm.displayName}
                      onChange={handleEditChange}
                      className="border px-2 py-1 w-full"
                    />
                  ) : (
                    u.displayName
                  )}
                </td>
                <td className="py-2 px-4">
                  {editingUserId === u.id ? (
                    <select
                      name="role"
                      value={editForm.role}
                      onChange={handleEditChange}
                      className="border px-2 py-1 w-full"
                    >
                      <option value={0}>User</option>
                      <option value={1}>Admin</option>
                    </select>
                  ) : u.role === 1 ? (
                    "Admin"
                  ) : (
                    "User"
                  )}
                </td>
                <td className="py-2 px-4">
                  {editingUserId === u.id ? (
                    <>
                      <button
                        onClick={handleSave}
                        className="text-green-600 hover:underline mr-2"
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
                        className="text-blue-600 hover:underline mr-2"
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
              <td colSpan="4" className="text-center py-4 text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
