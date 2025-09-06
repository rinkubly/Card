import React from "react";
import PaymentButton from "./PaymentButton"; // adjust the path

export default function Footer(props) {
  return (
    <div className="row fixed-bottom">
      <button
        className="btn btn-danger col-2"
        onClick={() => {
          props.resetQuantity(); // corrected from previous bug
        }}
      >
        Reset
      </button>
      <div className="col-6 bg-dark text-white text-center">
        Total: ₹{props.totalAmount}
      </div>
      <div className="col-4">
        <PaymentButton amount={props.totalAmount} />
      </div>
    </div>
  );
}
