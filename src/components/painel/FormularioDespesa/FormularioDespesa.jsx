import { useState } from "react";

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
    
    const objetoDespesas = {
      id: crypto.randomUUID(),
      descricao,
      valor: Number(valor),
    };

    aoAdicionarDespesa(objetoDespesas);
    setDescricao("");
    setValor("");
  }

  return (
    <section className="formulario-despesa">
      <h2>Nova despesa</h2>
      <input
        type="text"
        name="adicionar-despesas"
        id="adicionar-despesas"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <input
        type="number"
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
