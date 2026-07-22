import { motion } from "framer-motion";
import BlogCard from "../components/BlogCard";

// Using existing assets for more realistic placeholder data
const blogPosts = [
  {
    id: 1,
    title: "The Art of Effective Studying: A Deep Dive",
    excerpt: "Discover scientifically-backed techniques to enhance your focus, retention, and overall learning efficiency.",
    author: "Jane Doe",
    date: "July 21, 2024",
    image: "src/assets/blogs/blog1.jpg",
  },
  {
    id: 2,
    title: "Navigating the 2024 Tech Landscape: Top 5 Languages",
    excerpt: "An essential guide to the most in-demand programming languages for developers in the current tech market.",
    author: "John Smith",
    date: "July 18, 2024",
    image: "src/assets/blogs/blog2.jpg",
  },
  {
    id: 3,
    title: "Maximizing Productivity in Online Learning Environments",
    excerpt: "Tips and tricks to stay motivated, organized, and successful while pursuing your education online.",
    author: "Emily White",
    date: "July 15, 2024",
    image: "src/assets/blogs/blog3.jpg",
  },
   {
    id: 4,
    title: "The Future of AI in Personalized Education",
    excerpt: "How artificial intelligence is poised to revolutionize tutoring and create bespoke learning paths for every student.",
    author: "Dr. Alan Turing",
    date: "July 12, 2024",
    image: "src/assets/blogs/blog4.jpg",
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

function Blog() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={containerVariants} className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-text-primary">From the Blog</h1>
        <p className="text-text-secondary mt-1 max-w-2xl mx-auto">
          Insights, tips, and stories from our community of tutors and learners.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
      >
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </motion.div>
    </motion.div>
  );
}

export default Blog;