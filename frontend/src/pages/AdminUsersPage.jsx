import { useEffect, useState } from 'react';
import { userApi } from '../api/services';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const { data } = await userApi.listUsers();
    setUsers(data.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateRole = async (id, role) => {
    await userApi.updateRole(id, { role });
    fetchUsers();
  };

  const removeUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await userApi.removeUser(id);
    fetchUsers();
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">User Management</h1>

      <div className="space-y-3 md:hidden">
        {users.map((user) => (
          <article key={user.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold">{user.name}</p>
            <p className="mt-1 break-all text-sm text-slate-600">{user.email}</p>
            <div className="mt-3 flex items-center gap-2">
              <label className="text-sm font-medium text-slate-600">Role</label>
              <select
                value={user.role}
                onChange={(e) => updateRole(user.id, e.target.value)}
                className="rounded-md border border-slate-300 px-2 py-1 text-sm"
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </div>
            <button
              onClick={() => removeUser(user.id)}
              className="mt-3 rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
            >
              Delete
            </button>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-[640px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-slate-200">
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">
                  <select
                    value={user.role}
                    onChange={(e) => updateRole(user.id, e.target.value)}
                    className="rounded-md border border-slate-300 px-2 py-1"
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => removeUser(user.id)}
                    className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
