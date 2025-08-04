import { Outlet, Link } from "react-router-dom";

const AdminLayout = () => (
  <div>
    <nav>
      <Link to="/admin">Dashboard</Link>
      <Link to="/admin/branches">Branches</Link>
      <Link to="/admin/leaves">Leaves</Link>
    </nav>
    <main>
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;
