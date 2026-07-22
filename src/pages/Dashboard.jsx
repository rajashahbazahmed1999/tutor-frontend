import { motion } from "framer-motion";
import KpiCard from "../components/KpiCard";
import { FiUsers, FiClipboard, FiDollarSign, FiActivity } from "react-icons/fi";

const kpiData = [
  {
    title: "Total Tutors",
    value: 45,
    icon: FiUsers,
    color: "#3b82f6", // blue-500
  },
  {
    title: "Total Sessions",
    value: 89,
    icon: FiClipboard,
    color: "#14b8a6", // teal-500
  },
  {
    title: "Monthly Revenue",
    value: 1250,
    icon: FiDollarSign,
    color: "#8b5cf6", // violet-500
  },
  {
    title: "Active Students",
    value: 120,
    icon: FiActivity,
    color: "#f97316", // orange-500
  },
];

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

function Dashboard() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="mb-10">
        <h1 className="text-4xl font-bold text-text-primary">
          Good morning, User!
        </h1>
        <p className="text-text-secondary mt-1">
          Here's what's happening with your account today.
        </p>
      </motion.div>

      {/* KPI Cards Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10"
      >
        {kpiData.map((item, index) => (
          <KpiCard
            key={index}
            title={item.title}
            value={item.value}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </motion.div>

      {/* Main Content Area with Chart and Recent Activity */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Chart Section */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass min-h-[300px]"
        >
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Sessions Overview
          </h2>
          <div className="flex items-center justify-center h-full">
            <p className="text-text-secondary">Chart will be displayed here.</p>
          </div>
        </motion.div>

        {/* Recent Activity Section */}
        <motion.div
          variants={itemVariants}
          className="p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass min-h-[300px]"
        >
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Recent Activity
          </h2>
          <div className="flex items-center justify-center h-full">
            <p className="text-text-secondary">
              Activity feed will be displayed here.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;