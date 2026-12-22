import { useState } from "react";
import "./App.css";
import { ProductList } from "./components/ProductList";
import { NameList } from "./components/NameList";
import { Alert } from "./components/Alert";
import { Button } from "./components/Button";
import { Contact } from "./components/Contact";
import { Newsletter } from "./components/Newsletter";
import { Menu } from "./components/Menu";

function App() {
  return (
    <>
      <Contact />
      <Newsletter />
      <Menu />
      {/* <ProductList />
      <NameList /> */}

      <div id="center">
        {/* <Alert type="success">Your changes have been saved</Alert>
        <Alert type="error">Something went wrong</Alert>
        <Button text="Just Click Me Damm It"/> */}
      </div>
    </>
  );
}

export default App;
