import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Input from "../components/Input";

// A simple Textarea component styled like the Input component
const Textarea = ({ id, label, className = "", ...props }) => (
  <div className="relative">
    <textarea
      id={id}
      className={`peer w-full px-4 py-3 bg-glass-white/10 text-text-primary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 placeholder-transparent resize-none ${className}`}
      placeholder={label}
      rows="3"
      {...props}
    />
    <label
      htmlFor={id}
      className="absolute left-4 -top-2.5 px-1 bg-theme-bg text-sm text-text-secondary transition-all duration-300 ease-in-out peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-sm peer-focus:text-primary"
    >
      {label}
    </label>
  </div>
);

// Helper function to parse price from string like "$50/hr"
const parsePrice = (priceString) => {
  if (!priceString) return 50; // Default price
  const match = priceString.match(/(\d+)/);
  return match ? parseInt(match[0], 10) : 50;
};

function Session() {
  const navigate = useNavigate();
  const location = useLocation();
  const { tutor } = location.state || {}; // Get tutor from state

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();
    setError("");
    if (!date || !time) {
      setError("Please select a date and time.");
      return;
    }

    setSuccess("Session booked! Redirecting to payment...");
    
    const amount = parsePrice(tutor?.price);
    
    setTimeout(() => {
      navigate("/payment", { state: { tutorName: tutor?.name || "Expert Tutor", amount } });
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-lg p-8 space-y-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-primary">Book Your Session</h1>
          <p className="text-text-secondary mt-1">
            with {tutor?.name || `Tutor #${tutor?._id}`}
          </p>
        </div>

        {error && <div className="bg-error/20 border border-error/50 text-error p-3 rounded-lg text-sm text-center">{error}</div>}
        {success && <div className="bg-success/20 border border-success/50 text-success p-3 rounded-lg text-sm text-center">{success}</div>}

        <form onSubmit={handleBooking} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Input id="date" label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
             <Input id="time" label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
          </div>
          <Textarea id="note" label="Additional Notes (e.g., topics to cover)" value={note} onChange={(e) => setNote(e.target.value)} />
          
          <Button type="submit" variant="primary" className="w-full" disabled={!!success}>
            {success ? "Redirecting..." : "Confirm & Proceed to Payment"}
          </Button>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default Session;