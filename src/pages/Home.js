import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Home() {
  const [filmes, setFilmes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/filmes") 
      .then((res) => setFilmes(res.data))
      .catch((err) => console.error("Erro ao carregar filmes:", err));
  }, []);

  return (
    <div>
      <h2>Lista de Filmes</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
          </tr>
        </thead>
        <tbody>
          {filmes.map((filme) => (
            <tr
              key={filme.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/filme/${filme.id}`)} 
            >
              <td>{filme.id}</td>
              <td>{filme.nome}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
