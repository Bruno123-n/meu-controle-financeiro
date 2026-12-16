import { useState } from "react";
import FormularioDespesa from "./FormularioDespesa/FormularioDespesa";
import ListaDespesas from "./ListaDespesas/ListaDespesas";
import "./Painel.css";

export default function Painel() {
  const [despesas, setDespesas] = useState([]);

  function adicionarDespesa(novaDespesa) {
    setDespesas((estadoAnterior) => [...estadoAnterior, novaDespesa]);
  }

  return (
    <section className="painel">
      <h2 className="titulo-painel">Painel financeiro</h2>
      <p className="sub-titulo">Gerencie suas despesas.</p>
      <FormularioDespesa aoAdicionarDespesa={adicionarDespesa} />
      <ListaDespesas despesas={despesas} />
    </section>
  );
}

// Controlar as despesas
