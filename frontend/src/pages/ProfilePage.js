import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get('/api/users/profile');
      setProfile(response.data);
      setFormData({
        firstName: response.data.firstName || '',
        lastName: response.data.lastName || '',
        phoneNumber: response.data.phoneNumber || '',
        address: response.data.address || '',
        city: response.data.city || '',
        country: response.data.country || '',
        zipCode: response.data.zipCode || '',
      });
    } catch (err) {
      console.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      await axiosInstance.put('/api/users/profile', formData);
      setMessage('Profile updated successfully!');
      setEditing(false);
      await fetchProfile();
    } catch (err) {
      setMessage('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={styles.center}><p>Loading profile...</p></div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.pageTitle}>My Profile</h1>

      <div style={styles.card}>
        {/* Profile Header */}
        <div style={styles.profileHeader}>
          <div style={styles.avatar}>
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div>
            <h2 style={styles.name}>
              {user?.firstName} {user?.lastName}
            </h2>
            <p style={styles.email}>{user?.email}</p>
            <span style={styles.roleBadge}>{user?.role}</span>
          </div>
        </div>

        {message && (
          <div style={{
            ...styles.message,
            backgroundColor: message.includes('success') ? '#dcfce7' : '#fee2e2',
            color: message.includes('success') ? '#16a34a' : '#dc2626',
          }}>
            {message}
          </div>
        )}

        {/* Profile Fields */}
        <div style={styles.fields}>
          {[
            { label: 'First Name', key: 'firstName' },
            { label: 'Last Name', key: 'lastName' },
            { label: 'Phone Number', key: 'phoneNumber' },
            { label: 'Address', key: 'address' },
            { label: 'City', key: 'city' },
            { label: 'Country', key: 'country' },
            { label: 'Zip Code', key: 'zipCode' },
          ].map(field => (
            <div key={field.key} style={styles.field}>
              <label style={styles.label}>{field.label}</label>
              {editing ? (
                <input
                  type="text"
                  value={formData[field.key]}
                  onChange={(e) => setFormData({
                    ...formData,
                    [field.key]: e.target.value,
                  })}
                  style={styles.input}
                />
              ) : (
                <p style={styles.value}>
                  {profile?.[field.key] || '—'}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          {editing ? (
            <>
              <button
                onClick={handleSave}
                style={styles.saveBtn}
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={() => setEditing(false)}
                style={styles.cancelBtn}
              >
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} style={styles.editBtn}>
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '700px',
    margin: '0 auto',
    padding: '40px 24px',
  },
  pageTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: '32px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    padding: '32px',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    marginBottom: '32px',
    paddingBottom: '32px',
    borderBottom: '1px solid #f3f4f6',
  },
  avatar: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    backgroundColor: '#4f46e5',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: '700',
  },
  name: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#1a1a2e',
    margin: '0 0 4px 0',
  },
  email: {
    fontSize: '14px',
    color: '#666',
    margin: '0 0 8px 0',
  },
  roleBadge: {
    backgroundColor: '#ede9fe',
    color: '#5b21b6',
    padding: '2px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  message: {
    padding: '12px 16px',
    borderRadius: '8px',
    marginBottom: '24px',
    fontSize: '14px',
    fontWeight: '500',
  },
  fields: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '32px',
  },
  field: {},
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '4px',
  },
  value: {
    fontSize: '16px',
    color: '#1a1a2e',
    fontWeight: '500',
    margin: 0,
    padding: '8px 0',
    borderBottom: '1px solid #f3f4f6',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  actions: {
    display: 'flex',
    gap: '12px',
  },
  editBtn: {
    padding: '12px 32px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  saveBtn: {
    padding: '12px 32px',
    backgroundColor: '#16a34a',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  cancelBtn: {
    padding: '12px 32px',
    backgroundColor: 'white',
    color: '#666',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  center: {
    textAlign: 'center',
    padding: '80px',
    color: '#666',
  },
};

export default ProfilePage;