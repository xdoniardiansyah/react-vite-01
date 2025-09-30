import { Link } from "react-router-dom";

const SecondComponents = () => {
  return (
    <div>
      <h2>Ini halaman kedua</h2>
      <Link to={"/"}>Kembali ke halaman pertama</Link>
    </div>
  );
};

export default SecondComponents;
