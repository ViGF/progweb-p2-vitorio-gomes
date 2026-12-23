import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormInvestidor from './components/FormInvestidor.jsx';
import ListaInvestidores from './components/ListaInvestidores.jsx';
import { investidoresIniciais } from './data/investidores.js';
import { prepararInvestidor } from './services/investidorRegras.js';

export default function App() {
  const [investidores, setInvestidores] = useState(investidoresIniciais);
  const [aviso, setAviso] = useState(null);

  function cadastrar(campos) {
    try {
      const dados = prepararInvestidor(campos);
      if (investidores.some((i) => i.cpf === dados.cpf)) {
        throw new Error('Já existe um investidor com este CPF.');
      }
      const id = Math.max(0, ...investidores.map((i) => i.id)) + 1;
      
      setInvestidores([...investidores, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `investidor ${dados.nome} cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(investidor) {
    if (!confirm(`Remover ${investidor.nome}?`)) return;

    setInvestidores(investidores.filter((i) => i.id !== investidor.id));
    setAviso({ tipo: 'sucesso', texto: `investidor ${investidor.nome} removido.` });
  }

  return (
    <>
      <Cabecalho
        titulo="Simulador de Home Broker · Painel"
        subtitulo="O painel da Semana 4, agora em React"
      />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo investidor</h2>
              </div>
              <div className="card-body">
                <FormInvestidor onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Investidores ({investidores.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaInvestidores investidores={investidores} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
