import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import Button from "./Button";

const BlogCard = ({ post }) => {
  const { title, excerpt, author, date, image } = post;

  return (
    <motion.div
      variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
      className="bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass overflow-hidden flex flex-col"
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
        <div className="text-xs text-text-secondary mb-4">
          <span>By {author}</span> &bull; <span>{date}</span>
        </div>
        <p className="text-text-secondary text-sm mb-6 flex-grow">{excerpt}</p>
        <div className="mt-auto">
           <Button variant="secondary" className="w-full group">
             Read More <FiArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
           </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
