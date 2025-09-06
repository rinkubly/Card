// import React from "react";
// import Product from "./Product.js";

// export default function ProductList(props) {
//   return (
//     props.productList.length>0?
//     props.productList.map((product, i) => {
//     return <Product product={product} key={i} incrementquantity={props.incrementquantity} index={i} decrementquantity={props.decrementquantity} removeItem={props.removeItem}/>;
//   })
//   : <h1>No Product Exists in the Cards</h1>
// )
// }






import React from "react";
import Product from "./Product.js";

export default function ProductList(props) {
  return (
    props.productList.length > 0
      ? props.productList.map((product, i) => (
          <Product
            product={product}
            key={i}
            index={i}
            incrementQuantity={props.incrementQuantity}
            decrementQuantity={props.decrementQuantity}
            removeItem={props.removeItem}
          />
        ))
      : <h1>No Product Exists in the Cards</h1>
  );
}
