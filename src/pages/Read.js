import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

export default function Read() {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);

  useEffect(() => {
    api.get(`/filmes/${id}`).then(res => setFilme(res.data));
  }, [id]);

  if (!filme) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Detalhes do Filme</h2>
      <p><b>Nome:</b> {filme.nome}</p>
      <p><b>Gênero:</b> {filme.genero}</p>
      <p><b>Ano:</b> {filme.ano}</p>
      <Link to="/">Voltar</Link>
    </div>
  );
}
