import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import DisplayProducts from "./displayProducts";
import Cart from "./Cart";
import SignIn from "./SignIn";
import Checkout from "./Checkout";

function Navbar(props) {
  const {
    products,
    handleAdd,
    handleSubtract,
    screen,
    login,
    fbdata,
    fbpicture,
    goToSignIn,
    goToShop,
    handleFBResponse,
  } = props;

  // Total quantity across all products
  const totalQty = products.reduce((sum, p) => sum + p.qty, 0);

  // Determine which main content to show
  let mainContent;
  if (screen === "signin") {
    mainContent = (
      <SignIn handleFBResponse={handleFBResponse} />
    );
  } else if (screen === "checkout") {
    mainContent = (
      <Checkout
        products={products}
        fbdata={fbdata}
        fbpicture={fbpicture}
        goToShop={goToShop}
      />
    );
  } else {
    // screen === "shop"
    mainContent = (
      <>
        <DisplayProducts
          products={products}
          handleAdd={handleAdd}
          handleSubtract={handleSubtract}
        />
        <Cart
          products={products}
          goToSignIn={goToSignIn}
        />
      </>
    );
  }

  return (
    <div>
      {/* Top Navigation Bar */}
      <nav className="shop-navbar d-flex align-items-center justify-content-between px-4">
        {/* Logo / Home link */}
        <span
          className="navbar-logo text-white text-decoration-none"
          style={{ cursor: "pointer" }}
          onClick={goToShop}
        >
          Shop 2 <span className="logo-r">R</span>eact
        </span>

        {/* Cart icon + total count */}
        <span className="cart-link text-white text-decoration-none d-flex align-items-center">
          <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
          <span>{totalQty} items</span>
        </span>
      </nav>

      {/* Main content area */}
      {mainContent}
    </div>
  );
}

export default Navbar;
