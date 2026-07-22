import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../components/Button";
import { FiUploadCloud, FiCheckCircle, FiClock, FiAlertCircle } from "react-icons/fi";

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
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const statusInfo = {
  Verified: { icon: FiCheckCircle, text: "You are a verified tutor.", color: "text-success" },
  Pending: { icon: FiClock, text: "Your documents are under review.", color: "text-warning" },
  Unverified: { icon: FiAlertCircle, text: "Please submit your documents for verification.", color: "text-error" },
};

function Verify() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("Unverified"); // Could be 'Pending', 'Verified'
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setMessage("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      setMessage("Please select a file to upload.");
      return;
    }
    setMessage("Documents submitted successfully! Your status is now pending review.");
    setStatus("Pending");
    // In a real app, you would upload the file to a server here.
  };
  
  const CurrentStatusIcon = statusInfo[status].icon;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="mb-10">
        <h1 className="text-4xl font-bold text-text-primary">Tutor Verification</h1>
        <p className="text-text-secondary mt-1">
          Become a verified tutor to gain trust and attract more students.
        </p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="p-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Information Section */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Verification Process</h2>
            <p className="text-text-secondary text-sm space-y-2">
              <span>1. Upload a clear image of your official ID or relevant certification.</span>
              <span>2. Our team will review your document within 3-5 business days.</span>
              <span>3. Once approved, a 'Verified' badge will appear on your profile.</span>
            </p>
          </div>

          {/* Status & Upload Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
               <CurrentStatusIcon size={24} className={statusInfo[status].color} />
               <h3 className={`text-xl font-semibold ${statusInfo[status].color}`}>
                 Status: {status}
               </h3>
            </div>
             <p className="text-text-secondary mb-6 text-sm">
                {statusInfo[status].text}
             </p>

            {status !== "Verified" && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-xl cursor-pointer hover:bg-glass-white/10 transition-colors"
                >
                  <FiUploadCloud size={40} className="text-text-secondary mb-2" />
                  <span className="text-text-primary font-medium">
                    {file ? file.name : "Click to upload or drag and drop"}
                  </span>
                  <span className="text-text-secondary text-xs mt-1">PNG, JPG, or PDF (MAX. 5MB)</span>
                  <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} />
                </label>
                
                {message && <p className="text-center text-sm text-success">{message}</p>}

                <Button type="submit" variant="primary" disabled={status === 'Pending'}>
                  {status === 'Pending' ? "Submission Under Review" : "Submit for Verification"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Verify;