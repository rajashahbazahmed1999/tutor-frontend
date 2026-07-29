import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiVideo } from "react-icons/fi";
import LiveClassCard from "../components/LiveClassCard";
import { isAfter, isBefore, parseISO } from "date-fns";

// TODO: Replace this mock API call with your actual backend API call.
// For example, using axios: `import api from '../api';`
const fetchStudentClasses = async () => {
  // In a real app, this would be an API call to fetch classes for the logged-in student.
  // For example:
  // try {
  //   const response = await api.get('/classes/student');
  //   return response.data;
  // } catch (error) {
  //   console.error("Failed to fetch student classes:", error);
  //   throw error;
  // }

  // Returning mock data for demonstration. REMOVE THIS in your real application.
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve([
        { id: 1, subject: "Quantum Physics", tutor: "Dr. Evelyn Reed", date: "2024-08-15T14:00:00Z", startTime: "14:00", endTime: "15:00", meetLink: "https://meet.google.com/lookup/abc-123" },
        { id: 2, subject: "Advanced Calculus", tutor: "Prof. Alan Grant", date: "2024-08-16T10:00:00Z", startTime: "10:00", endTime: "11:00", meetLink: "https://meet.google.com/lookup/def-456" },
        { id: 3, subject: "Organic Chemistry", tutor: "Dr. Ellie Sattler", date: "2024-08-17T11:00:00Z", startTime: "11:00", endTime: "12:00", meetLink: null },
        { id: 4, subject: "Literary Analysis", tutor: "Jane Doe", date: "2024-07-20T16:00:00Z", startTime: "16:00", endTime: "17:00", meetLink: "https://meet.google.com/lookup/ghi-789" },
      ]);
    }, 1500)
  );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const getSessionStatus = (date, startTime, endTime) => {
  const now = new Date();
  const sessionStart = parseISO(`${date.split('T')[0]}T${startTime}:00`);
  const sessionEnd = parseISO(`${date.split('T')[0]}T${endTime}:00`);

  if (isAfter(now, sessionEnd)) return "Completed";
  if (isAfter(now, sessionStart) && isBefore(now, sessionEnd)) return "Live";
  return "Upcoming";
};

const SkeletonCard = () => (
  <div className="p-6 bg-glass-white/5 rounded-3xl border border-border animate-pulse">
    <div className="h-6 bg-white/10 rounded-md w-3/4 mb-4"></div>
    <div className="h-4 bg-white/10 rounded-md w-1/2 mb-6"></div>
    <div className="space-y-3 border-t border-border pt-4">
      <div className="h-4 bg-white/10 rounded-md w-5/6"></div>
      <div className="h-4 bg-white/10 rounded-md w-4/6"></div>
    </div>
    <div className="mt-6 h-12 bg-primary/20 rounded-xl"></div>
  </div>
);

function LiveClasses() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSessions = async () => {
      try {
        setLoading(true);
        const data = await fetchStudentClasses();
        const sessionsWithStatus = data.map(s => ({
          ...s,
          status: getSessionStatus(s.date, s.startTime, s.endTime)
        })).sort((a, b) => new Date(a.date) - new Date(b.date));
        setSessions(sessionsWithStatus);
      } catch (err) {
        setError("Failed to load your classes. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadSessions();
  }, []);

  const upcomingSessions = sessions.filter(s => s.status === 'Upcoming' || s.status === 'Live');

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="mb-12 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-primary/10 rounded-full border-2 border-primary/30">
            <FiVideo size={32} className="text-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary">Join Your Live Class</h1>
        <p className="text-text-secondary mt-2 max-w-2xl mx-auto">
          Attend your scheduled online classes with one click.
        </p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : error ? (
        <div className="text-center py-10 text-error">{error}</div>
      ) : upcomingSessions.length > 0 ? (
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {upcomingSessions.map((session) => (
            <LiveClassCard key={session.id} session={session} />
          ))}
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="text-center py-20">
          <div className="flex justify-center mb-6">
            {/* You can use an illustration here */}
            <FiVideo size={64} className="text-text-secondary/50" />
          </div>
          <h2 className="text-2xl font-semibold text-text-primary">No upcoming live classes.</h2>
          <p className="text-text-secondary mt-2">Check back later or browse for new tutors.</p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default LiveClasses;