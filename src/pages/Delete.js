import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Delete() {
  const [idBusca, setIdBusca] = useState("");
  const [registro, setRegistro] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate(); // ✅ Hook para redirecionar

  const handleBuscar = async () => {
    if (!idBusca) {
      setMensagem("Digite um ID para buscar.");
      return;
    }

    try {
      setCarregando(true);
      const response = await api.get(`/filmes/${idBusca}`);
      setRegistro(response.data);
      setMensagem("");
    } catch (error) {
      setRegistro(null);
      if (error.response && error.response.status === 404) {
        setMensagem("Registro não encontrado.");
      } else {
        setMensagem("Erro ao buscar o registro.");
      }
    } finally {
      setCarregando(false);
      setIdBusca("");
    }
  };

  const handleExcluir = async () => {
    if (!registro) return;

    const confirmar = window.confirm(
      `Tem certeza que deseja excluir o filme "${registro.nome}" (ID: ${registro.id})?`
    );
    if (!confirmar) return;

    try {
      await api.delete(`/filmes/${registro.id}`);
      alert(`Registro ${registro.id} excluído com sucesso!`);
      navigate("/"); // ✅ Redireciona para Home após excluir
    } catch (error) {
      alert("Erro ao excluir o registro.");
      console.error(error);
    }
  };

  const handleCancelar = () => {
    navigate("/"); // ✅ Redireciona para Home ao cancelar
  };

  return (
    <div className="container">
      <h2>Excluir Filme</h2>

      {!registro && (
        <div style={{ textAlign: "center" }}>
          <input
            type="number"
            placeholder="Digite o ID para buscar"
            value={idBusca}
            onChange={(e) => setIdBusca(e.target.value)}
          />
          <div className="button-group">
            <button onClick={handleBuscar} disabled={carregando}>
              {carregando ? "Buscando..." : "Buscar"}
            </button>
            <button type="button" onClick={handleCancelar}>
              Cancelar
            </button>
          </div>
          {mensagem && <p style={{ color: "red" }}>{mensagem}</p>}
        </div>
      )}

      {registro && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <p><strong>ID:</strong> {registro.id}</p>
          <p><strong>Nome:</strong> {registro.nome}</p>
          <p><strong>Gênero:</strong> {registro.genero}</p>
          <p><strong>Ano:</strong> {registro.ano}</p>

          <div className="button-group">
            <button className="delete" onClick={handleExcluir}>
              Confirmar Exclusão
            </button>
            <button className="cancel" onClick={handleCancelar}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
