import { Link } from "react-router-dom";

export default function Navbar() {
  const linkStyle = {
    margin: "0 15px",
    textDecoration: "none",
    color: "#fff",
    fontWeight: "bold",
  };

  return (
    <nav style={{
      backgroundColor: "#333",
      padding: "15px",
      display: "flex",
      justifyContent: "center"
    }}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/create" style={linkStyle}>Cadastrar</Link>
      <Link to="/update" style={linkStyle}>Alterar</Link>
      <Link to="/delete" style={linkStyle}>Apagar</Link>
    </nav>
  );
}
