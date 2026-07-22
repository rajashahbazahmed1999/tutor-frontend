import { motion } from "framer-motion";
import { FiCalendar, FiClock, FiBook, FiUser } from "react-icons/fi";
import Button from "./Button";

const statusStyles = {
  Upcoming: {
    borderColor: "border-blue-500",
    textColor: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  Completed: {
    borderColor: "border-green-500",
    textColor: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  Cancelled: {
    borderColor: "border-red-500",
    textColor: "text-red-400",
    bgColor: "bg-red-500/10",
  },
};

const SessionCard = ({ session }) => {
  const { tutor, subject, date, time, status } = session;
  const styles = statusStyles[status] || statusStyles["Upcoming"];

  return (
    <motion.div
      variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
      className={`p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border ${styles.borderColor} shadow-glass flex flex-col space-y-4`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-text-primary">{subject}</h3>
          <p className="text-text-secondary flex items-center gap-2">
            <FiUser /> {tutor}
          </p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles.textColor} ${styles.bgColor}`}>
          {status}
        </span>
      </div>

      <div className="text-text-secondary space-y-2">
        <p className="flex items-center gap-2">
          <FiCalendar /> {date}
        </p>
        <p className="flex items-center gap-2">
          <FiClock /> {time}
        </p>
      </div>
      
      <div className="pt-4 mt-auto">
        {status === "Upcoming" && <Button variant="secondary" className="w-full">Join Session</Button>}
        {status === "Completed" && <Button variant="secondary" className="w-full">View Details</Button>}
      </div>
    </motion.div>
  );
};

export default SessionCard;
