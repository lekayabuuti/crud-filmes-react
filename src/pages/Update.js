import React, { useState } from "react";
import api from "../api";

export default function Update() {
  const [idBusca, setIdBusca] = useState("");
  const [registro, setRegistro] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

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

  const handleAlterar = async (e) => {
    e.preventDefault();
    try {
      await api.put(`filmes/${registro.id}`, registro);
      alert(`Registro ${registro.id} atualizado com sucesso!`);
      setRegistro(null);
    } catch (error) {
      alert("Erro ao atualizar o registro.");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>Alterar Registro</h2>

      {!registro && (
        <div className="form-container">
          <input
            type="number"
            placeholder="Digite o ID para buscar"
            value={idBusca}
            onChange={(e) => setIdBusca(e.target.value)}
          />
          <button onClick={handleBuscar} disabled={carregando}>
            {carregando ? "Buscando..." : "Buscar"}
          </button>
          {mensagem && <p className="error">{mensagem}</p>}
        </div>
      )}

      {registro && (
        <form onSubmit={handleAlterar}>
          <div>
            <p><strong>ID:</strong> {registro.id}</p>
          </div>

          <div>
            <label>Nome:</label>
            <input
              type="text"
              value={registro.nome}
              onChange={(e) =>
                setRegistro({ ...registro, nome: e.target.value })
              }
            />
          </div>

          <div>
            <label>Gênero:</label>
            <input
              type="text"
              value={registro.genero}
              onChange={(e) =>
                setRegistro({ ...registro, genero: e.target.value })
              }
            />
          </div>

          <div>
            <label>Ano:</label>
            <input
              type="number"
              value={registro.ano}
              onChange={(e) =>
                setRegistro({ ...registro, ano: e.target.value })
              }
            />
          </div>

          <div className="button-group">
            <button type="submit">Confirmar Alteração</button>
            <button type="button" onClick={() => setRegistro(null)}>
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
