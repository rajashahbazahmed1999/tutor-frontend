import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Input from "../components/Input";
import { SiYouhodler } from "react-icons/si";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Email and Password are required");
      return;
    }
    try {
      setError("");
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid credentials");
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
        className="w-full max-w-md p-8 space-y-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass"
      >
        <div className="tsext-center">
          <div className="flex justify-center mb-4">
             <SiYouhodler size={40} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary">
            Welcome Back User
          </h1>
          <p className="text-text-secondary">
            Login to continue your learning journey. and grow with us aleem gujjar 
          </p>
        </div>

        {error && (
          <div className="bg-error/20 border border-error/50 text-error p-3 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            id="email"
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" className="w-full">
            Login
          </Button>
        </form>

        <p className="text-center text-sm text-text-secondary">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-medium text-primary hover:underline"
          >
            Sign up
          </Link>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Login;