import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome, FiUsers, FiCalendar, FiCheckSquare, FiMessageSquare, FiUser, FiLogOut, FiArrowLeft, FiArrowRight, FiBarChart2, FiPhone, FiVideo, FiSettings
} from "react-icons/fi";
import { SiYouhodler } from "react-icons/si";

const navItems = [
  { path: "/", icon: FiHome, label: "Home" },
  { path: "/dashboard", icon: FiBarChart2, label: "Dashboard" },
  { path: "/tutors", icon: FiUsers, label: "Tutors" },
  { path: "/my-sessions", icon: FiCalendar, label: "My Sessions" },
  { path: "/live-classes", icon: FiVideo, label: "Live Classes" },
  { path: "/manage-live-classes", icon: FiSettings, label: "Manage Classes" },
  { path: "/verify", icon: FiCheckSquare, label: "Verify" },
  { path: "/blog", icon: FiMessageSquare, label: "Blog" },
  { path: "/contact", icon: FiPhone, label: "Contact" },
  { path: "/my-profile", icon: FiUser, label: "My Profile" },
];

const NavItem = ({ item, isCollapsed }) => {
  const { path, icon: Icon, label } = item;
  const location = useLocation();
  const isActive = location.pathname === path;

  return (
    <Link
      to={path}
      className={`flex items-center p-3 my-1 rounded-lg transition-colors duration-200
        ${isActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary hover:bg-glass-white"}
      `}
    >
      <Icon size={22} className="flex-shrink-0" />
      <AnimatePresence>
        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="ml-4 font-medium whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      {isActive && (
        <motion.div
          layoutId="active-nav-indicator"
          className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
        />
      )}
    </Link>
  );
};


function Sidebar() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 88 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative min-h-screen bg-glass-white/10 backdrop-blur-xl border-r border-border p-4 flex flex-col"
    >
      <div className="flex items-center justify-between py-2 mb-6">
        <AnimatePresence>
          {!isCollapsed && (
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3"
             >
                <SiYouhodler size={30} className="text-primary" />
                <span className="text-2xl font-bold text-text-primary whitespace-nowrap">
                    TutorHub
                </span>
             </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-full text-text-secondary hover:bg-glass-white"
        >
          {isCollapsed ? <FiArrowRight size={20} /> : <FiArrowLeft size={20} />}
        </button>
      </div>

      <nav className="flex-grow">
        {navItems.map((item) => (
          <NavItem key={item.path} item={item} isCollapsed={isCollapsed} />
        ))}
      </nav>

      <div className="mt-auto">
         <button
            onClick={handleLogout}
            className={`flex items-center p-3 my-1 rounded-lg transition-colors duration-200 w-full text-text-secondary hover:text-text-primary hover:bg-glass-white`}
          >
            <FiLogOut size={22} className="flex-shrink-0" />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="ml-4 font-medium whitespace-nowrap"
                >
                  Logout
                </motion.span>
              )}
            </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}

export default Sidebar;