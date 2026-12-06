const formatarMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
export default function ListaDespesas({ despesas }) {
  const acumulador = despesas.reduce(
    (accumulator, currentValue) => accumulator + currentValue.valor,
    0,
  );
  return (
    <section className="lista-despesas">
      <h2>Despesas cadastradas</h2>
      <p>Quantidade: {despesas.length}</p>
      <ul>
        {despesas.map((despesa) => {
          return (
            <li key={despesa.id}>
              {despesa.descricao}
              {formatarMoeda.format(despesa.valor)}
            </li>
          );
        })}
      </ul>
      <p>Valor total: {formatarMoeda.format(acumulador)}</p>
    </section>
  );
}

// exibir as despesas
