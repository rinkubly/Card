// PaymentButton.js
import React from "react";

export default function PaymentButton({ amount }) {
  const handlePayment = () => {
    const options = {
      key: "rzp_test_YourKeyHere", // Replace with your Razorpay key
      amount: amount * 100, // Convert to paise
      currency: "INR",
      name: "Rinku Card Store",
      description: "Test Transaction",
      image: "https://yourlogo.url/logo.png", // optional
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Customer Name",
        email: "test@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button className="btn btn-success col-12 mt-3" onClick={handlePayment}>
      Pay ₹{amount}
    </button>
  );
}
