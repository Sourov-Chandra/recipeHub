'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { FaUser, FaEnvelope, FaLock, FaImage, FaUtensils } from 'react-icons/fa';

export default function Register() {
  const router = useRouter();
  const { user, register, loading: authLoading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  // If already logged in, redirect away
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user]);

  // Handle local file upload to imgbb
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError('');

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
        setError("Failed to upload image. Please enter a URL manually.");
      }
    } catch (err) {
      console.error("Image upload error:", err);
      setError("Image upload failed. Try manually entering a URL.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Password validation: minimum 6 chars, 1 uppercase, 1 lowercase
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    if (password.length < 6 || !hasUppercase || !hasLowercase) {
      setError("Password must be at least 6 characters long and contain at least one uppercase letter and one lowercase letter.");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, imageUrl, password);
      router.push('/dashboard');
    } catch (err) {
      console.error("Registration error:", err);
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="max-w-md w-full space-y-8 bg-card border border-border p-8 sm:p-10 rounded-2xl shadow-xl">
        <div className="text-center">
          <Link href="/" className="flex justify-center items-center gap-2 text-2xl font-extrabold text-primary mb-3">
            <FaUtensils className="h-6 w-6" />
            <span>Recipe<span className="text-foreground">Hub</span></span>
          </Link>
          <h2 className="text-2xl font-black text-foreground">Create your account</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-primary hover:text-primary/95 transition-colors">
              Sign in instead
            </Link>
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Full Name</label>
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

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                />
                <FaEnvelope className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            {/* Image URL & File Upload */}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                Profile Image URL
              </label>
              <div className="flex gap-2 mb-2">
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
                
                {/* File input styled nicely */}
                <label className="px-4 py-3 border border-border bg-card text-foreground hover:bg-secondary rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer flex items-center shrink-0">
                  <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>
              <p className="text-[10px] text-muted-foreground">Upload a file via imgbb, or paste an external image link.</p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                />
                <FaLock className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">Must be at least 6 characters, contain 1 uppercase and 1 lowercase letter.</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || authLoading || uploading}
            className="w-full py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-bold rounded-xl shadow-md transition-all duration-200 active:scale-98"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}
