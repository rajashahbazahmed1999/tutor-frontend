import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Input from "../components/Input";
import { FiUser, FiMail, FiShield, FiCamera } from "react-icons/fi";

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

function MyProfile() {
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@gmail.com");
  const [role] = useState(localStorage.getItem("role") || "student");
  const [successMessage, setSuccessMessage] = useState("");
  const [avatar, setAvatar] = useState("https://via.placeholder.com/150"); // Placeholder

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMessage("Profile updated successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Profile Header Card */}
        <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <img src={avatar} alt="User Avatar" className="w-full h-full rounded-full object-cover border-4 border-primary/50" />
              <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary-dark transition-colors">
                <FiCamera size={16} />
                <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
            </div>
            <h2 className="text-2xl font-bold text-text-primary">{name}</h2>
            <p className="text-text-secondary capitalize">{role}</p>
          </div>
        </motion.div>

        {/* Form and Settings */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-10">
          {/* Personal Info Form */}
          <form onSubmit={handleSave} className="p-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass space-y-6">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Personal Information</h2>
            <Input id="name" label="Full Name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input id="email" label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <div>
                <label className="text-sm text-text-secondary mb-2 block">Role</label>
                <div className="w-full px-4 py-3 bg-white/5 text-text-secondary border border-border rounded-xl">
                    {role.charAt(0).toUpperCase() + role.slice(1)}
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
    </motion.div>
  );
}

export default MyProfile;