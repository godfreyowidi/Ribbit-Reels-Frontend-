

const HomePage = ({ loading, user, assigned, completed, incomplete }) => {
  if (loading) return <div className="p-4">Loading your dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-10">
      <div className="w-full max-w-4xl px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">Welcome, {user.email}</h1>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">📌 Assigned Branches</h2>
          {assigned && assigned.length > 0 ? (
            <ul className="space-y-3">
              {assigned.map((a) => (
                <li key={a.branchId} className="bg-yellow-100 p-4 rounded shadow">
                  {a.branchTitle}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No branches assigned yet.</p>
          )}
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">✅ Completed Branches</h2>
          {completed && completed.length > 0 ? (
            <ul className="space-y-3">
              {completed.map((b) => (
                <li key={b.branchId} className="bg-green-100 p-4 rounded shadow">
                  {b.branchTitle}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">You haven’t completed any branches yet.</p>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">📖 Incomplete Branches</h2>
          {incomplete && incomplete.length > 0 ? (
            <ul className="space-y-3">
              {incomplete.map((b) => (
                <li key={b.id} className="bg-gray-100 p-4 rounded shadow">
                  {b.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No incomplete branches found. Nice work!</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
