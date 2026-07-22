import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SessionCard from "../components/SessionCard";

// Placeholder data - in a real app, this would come from an API
const allSessions = [
  { id: 1, tutor: "Dr. Evelyn Reed", subject: "Quantum Physics", date: "2024-07-28", time: "14:00", status: "Upcoming" },
  { id: 2, tutor: "Prof. Alan Grant", subject: "Paleontology", date: "2024-07-29", time: "10:00", status: "Upcoming" },
  { id: 3, tutor: "John Hammond", subject: "Genetics", date: "2024-07-15", time: "11:00", status: "Completed" },
  { id: 4, tutor: "Ian Malcolm", subject: "Chaos Theory", date: "2024-07-12", time: "16:00", status: "Completed" },
  { id: 5, tutor: "Ellie Sattler", subject: "Paleobotany", date: "2024-07-10", time: "09:00", status: "Cancelled" },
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

const MySessions = () => {
  const [filter, setFilter] = useState("Upcoming");

  const filteredSessions = allSessions.filter((session) => session.status === filter);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={containerVariants} className="mb-10">
        <h1 className="text-4xl font-bold text-text-primary">My Sessions</h1>
        <p className="text-text-secondary mt-1">
          Review and manage your upcoming and past tutoring sessions.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div variants={containerVariants} className="flex space-x-2 border-b border-border mb-8">
        {["Upcoming", "Completed", "Cancelled"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 text-sm font-medium transition-colors
              ${filter === status ? "text-primary border-b-2 border-primary" : "text-text-secondary hover:text-text-primary"}
            `}
          >
            {status}
          </button>
        ))}
      </motion.div>

      {/* Sessions Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filteredSessions.length > 0 ? (
            filteredSessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))
          ) : (
            <motion.div className="col-span-full text-center py-10">
              <p className="text-text-secondary">No {filter.toLowerCase()} sessions found.</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default MySessions;