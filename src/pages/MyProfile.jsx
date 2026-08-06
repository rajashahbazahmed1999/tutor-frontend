import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import API from "../api/api";
import Button from "../components/Button";
import Input from "../components/Input";
import { FiCamera } from "react-icons/fi";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const SkeletonLoader = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 animate-pulse">
    <div className="lg:col-span-1 space-y-6">
      <div className="p-6 bg-glass-white/10 rounded-3xl border border-border text-center">
        <div className="relative w-32 h-32 mx-auto mb-4 bg-white/10 rounded-full"></div>
        <div className="h-8 w-3/4 mx-auto bg-white/10 rounded"></div>
        <div className="h-5 w-1/4 mx-auto mt-2 bg-white/10 rounded"></div>
      </div>
    </div>
    <div className="lg:col-span-2 space-y-10">
      <div className="p-8 bg-glass-white/10 rounded-3xl border border-border space-y-6">
        <div className="h-8 w-1/2 bg-white/10 rounded mb-6"></div>
        <div className="h-12 w-full bg-white/10 rounded"></div>
        <div className="h-12 w-full bg-white/10 rounded"></div>
        <div className="h-12 w-1/3 bg-white/10 rounded"></div>
      </div>
    </div>
  </div>
);

function MyProfile() {
  const [user, setUser] = useState({ name: "", email: "", role: "", avatar: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await API.get("/auth/profile");
        setUser(res.data);
        setAvatarPreview(res.data.avatar);
      } catch (err) {
        setError("Could not load your profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = new FormData();
      payload.append('name', user.name);
      payload.append('email', user.email);
      if (avatarFile) payload.append('avatar', avatarFile);

      const res = await API.put("/users/profile", payload);
      setUser(res.data.user);
      setAvatarPreview(res.data.user.avatar);
      setAvatarFile(null);
      setSuccessMessage("Profile updated successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to update profile.");
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="mb-10">
        <h1 className="text-4xl font-bold text-text-primary">My Profile</h1>
        <p className="text-text-secondary mt-1">
          Manage your personal information and account settings.
        </p>
      </motion.div>

      {successMessage && (
        <motion.div variants={itemVariants} className="mb-6 bg-success/20 border border-success/50 text-success p-3 rounded-lg text-sm text-center">
          {successMessage}
        </motion.div>
      )}

      {error && (
        <motion.div variants={itemVariants} className="mb-6 bg-error/20 border border-error/50 text-error p-3 rounded-lg text-sm text-center">
          {error}
        </motion.div>
      )}

      {loading ? <SkeletonLoader /> : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Profile Header Card */}
          <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
            <div className="p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <img src={avatarPreview || 'https://via.placeholder.com/150'} alt="User Avatar" className="w-full h-full rounded-full object-cover border-4 border-primary/50" />
                <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary-dark transition-colors">
                  <FiCamera size={16} />
                  <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </label>
              </div>
              <h2 className="text-2xl font-bold text-text-primary">{user.name}</h2>
              <p className="text-text-secondary capitalize">{user.role}</p>
            </div>
          </motion.div>

          {/* Form and Settings */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-10">
            {/* Personal Info Form */}
            <form onSubmit={handleSave} className="p-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass space-y-6">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Personal Information</h2>
              <Input id="name" label="Full Name" type="text" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} required />
              <Input id="email" label="Email Address" type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} required />
              <div>
                  <label className="text-sm text-text-secondary mb-2 block">Role</label>
                  <div className="w-full px-4 py-3 bg-white/5 text-text-secondary border border-border rounded-xl">
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </div>
              </div>
              <div className="pt-4">
                <Button type="submit" variant="primary" className="w-full sm:w-auto">Save Changes</Button>
              </div>
            </form>

             {/* Account Settings */}
             <div className="p-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass space-y-6">
               <h2 className="text-2xl font-bold text-text-primary mb-6">Account Settings</h2>
               <Button variant="secondary">Change Password</Button>
               <Button variant="danger">Delete Account</Button>
             </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

export default MyProfile;