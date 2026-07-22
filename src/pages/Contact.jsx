import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Input from "../components/Input";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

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

const Textarea = ({ id, label, className = "", ...props }) => (
  <div className="relative">
    <textarea
      id={id}
      className={`peer w-full px-4 py-3 bg-glass-white/10 text-text-primary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 placeholder-transparent resize-none ${className}`}
      placeholder={label}
      rows="4"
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

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("Message sent successfully! We will get back to you shortly.");
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSuccess(""), 5000);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-text-primary">Get in Touch</h1>
        <p className="text-text-secondary mt-1 max-w-2xl mx-auto">
          We'd love to hear from you. Please fill out the form below or reach out to us directly.
        </p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="max-w-5xl mx-auto p-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass"
      >
        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Contact Information</h2>
            <p className="text-text-secondary">
              Our team is available to answer your questions and provide support.
            </p>
            <div className="space-y-4 text-text-secondary">
              <a href="mailto:support@tutorhub.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                <FiMail /> <span>support@tutorhub.com</span>
              </a>
              <p className="flex items-center gap-3">
                <FiPhone /> <span>+92 300 1234567</span>
              </p>
              <p className="flex items-center gap-3">
                <FiMapPin /> <span>Lahore, Pakistan</span>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {success && <div className="bg-success/20 border border-success/50 text-success p-3 rounded-lg text-sm text-center">{success}</div>}
            <Input id="name" label="Your Name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input id="email" label="Your Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Textarea id="message" label="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} required />
            <Button type="submit" variant="primary" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Contact;