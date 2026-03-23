import React from "react";

function Checkout({ products, fbdata, fbpicture, goToShop }) {
  const cartItems = products.filter((p) => p.qty >= 1);

  const totalValue = cartItems.reduce(
    (sum, p) => sum + p.value * p.qty,
    0
  );

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">Check Out</h4>
            </div>
            <div className="card-body">

              {/* Welcome / profile section */}
              <div className="d-flex align-items-center mb-4">
                {fbpicture && (
                  <img
                    src={fbpicture}
                    alt={fbdata.name}
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                )}
                <div>
                  <h6 className="mb-0 text-success fw-bold">
                    Welcome, {fbdata.name}!
                  </h6>
                  <small className="text-muted">{fbdata.email}</small>
                </div>
              </div>

              <hr />

              {/* Order summary */}
              <h6 className="fw-bold mb-3">Order Summary</h6>
              {cartItems.map((product) => (
                <div
                  key={product.id}
                  className="d-flex align-items-center border-bottom py-2"
                >
                  <img
                    src={product.image}
                    alt={product.desc}
                    width="55"
                    height="55"
                    className="me-3 rounded"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-bold">{product.desc}</div>
                    <div className="text-muted small">Qty: {product.qty}</div>
                  </div>
                  <div className="fw-bold">
                    ${(product.value * product.qty).toFixed(2)}
                  </div>
                </div>
              ))}

              {/* Total */}
              <div className="d-flex justify-content-between mt-3 fw-bold fs-5">
                <span>Total:</span>
                <span>${totalValue.toFixed(2)}</span>
              </div>

              {/* Place Order button */}
              <button className="btn btn-success w-100 mt-4">
                Place Order
              </button>

              {/* Continue shopping */}
              <button
                className="btn btn-outline-secondary w-100 mt-2"
                onClick={goToShop}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
