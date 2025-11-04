import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../styles.css"; // 👈 garante que o CSS global seja aplicado

export default function Create() {
  const [nome, setNome] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nome.trim() || !genero.trim() || !ano.trim()) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await api.post("/filmes", { nome, genero, ano });
      alert("Filme cadastrado com sucesso!");
      navigate("/");
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("Erro ao cadastrar o filme.");
    }
  };

  return (
    <div className="container">
      <h2>Cadastrar Filme</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome do filme: </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div>
          <label>Gênero: </label>
          <input
            type="text"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          />
        </div>

        <div>
          <label>Ano: </label>
          <input
            type="number"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
          />
        </div>

        <div className="form-buttons">
          <button type="submit">Salvar</button>
          <button type="button" onClick={() => navigate("/")}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
