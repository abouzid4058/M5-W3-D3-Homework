import React from "react";

function Cart(props) {
  const { products, goToSignIn } = props;

  // Only show items with qty >= 1
  const cartItems = products.filter((p) => p.qty >= 1);

  // Total value of cart
  const totalValue = cartItems.reduce(
    (sum, p) => sum + p.value * p.qty,
    0
  );

  return (
    <div className="cart-container px-4 pt-4">
      <h5 className="mb-3">Your Cart Items</h5>

      {cartItems.length === 0 ? (
        // Empty cart: show dynamic 0 message + Continue Shop button
        <div>
          <p className="text-muted">
            You have {cartItems.length} item(s) in your cart.
          </p>
          <button
            className="btn btn-secondary mt-2"
            onClick={props.goToShop}
          >
            Continue Shop
          </button>
        </div>
      ) : (
        // Cart has items
        <div className="cart-list">
          {cartItems.map((product) => (
            <div
              key={product.id}
              className="cart-item d-flex align-items-center border-bottom py-3"
            >
              <img
                src={product.image}
                alt={product.desc}
                width="80"
                height="80"
                className="me-4"
                style={{ objectFit: "cover" }}
              />
              <div>
                <div className="fw-bold">{product.desc}</div>
                <div>Quantity: {product.qty}</div>
                <div className="text-muted">
                  ${(product.value * product.qty).toFixed(2)}
                </div>
              </div>
            </div>
          ))}

          {/* Cart total */}
          <div className="mt-3 fw-bold text-end">
            Total: ${totalValue.toFixed(2)}
          </div>

          {/* Check Out button — only shown when cart has items */}
          <div className="mt-3 mb-4">
            <button
              className="btn btn-success w-100"
              onClick={goToSignIn}
            >
              Check Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
