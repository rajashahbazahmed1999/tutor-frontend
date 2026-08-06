import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SessionCard from "../components/SessionCard";
import API from "../api/api";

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
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("Upcoming");

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        // Assuming an endpoint that returns sessions for the logged-in user
        const res = await API.get('/sessions/my-sessions');
        setSessions(res.data);
        setError("");
      } catch (err) {
        console.error("Failed to fetch sessions:", err);
        setError("Could not load your sessions. Please try again later.");
        setSessions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const filteredSessions = sessions.filter((session) => session.status === filter);

  const SkeletonCard = () => <div className="p-6 rounded-3xl border border-border bg-glass-white/5 animate-pulse h-[250px]" />;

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
          {loading ? (
            [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
          ) : error ? (
            <div className="col-span-full text-center py-10 text-error">
              <p>{error}</p>
            </div>
          ) : filteredSessions.length > 0 ? (
            filteredSessions.map((session) => (
              <SessionCard key={session._id || session.id} session={session} />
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