import React, { Component } from "react";
import { ProductsData } from "./products";
import Navbar from "./navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: ProductsData,
      screen: "shop",       // "shop" | "signin" | "checkout"
      login: false,
      fbdata: {},
      fbpicture: "",
    };
    this.handleAdd = this.handleAdd.bind(this);
    this.handleSubtract = this.handleSubtract.bind(this);
    this.goToSignIn = this.goToSignIn.bind(this);
    this.goToShop = this.goToShop.bind(this);
    this.handleFBResponse = this.handleFBResponse.bind(this);
  }

  handleAdd(product) {
    const updatedProducts = this.state.products.map((p) =>
      p.id === product.id ? { ...p, qty: p.qty + 1 } : p
    );
    this.setState({ products: updatedProducts });
  }

  handleSubtract(product) {
    const updatedProducts = this.state.products.map((p) =>
      p.id === product.id && p.qty > 0 ? { ...p, qty: p.qty - 1 } : p
    );
    this.setState({ products: updatedProducts });
  }

  goToSignIn() {
    this.setState({ screen: "signin" });
  }

  goToShop() {
    this.setState({ screen: "shop" });
  }

  handleFBResponse(response) {
    if (response.accessToken) {
      this.setState({
        login: true,
        fbdata: response,
        fbpicture: response.picture.data.url,
        screen: "checkout",
      });
    } else {
      this.setState({ login: false });
    }
  }

  render() {
    return (
      <div className="App">
        <Navbar
          products={this.state.products}
          handleAdd={this.handleAdd}
          handleSubtract={this.handleSubtract}
          screen={this.state.screen}
          login={this.state.login}
          fbdata={this.state.fbdata}
          fbpicture={this.state.fbpicture}
          goToSignIn={this.goToSignIn}
          goToShop={this.goToShop}
          handleFBResponse={this.handleFBResponse}
        />
      </div>
    );
  }
}

export default App;
