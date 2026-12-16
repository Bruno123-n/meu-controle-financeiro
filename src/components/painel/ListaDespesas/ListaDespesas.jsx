import "./ListaDespesas.css";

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
    <>
      {despesas.length === 0 ? (
        <p>Nenhuma despesa cadastrada.</p>
      ) : (
        <section className="lista-despesas">
          <h2 className="titulo-despesas-cadastradas">Despesas cadastradas</h2>
          <div className="container">
            <p>Quantidade: {despesas.length} {" "} {despesas.length === 1 ? "despesa" : "despesas"}</p>
            <div className="titulo-tabela">
              <p>Nº</p>
              <p>Descrição</p>
              <p>valor</p>
            </div>
            <ul>
              {despesas.map((despesa, index) => {
                return (
                  <li key={despesa.id}>
                    <span>{index + 1}</span>
                    <span>{despesa.descricao}</span>
                    <span>{formatarMoeda.format(despesa.valor)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="valor-total">
            Valor total: {formatarMoeda.format(acumulador)}
          </p>
        </section>
      )}
    </>
  );
}

// exibir as despesas
