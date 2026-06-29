'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { FaUser, FaImage, FaCheckCircle, FaCrown, FaEnvelope } from 'react-icons/fa';

export default function Profile() {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setImageUrl(user.image || '');
    }
  }, [user]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError('');
    setSuccess(false);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=4469c83cac9af75acd7b86e5916f2f5f`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      
      if (data.success) {
        setImageUrl(data.data.url);
      } else {
        setError("Failed to upload image to imgbb. Please input URL manually.");
      }
    } catch (err) {
      console.error("Profile image upload fail:", err);
      setError("Image upload failed. Try entering a URL manually.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      await updateProfile(name, imageUrl);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">My Profile</h2>
        <p className="text-muted-foreground text-xs mt-1">Manage your public name and profile avatar.</p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-2xl flex items-center gap-2 text-xs font-semibold">
          <FaCheckCircle className="h-4 w-4" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 rounded-xl text-xs font-semibold text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
        {/* Avatar Display */}
        <div className="flex items-center gap-4">
          <img
            src={imageUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
            alt="Profile Preview"
            className="h-20 w-20 rounded-full object-cover border-2 border-primary"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'; }}
          />
          <div>
            <h4 className="text-sm font-bold text-foreground">{user.name}</h4>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                {user.role}
              </span>
              {user.isPremium && (
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 flex items-center gap-1">
                  <FaCrown /> Premium
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Email (Read Only) */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Email Address (Read-Only)</label>
            <div className="relative">
              <input
                type="email"
                readOnly
                value={user.email}
                className="w-full pl-10 pr-4 py-3 bg-secondary/20 border border-border text-muted-foreground rounded-xl text-sm outline-none cursor-not-allowed select-none"
              />
              <FaEnvelope className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Display Name</label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
              />
              <FaUser className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Image URL & File Upload */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Profile Avatar URL
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                />
                <FaImage className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              </div>

              <label className="px-4 py-3 border border-border bg-card text-foreground hover:bg-secondary rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer flex items-center shrink-0">
                <span>{uploading ? 'Uploading...' : 'Upload Avatar'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">Upload a photo to imgbb, or paste an external link directly.</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || uploading}
          className="px-6 py-3 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-bold rounded-xl shadow-md transition-all duration-200 active:scale-98"
        >
          {loading ? 'Saving changes...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
