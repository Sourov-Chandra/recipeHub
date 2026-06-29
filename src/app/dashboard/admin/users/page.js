'use client';
import { useState, useEffect } from 'react';
import { fetchAPI } from '@/lib/api';
import { FaCrown, FaBan, FaCheck, FaUserCircle } from 'react-icons/fa';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await fetchAPI('/admin/users');
      setUsers(data.users || []);
    } catch (err) {
      console.error("Error fetching users list:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggleBlock = async (user) => {
    const action = user.isBlocked ? 'unblock' : 'block';
    if (!window.confirm(`Are you sure you want to ${action} ${user.name}?`)) return;

    try {
      await fetchAPI(`/admin/users/${user._id}/${action}`, { method: 'PATCH' });
      setUsers(users.map(u => u._id === user._id ? { ...u, isBlocked: !user.isBlocked } : u));
    } catch (err) {
      console.error(`Error toggling block status:`, err);
      alert(err.message || `Failed to ${action} user.`);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Retrieving users list...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">Manage Users</h2>
        <p className="text-muted-foreground text-xs mt-1">Review registered members, check roles, and restrict platform access.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
        <table className="min-w-full divide-y divide-border bg-card text-left text-sm">
          <thead className="bg-secondary/40 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">User Details</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Membership</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((member) => (
              <tr key={member._id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-9 w-9 rounded-full object-cover border border-border"
                      onError={(e) => { e.target.src = ''; }} // fallback on error
                    />
                  ) : (
                    <FaUserCircle className="h-9 w-9 text-muted-foreground" />
                  )}
                  <div className="min-w-0">
                    <div className="font-bold text-foreground truncate max-w-[180px]">{member.name}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-[180px]">{member.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    member.role === 'admin'
                      ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20'
                      : 'bg-secondary text-muted-foreground border-border'
                  }`}>
                    {member.role || 'user'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {member.isPremium ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-yellow-600 dark:text-yellow-400">
                      <FaCrown className="h-3.5 w-3.5" /> Premium
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground font-medium">Standard</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    member.isBlocked
                      ? 'bg-red-500/10 text-red-500 border-red-500/20'
                      : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                  }`}>
                    {member.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleToggleBlock(member)}
                    disabled={member.role === 'admin'} // cannot block fellow admins
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:pointer-events-none ${
                      member.isBlocked
                        ? 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5 hover:bg-emerald-500/10'
                        : 'border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10'
                    }`}
                  >
                    {member.isBlocked ? (
                      <>
                        <FaCheck /> Unblock User
                      </>
                    ) : (
                      <>
                        <FaBan /> Block User
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
