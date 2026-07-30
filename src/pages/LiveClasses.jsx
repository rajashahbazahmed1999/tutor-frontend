import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiVideo } from "react-icons/fi";
// import toast from "react-hot-toast";
// import { parseISO } from "date-fns";

import LiveClassCard from "../components/LiveClassCard";
import { getStudentClasses } from "../api/liveClassApi";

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
  hidden: {
    y: 20,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const SkeletonCard = () => (
  <div className="p-6 rounded-3xl border border-border bg-glass-white/5 animate-pulse">
    <div className="h-6 w-3/4 rounded bg-white/10 mb-4"></div>
    <div className="h-4 w-1/2 rounded bg-white/10 mb-6"></div>
    <div className="space-y-3 border-t border-border pt-4">
      <div className="h-4 rounded bg-white/10"></div>
      <div className="h-4 w-5/6 rounded bg-white/10"></div>
    </div>
    <div className="mt-6 h-12 rounded-xl bg-primary/20"></div>
  </div>
);

function LiveClasses() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSessions = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getStudentClasses();

        const upcomingSessions = data
          .filter(session => session.status === 'Upcoming' || session.status === 'Live')
          .sort((a, b) => {
            const aDate = parseISO(`${a.date.split("T")[0]}T${a.startTime}:00`);
            const bDate = parseISO(`${b.date.split("T")[0]}T${b.startTime}:00`);
            return aDate - bDate;
          });

        setSessions(upcomingSessions);
      } catch (err) {
        console.error(err);
        setError("Failed to load your classes. Please try again.");
        toast.error("Failed to load your classes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadSessions();
  }, []);

  return (
    <motion.div
      className="flex-1 p-6 lg:p-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full border-2 border-primary/30 bg-primary/10">
            <FiVideo size={32} className="text-primary" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-text-primary">
          Join Your Live Class
        </h1>

        <p className="mt-2 text-text-secondary max-w-2xl mx-auto">
          Attend your scheduled online classes with one click.
        </p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : error ? (
        <div className="py-10 text-center text-error">{error}</div>
      ) : sessions.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {sessions.map((session) => (
            <LiveClassCard key={session._id} session={session} />
          ))}
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="py-20 text-center">
          <FiVideo
            size={64}
            className="mx-auto mb-6 text-text-secondary/50"
          />

          <h2 className="text-2xl font-semibold text-text-primary">
            No upcoming live classes
          </h2>

          <p className="mt-2 text-text-secondary">
            Check back later for your next scheduled session.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default LiveClasses;
