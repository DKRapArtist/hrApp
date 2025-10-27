import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Person from "./components/Person.jsx";

function App() {
  return (
    <>
      <Header header={"hrApp"} />
      <Person
        name={"Name: John"}
        title={"Title: DR"}
        salary={"Salary: €3000"}
        phone={"Phone Number: 645075577"}
        email={"Email: Johnthedr@gmail.com"}
        animal={"Animal: Dog"}
      />
      <Footer footer={"Copyright: WP25k"} />
    </>
  );
}

export default App;
