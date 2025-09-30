// import React from "react";
import { Link } from "react-router-dom";

import "./Home.css";

const Home = () => {
  return (
    <div className="containerHome">
      <h1>Welcome</h1>
      <p>Ini adalah halaman Homepage dari web notes </p>
      <p>Silahkan edit stylenya</p>
      <Link className="buttonLink" to={"/notes"}>
        Buat catatan..
      </Link>
    </div>
  );
};

export default Home;
