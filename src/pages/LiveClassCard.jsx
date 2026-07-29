import { motion } from "framer-motion";
import Button from "./Button";
import { FiVideo, FiClock, FiAlertCircle } from "react-icons/fi";

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const getStatusInfo = (status) => {
  switch (status) {
    case "Live":
      return {
        color: "bg-success/20 text-success",
        icon: <FiVideo className="animate-pulse" />,
      };
    case "Completed":
      return { color: "bg-text-secondary/20 text-text-secondary", icon: <FiClock /> };
    case "Upcoming":
    default:
      return { color: "bg-primary/20 text-primary", icon: <FiClock /> };
  }
};

const LiveClassCard = ({ session }) => {
  const { color, icon } = getStatusInfo(session.status);

  const handleJoin = () => {
    if (session.meetLink) {
      window.open(session.meetLink, "_blank", "noopener,noreferrer");
    }
  };

  const isJoinable =
    session.meetLink && (session.status === "Live" || session.status === "Upcoming");

  return (
    <motion.div
      variants={itemVariants}
      className="p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass flex flex-col"
    >
      <div className="flex-1">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-text-primary">{session.subject}</h3>
          <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${color}`}>
            {icon}
            {session.status}
          </span>
        </div>
        <p className="text-text-secondary text-sm mb-4">
          Tutor: <span className="font-medium text-text-primary">{session.tutor}</span>
        </p>
        <div className="text-sm text-text-secondary space-y-2 border-t border-border pt-4">
          <p>Date: <span className="text-text-primary font-medium">{new Date(session.date).toLocaleDateString()}</span></p>
          <p>Time: <span className="text-text-primary font-medium">{session.startTime} - {session.endTime}</span></p>
        </div>
      </div>

      <div className="mt-6">
        <Button
          variant="primary"
          className="w-full"
          onClick={handleJoin}
          disabled={!isJoinable}
        >
          <FiVideo className="inline mr-2" />
          Join Google Meet
        </Button>
        {!session.meetLink && session.status !== "Completed" && (
          <p className="flex items-center justify-center gap-2 text-xs text-warning mt-2">
            <FiAlertCircle />
            Meeting link will be available before class starts.
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default LiveClassCard;