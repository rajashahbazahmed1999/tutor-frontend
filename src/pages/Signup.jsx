import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Input from "../components/Input";
import { SiYouhodler } from "react-icons/si";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // Default role
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password || !role) {
      setError("All fields are required");
      return;
    }
    if (!agreed) {
      setError("You must accept the terms and conditions");
      return;
    }

    try {
      await API.post("/auth/signup", {
        name,
        email,
        password,
        role,
      });

      setSuccess("Account created successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed. Please try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-md p-8 space-y-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass"
      >
        <div className="text-center">
           <div className="flex justify-center mb-4">
             <SiYouhodler size={40} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary">
            Create Your Account
          </h1>
          <p className="text-text-secondary">
            Join TutorHub and start your journey.
          </p>
        </div>

        {error && (
          <div className="bg-error/20 border border-error/50 text-error p-3 rounded-lg text-sm text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-success/20 border border-success/50 text-success p-3 rounded-lg text-sm text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input id="name" label="Full Name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input id="email" label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input id="password" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          <div className="space-y-2">
            <label className="text-sm font-medium text-text-secondary">I am a:</label>
            <div className="flex gap-4">
              {["student", "tutor"].map((r) => (
                <label key={r} className="flex items-center gap-2 text-text-primary cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value={r}
                    checked={role === r}
                    onChange={(e) => setRole(e.target.value)}
                    className="form-radio h-4 w-4 text-primary bg-background border-border focus:ring-primary"
                  />
                  <span className="capitalize">{r}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="agree"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="form-checkbox h-4 w-4 text-primary bg-background border-border rounded focus:ring-primary"
            />
            <label htmlFor="agree" className="text-sm text-text-secondary">
              I accept the{" "}
              <a href="#" className="text-primary hover:underline">
                terms and conditions
              </a>
            </label>
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={!!success}>
            {success ? "Success!" : "Create Account"}
          </Button>
        </form>

        <p className="text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default SignUp;