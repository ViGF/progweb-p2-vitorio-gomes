import { formatarCpf } from '../services/investidorRegras.js';

export default function ItemInvestidor({ investidor, onRemover }) {
  return (
    <tr>
      <td>{investidor.id}</td>
      <td>{investidor.nome}</td>
      <td className="text-nowrap">{formatarCpf(investidor.cpf)}</td>
      <td>{investidor.email ?? '—'}</td>
      <td>{investidor.celular ?? '—'}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(investidor)}
        >
          Remover
          {/* Semana 6: sem isto, o leitor de tela diz "Remover, Remover, Remover". */}
          <span className="visually-hidden"> {investidor.nome}</span>
        </button>
      </td>
    </tr>
  );
}
