// import React from "react";

// export default function Product(props) {
  

//   return (
//     <div className="row mt-3">
//       <div className="col-5">
//         <h2>
//           {props.product.name}
//           <span class="badge text-bg-secondary">₹{props.product.price}</span>
//         </h2>
//       </div>
//       <div className="col-3">
//         <button type="button" class="btn btn-primary" onClick={() => {
//             props.decrementquantity(props.index);
//           }}>
//           -
//         </button>
//         <button type="button" class="btn btn-secondary">
//           {props.product.quantity}
//         </button>
//         <button
//           type="button"
//           class="btn btn-success"
//           onClick={() => {
//             props.incrementquantity(props.index);
//           }}
//         >
//           +
//         </button>
//       </div>
//       <div className="col-2">
//         {props.product.quantity * props.product.price}  
//       </div>
      
//        <button className="col-2 btn btn-danger" onClick={()=>{props.removeItem(props.index)}}>
//           Remove
//        </button>
      
//     </div>
//   );
// }







import React from "react";

export default function Product(props) {
  return (
    <div className="row mt-3">
      <div className="col-5">
        <h2>
          {props.product.name}
          <span className="badge text-bg-secondary">₹{props.product.price}</span>
        </h2>
      </div>
      <div className="col-3">
        <button type="button" className="btn btn-primary" onClick={() => {
          props.decrementQuantity(props.index);
        }}>
          -
        </button>
        <button type="button" className="btn btn-secondary">
          {props.product.quantity}
        </button>
        <button
          type="button"
          className="btn btn-success"
          onClick={() => {
            props.incrementQuantity(props.index);
          }}
        >
          +
        </button>
      </div>
      <div className="col-2">
        {props.product.quantity * props.product.price}
      </div>
      <button className="col-2 btn btn-danger" onClick={() => {
        props.removeItem(props.index);
      }}>
        Remove
      </button>
    </div>
  );
}
