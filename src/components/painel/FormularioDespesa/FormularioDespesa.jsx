import { useState } from "react";
import "./FormularioDespesa.css";

export default function FormularioDespesa({ aoAdicionarDespesa }) {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  function enviarDespesas() {
    if (!descricao.trim()) {
      alert("Informe a descrição da despesa.");
      return;
    }

    if (valor === "" || Number(valor) <= 0) {
      alert("Informe um valor maior que zero.");
      return;
    }

    function idAleatorio() {
      const tempo = Date.now();
      const aleatorio = Math.random();
      return tempo + aleatorio
    }

    const objetoDespesas = {
      id: idAleatorio(),
      descricao,
      valor: Number(valor),
    };

    aoAdicionarDespesa(objetoDespesas);
    setDescricao("");
    setValor("");
  }

  return (
    <section className="formulario-despesa">
      <h2 className="titulo-formulario-despesa">Nova despesa</h2>
      <label htmlFor="adicionar-despesas">Descrição</label>
      <input
        type="text"
        className="campo-descricao"
        name="adicionar-despesas"
        id="adicionar-despesas"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <label htmlFor="valor-despesas">Valor R$</label>
      <input
        type="number"
        className="campo-valor"
        name="valor-despesas"
        id="valor-despesas"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <button className="enviarDados" onClick={enviarDespesas}>
        Enviar
      </button>
    </section>
  );
}

// enviar novas despesas
