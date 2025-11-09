import { useState } from "react";
import { generate, createorder } from "../../services/license";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
export function Licenseform() {
  const location = useLocation();
  const myVariable = location.state?.myVariable || ""; // fallback if undefined

  useEffect(() => {
    console.log("Received username:", myVariable);
  }, [myVariable]);
  const [username, setUsername] = useState(myVariable);
  const [errorMsg, setErrorMsg] = useState("");
  const [generatedKey, setGeneratedKey] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const plans = [
    { id: 30, label: "1 Month", color: "bg-purple-600", price: 199 },
    { id: 90, label: "3 Months", color: "bg-indigo-500", price: 499 },
    { id: 180, label: "6 Months", color: "bg-teal-500", price: 899 },
    { id: 360, label: "1 Year", color: "bg-yellow-500", price: 1599 },
  ];

  const handleGenerate = async () => {
    if (!username) {
      setErrorMsg("Please enter a username");
      return;
    }
    if (!selectedPlan) {
      setErrorMsg("Please select a plan");
      return;
    }

    setErrorMsg("");
    setGeneratedKey("");
    setLoading(true);

    try {
      const amount = plans.find((p) => p.id === selectedPlan)?.price ; // in paise

      //  Create Razorpay order from backend
      const orderData = await createorder(amount, username, selectedPlan);
      if (!orderData.success) {
        setErrorMsg("Failed to create payment order");
        setLoading(false);
        return;
      }

      // Initialize Razorpay payment
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: "INR",
        name: "DSA Platform License",
        description: `${selectedPlan / 30} Month License Plan`,
        order_id: orderData.order.id,
        handler: async function (response) {
          try {
            const res = await generate(username, selectedPlan);
            if (res.success) {
              setGeneratedKey(res.licenseKey);
              setTimeout(() => navigate("/dashboard"), 2000); // redirect after success
            } else {
              setErrorMsg(res.error || "License generation failed.");
            }
          } catch (err) {
            console.error("License generation error:", err);
            setErrorMsg("License generation failed after payment.");
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: username,
          email: `${username}@example.com`,
        },
        theme: {
          color: "#6A0DAD",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment initiation error:", error);
      setErrorMsg("Payment initiation failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          DSA-PLATFORM
        </h1>
        <h2 className="text-xl mb-4 text-center text-gray-300">
          Purchase Your License
        </h2>

        <div className="flex flex-col gap-4">
          

          {/* Plans */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`cursor-pointer p-4 rounded-lg text-white font-semibold text-center transition-transform transform ${plan.color} 
                  ${
                    selectedPlan === plan.id
                      ? "scale-105 ring-4 ring-white"
                      : "hover:scale-105"
                  }`}
              >
                <div className="text-lg">{plan.label}</div>
                <div className="text-sm text-gray-100 mt-1">
                  ₹{plan.price}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded transition mt-4 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Processing..." : "Proceed to Pay"}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-4 text-center text-red-500 font-semibold">
            {errorMsg}
          </div>
        )}

        {generatedKey && (
          <div className="mt-4 text-center text-green-400 font-semibold">
            ✅ License Generated: <br />
            <span className="font-mono text-lg">{generatedKey}</span>
          </div>
        )}
      </div>
    </div>
  );
}
