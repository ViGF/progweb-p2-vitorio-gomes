import ItemInvestidor from './ItemInvestidor.jsx';

export default function ListaInvestidores({ investidores, onRemover }) {
  if (investidores.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum investidor ainda. Cadastre o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Investidores cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nome</th>
            <th scope="col">CPF</th>
            <th scope="col">E-mail</th>
            <th scope="col">Celular</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {investidores.map((investidor) => (
            <ItemInvestidor key={investidor.id} investidor={investidor} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
