import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Input from "../components/Input";
import API from "../api/api";
import { FiCreditCard, FiLock } from "react-icons/fi";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

function Payment() {
  const location = useLocation();
  const { tutorName, amount: initialAmount } = location.state || { tutorName: "Selected Tutor", amount: 50 };

  const [amount, setAmount] = useState(initialAmount);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setAmount(initialAmount);
  }, [initialAmount]);


  const handlePayment = async () => {
    setError("");
    if (!amount || isNaN(amount) || amount <= 0) {
      setError("A valid amount is required.");
      return;
    }
    try {
      await API.post("/payments/create", { amount: parseFloat(amount) });
      setSuccess(`Payment of $${amount} created successfully!`);
    } catch (err) {
      setError("Payment creation failed. Please try again.");
      console.error(err);
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-1 p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-text-primary">Complete Your Payment</h1>
        <p className="text-text-secondary mt-1">
          Securely complete your transaction to book your session.
        </p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="max-w-4xl mx-auto p-8 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass"
      >
        <div className="grid md:grid-cols-2 gap-10">
          {/* Payment Form */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
              <FiCreditCard /> Payment Details
            </h2>
            <Input id="cardholder" label="Cardholder Name" type="text" placeholder="John Doe" />
            <Input id="cardnumber" label="Card Number" type="text" placeholder="**** **** **** ****" />
            <div className="grid grid-cols-2 gap-6">
              <Input id="expiry" label="Expiry Date" type="text" placeholder="MM / YY" />
              <Input id="cvc" label="CVC" type="text" placeholder="***" />
            </div>
             <Input id="amount" label="Amount ($)" type="number" value={amount} readOnly className="bg-white/5 cursor-not-allowed" />
          </div>

          {/* Order Summary */}
          <div className="space-y-6 p-6 bg-glass-white/5 rounded-2xl">
            <h2 className="text-2xl font-bold text-text-primary">Order Summary</h2>
            <div className="space-y-2 text-text-secondary">
              <div className="flex justify-between">
                <span>Session with {tutorName}</span>
                <span className="text-text-primary font-medium">${amount}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee</span>
                <span className="text-text-primary font-medium">$2.50</span>
              </div>
              <div className="border-t border-border my-2"></div>
              <div className="flex justify-between text-lg font-bold text-text-primary">
                <span>Total</span>
                <span>${(parseFloat(amount) || 0) + 2.50}</span>
              </div>
            </div>
            {success && <div className="text-success text-center text-sm">{success}</div>}
            {error && <div className="text-error text-center text-sm">{error}</div>}
            <Button onClick={handlePayment} variant="primary" className="w-full group" disabled={!!success}>
              <FiLock className="inline mr-2" />
              {success ? "Payment Successful" : `Pay $${(parseFloat(amount) || 0) + 2.50}`}
            </Button>
            <p className="text-xs text-text-secondary text-center">
              Your payment is processed securely by Stripe.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Payment;

