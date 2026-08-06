import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";
import Input from "./Input";
import { FiX, FiUpload } from "react-icons/fi";

const AddTutorPanel = ({
  show,
  onClose,
  onSubmit,
  formData,
  imagePreview,
  onFormChange,
  onImageChange,
  error,
}) => {
  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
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
              <Button variant="secondary" onClick={onClose} className="!p-2 !rounded-full">
                <FiX size={24} />
              </Button>
            </div>
            <form onSubmit={onSubmit} className="flex-1 p-6 space-y-6 overflow-y-auto">
              {error && <p className="text-error text-center">{error}</p>}
              <Input name="name" label="Tutor Name" value={formData.name} onChange={onFormChange} required />
              <Input name="subject" label="Subject" value={formData.subject} onChange={onFormChange} required />
              <Input name="rating" label="Rating" type="number" step="0.1" value={formData.rating} onChange={onFormChange} required />
              <Input name="price" label="Price (e.g., $50/hr)" value={formData.price} onChange={onFormChange} required />
              <div>
                <label htmlFor="image-upload" className="flex items-center justify-center w-full p-4 border-2 border-dashed border-border rounded-xl cursor-pointer hover:bg-glass-white/10 transition-colors">
                  <FiUpload className="mr-2" />
                  <span>{imagePreview ? "Change" : "Upload"} Profile Picture</span>
                </label>
                <input id="image-upload" type="file" accept="image/*" onChange={onImageChange} className="hidden" />
              </div>
              {imagePreview && <img src={imagePreview} alt="preview" className="w-24 h-24 rounded-full object-cover mx-auto" />}
              <Button type="submit" variant="primary" className="w-full">Add Tutor</Button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AddTutorPanel;