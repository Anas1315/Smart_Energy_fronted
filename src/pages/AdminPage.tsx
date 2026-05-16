import { useState, useEffect } from 'react';
import { useAppSelector } from '../store';
import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import {
  Users, Shield, UserPlus, Trash2, ToggleLeft, ToggleRight,
  Crown, ShieldCheck, User as UserIcon, BarChart3,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface AdminUser {
  id: number;
  username: string;
  email: string;
  phone_number?: string;
  role: string;
  is_active: number;
  is_verified: number;
  created_at: string;
}

interface AdminStats {
  totalUsers: number;
  admins: number;
  regularUsers: number;
  activeUsers: number;
}

export default function AdminPage() {
  const currentUser = useAppSelector((s) => s.auth.user);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [showCreateAdmin, setShowCreateAdmin] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      const [usersRes, statsRes] = await Promise.all([
        client.get(ENDPOINTS.ADMIN_USERS),
        client.get(ENDPOINTS.ADMIN_STATS),
      ]);
      setUsers(usersRes.data.users);
      setStats(statsRes.data);
    } catch {
      toast.error('Failed to load admin data');
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadData();
  }, []);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newAdmin.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await client.post(ENDPOINTS.ADMIN_CREATE_ADMIN, newAdmin);
      toast.success('Admin created successfully');
      setNewAdmin({ username: '', email: '', password: '' });
      setShowCreateAdmin(false);
      loadData();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      toast.error(error.response?.data?.error || 'Failed to create admin');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id: number) => {
    try {
      await client.patch(`/admin/users/${id}/toggle`);
      toast.success('User status updated');
      loadData();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      toast.error(error.response?.data?.error || 'Failed to update user');
    }
  };

  const handleDelete = async (id: number, username: string) => {
    if (!confirm(`Delete user "${username}"? This cannot be undone.`)) return;
    try {
      await client.delete(`/admin/users/${id}`);
      toast.success('User deleted');
      loadData();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      toast.error(error.response?.data?.error || 'Failed to delete user');
    }
  };

  const handleRoleChange = async (id: number, newRole: string) => {
    try {
      await client.patch(`/admin/users/${id}/role`, { role: newRole });
      toast.success('Role updated');
      loadData();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      toast.error(error.response?.data?.error || 'Failed to update role');
    }
  };

  const getRoleIcon = (role: string) => {
    if (role === 'master_admin') return <Crown size={16} className="role-icon master" />;
    if (role === 'admin') return <ShieldCheck size={16} className="role-icon admin" />;
    return <UserIcon size={16} className="role-icon user" />;
  };

  const getRoleBadge = (role: string) => {
    const labels: Record<string, string> = {
      master_admin: 'Master Admin',
      admin: 'Admin',
      user: 'User',
    };
    return <span className={`role-badge role-${role}`}>{labels[role] || role}</span>;
  };

  return (
    <div className="admin-page fade-in">
      {/* Stats Cards */}
      {stats && (
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <Users size={24} />
            <div>
              <span className="stat-number">{stats.totalUsers}</span>
              <span className="stat-label">Total Users</span>
            </div>
          </div>
          <div className="admin-stat-card">
            <Shield size={24} />
            <div>
              <span className="stat-number">{stats.admins}</span>
              <span className="stat-label">Admins</span>
            </div>
          </div>
          <div className="admin-stat-card">
            <UserIcon size={24} />
            <div>
              <span className="stat-number">{stats.regularUsers}</span>
              <span className="stat-label">Regular Users</span>
            </div>
          </div>
          <div className="admin-stat-card">
            <BarChart3 size={24} />
            <div>
              <span className="stat-number">{stats.activeUsers}</span>
              <span className="stat-label">Active</span>
            </div>
          </div>
        </div>
      )}

      {/* Create Admin Button */}
      <div className="admin-actions">
        <button className="btn-primary" onClick={() => setShowCreateAdmin(!showCreateAdmin)}>
          <UserPlus size={16} /> Create New Admin
        </button>
      </div>

      {/* Create Admin Form */}
      {showCreateAdmin && (
        <div className="admin-create-form">
          <h3><ShieldCheck size={18} /> Create Admin Account</h3>
          <form onSubmit={handleCreateAdmin}>
            <div className="form-row">
              <input
                type="text" placeholder="Username" required
                value={newAdmin.username}
                onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
              />
              <input
                type="email" placeholder="Email" required
                value={newAdmin.email}
                onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
              />
              <input
                type="password" placeholder="Password (min 6)" required
                value={newAdmin.password}
                onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Creating...' : 'Create Admin'}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setShowCreateAdmin(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Users Table */}
      <div className="admin-users-table">
        <h3><Users size={18} /> User Management</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className={!u.is_active ? 'inactive-row' : ''}>
                  <td>
                    <div className="user-cell">
                      {getRoleIcon(u.role)}
                      <div>
                        <span>{u.username}</span>
                        {u.is_verified ? (
                          <span className="verified-small" title="Verified Account">✓</span>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <span>{u.email}</span>
                      {u.phone_number && <span className="phone-sub">{u.phone_number}</span>}
                    </div>
                  </td>
                  <td>{getRoleBadge(u.role)}</td>
                  <td>
                    <span className={`status-badge ${u.is_active ? 'active' : 'inactive'}`}>
                      {u.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{new Date(u.created_at).toLocaleDateString()}</td>
                  <td>
                    {u.role !== 'master_admin' && u.id !== currentUser?.id && (
                      <div className="action-btns">
                        <button
                          className="icon-btn"
                          title={u.is_active ? 'Deactivate' : 'Activate'}
                          onClick={() => handleToggleActive(u.id)}
                        >
                          {u.is_active ? <ToggleRight size={18} className="text-green" /> : <ToggleLeft size={18} className="text-red" />}
                        </button>
                        {u.role === 'user' && (
                          <button className="icon-btn" title="Promote to Admin" onClick={() => handleRoleChange(u.id, 'admin')}>
                            <ShieldCheck size={16} className="text-blue" />
                          </button>
                        )}
                        {u.role === 'admin' && (
                          <button className="icon-btn" title="Demote to User" onClick={() => handleRoleChange(u.id, 'user')}>
                            <UserIcon size={16} className="text-orange" />
                          </button>
                        )}
                        <button className="icon-btn" title="Delete" onClick={() => handleDelete(u.id, u.username)}>
                          <Trash2 size={16} className="text-red" />
                        </button>
                      </div>
                    )}
                    {u.role === 'master_admin' && (
                      <span className="master-label"><Crown size={14} /> Protected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
