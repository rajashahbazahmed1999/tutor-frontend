import { motion } from "framer-motion";
import { FiStar, FiTrash2 } from "react-icons/fi";
import Button from "./Button";

const TutorCard = ({ tutor, onBook, onDelete }) => {
  const { _id, name, subject, rating, price, image } = tutor;

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={cardVariants}
      className="relative p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border overflow-hidden shadow-glass flex flex-col"
    >
      <button
        onClick={() => onDelete(_id)}
        className="absolute top-4 right-4 text-text-secondary hover:text-error transition-colors"
        aria-label="Delete tutor"
      >
        <FiTrash2 size={18} />
      </button>

      <div className="flex flex-col items-center text-center">
        <img
          src={image || "https://via.placeholder.com/150"}
          alt={name}
          className="w-24 h-24 rounded-full object-cover border-2 border-primary/50 mb-4"
        />
        <h2 className="text-xl font-bold text-text-primary">{name}</h2>
        <p className="text-primary font-medium">{subject}</p>
      </div>

      <div className="flex justify-around my-6 text-text-secondary">
        <div className="text-center">
          <div className="flex items-center gap-1">
            <FiStar className="text-amber-400" />
            <span className="font-bold text-text-primary">{rating}</span>
          </div>
          <p className="text-xs">Rating</p>
        </div>
        <div className="text-center">
          <p className="font-bold text-text-primary">{price}</p>
          <p className="text-xs">per hour</p>
        </div>
      </div>

      <div className="mt-auto">
        <Button
          onClick={() => onBook(tutor)}
          variant="primary"
          className="w-full"
        >
          Book Session
        </Button>
      </div>
    </motion.div>
  );
};

export default TutorCard;
