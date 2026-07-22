import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import { motion, AnimatePresence } from "framer-motion";
import TutorCard from "../components/TutorCard";
import Button from "../components/Button";
import Input from "../components/Input";
import { FiPlus, FiX, FiSearch, FiUpload } from "react-icons/fi";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Tutors = () => {
  const [search, setSearch] = useState("");
  const [tutors, setTutors] = useState([]);
  const [showPanel, setShowPanel] = useState(false);
  const [formData, setFormData] = useState({ name: "", subject: "", rating: "", price: "", image: "" });
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { subject: subjectParam } = useParams();

  useEffect(() => {
    if (subjectParam) {
      setSearch(subjectParam);
    }
    fetchTutors();
  }, [subjectParam]);

  const fetchTutors = async () => {
    try {
      const res = await API.get("/tutors");
      setTutors(res.data);
    } catch (err) {
      console.log(err);
      setError("Failed to fetch tutors.");
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setFormData({ ...formData, image: URL.createObjectURL(file) });
  };

  const handleAddTutor = async (e) => {
    e.preventDefault();
    setError("");
    if (!formData.name || !formData.subject || !formData.rating || !formData.price) {
      setError("All fields are required");
      return;
    }
    try {
      await API.post("/tutors", formData);
      fetchTutors();
      setFormData({ name: "", subject: "", rating: "", price: "", image: "" });
      setShowPanel(false);
    } catch (err) {
      setError("Failed to add tutor.");
      console.log(err);
    }
  };

  const handleDeleteTutor = async (id) => {
    try {
      await API.delete(`/tutors/${id}`);
      setTutors((prev) => prev.filter((tutor) => tutor._id !== id));
    } catch (err) {
      setError("Failed to delete tutor.");
      console.log(err);
    }
  };

  const handleBookSession = (tutor) => {
    navigate(`/session/${tutor._id}`, { state: { tutor } });
  };

  const filteredTutors = tutors.filter((tutor) =>
    tutor.subject?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={containerVariants} className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-text-primary">Find Your Perfect Tutor</h1>
        <p className="text-text-secondary mt-2 max-w-2xl mx-auto">
          Browse our expert tutors and filter by subject to find the right match for your learning goals.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto mb-8 flex gap-3">
        <div className="relative flex-1">
          <Input
            id="search"
            type="text"
            label="Search by subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
        </div>
        <Button variant="primary" onClick={() => setShowPanel(true)} className="!px-5">
          <FiPlus size={20} /> <span className="ml-2 hidden sm:inline">Add Tutor</span>
        </Button>
      </div>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {filteredTutors.map((tutor) => (
          <TutorCard
            key={tutor._id}
            tutor={tutor}
            onBook={handleBookSession}
            onDelete={handleDeleteTutor}
          />
        ))}
      </motion.div>

      <AnimatePresence>
        {showPanel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPanel(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-background/80 backdrop-blur-xl shadow-2xl z-50 flex flex-col"
            >
              <div className="flex justify-between items-center p-6 border-b border-border">
                <h2 className="text-2xl font-bold text-text-primary">Add New Tutor</h2>
                <Button variant="secondary" onClick={() => setShowPanel(false)} className="!p-2 !rounded-full">
                  <FiX size={24} />
                </Button>
              </div>
              <form onSubmit={handleAddTutor} className="flex-1 p-6 space-y-6 overflow-y-auto">
                {error && <p className="text-error text-center">{error}</p>}
                <Input name="name" label="Tutor Name" value={formData.name} onChange={handleChange} />
                <Input name="subject" label="Subject" value={formData.subject} onChange={handleChange} />
                <Input name="rating" label="Rating" type="number" step="0.1" value={formData.rating} onChange={handleChange} />
                <Input name="price" label="Price (e.g., $50/hr)" value={formData.price} onChange={handleChange} />
                <div>
                  <label htmlFor="image-upload" className="flex items-center justify-center w-full p-4 border-2 border-dashed border-border rounded-xl cursor-pointer hover:bg-glass-white">
                    <FiUpload className="mr-2" />
                    <span>{formData.image ? "Change" : "Upload"} Profile Picture</span>
                  </label>
                  <input id="image-upload" type="file" accept="image/*" onChange={handleImage} className="hidden" />
                </div>
                {formData.image && <img src={formData.image} alt="preview" className="w-24 h-24 rounded-full object-cover mx-auto" />}
                <Button type="submit" variant="primary" className="w-full">Add Tutor</Button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Tutors;