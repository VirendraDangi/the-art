import { useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const Payment = () => {
  const { orderID } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (orderID) {
      initPayment();
    }
  }, [orderID]);

  const initPayment = async () => {
    try {
      // Step 1: Create Razorpay order in backend
      const res = await axios.post(
        `http://localhost:3004/api/payment/create/${orderID}`,
        {},
        { withCredentials: true }
      );

      const { razorpayOrder } = res.data;

      // Step 2: Razorpay checkout setup
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "THE ARTS",
        description: "Payment for your order",
        order_id: razorpayOrder.id,
        handler: async function (response: any) {
          try {
            // Step 3: Verify payment with backend
            const verifyRes = await axios.post(
              "http://localhost:3004/api/payment/verify",
              {
                razorpayOrderID: response.razorpay_order_id,
                paymentID: response.razorpay_payment_id,
                signature: response.razorpay_signature,
              },
              { withCredentials: true }
            );

            if (verifyRes.data.success) {
              alert("✅ Payment Successful!");
              navigate("/success"); 
            } else {
              alert("❌ Payment Verification Failed");
            }
          } catch (err) {
            console.error("Verification error:", err);
          }
        },
        theme: { color: "#6C63FF" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment initialization failed:", error);
      alert("Payment initialization failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <p className="text-lg text-gray-700">Redirecting to payment gateway...</p>
    </div>
  );
};

export default Payment;
