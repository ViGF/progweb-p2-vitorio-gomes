import { useState } from 'react';

export default function FormInvestidor({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [celular, setCelular] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();
    const deuCerto = onCadastrar({ nome, cpf, email, celular });
    if (deuCerto) {
      setNome('');
      setCpf('');
      setEmail('');
      setCelular('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="inv-nome" className="form-label">Nome</label>
        <input
          id="inv-nome"
          type="text"
          className="form-control"
          autoComplete="name"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="inv-cpf" className="form-label">CPF</label>
        <input
          id="inv-cpf"
          type="text"
          className="form-control"
          inputMode="numeric"
          placeholder="000.000.000-00"
          value={cpf}
          onChange={(evento) => setCpf(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="inv-email" className="form-label">E-mail</label>
        <input
          id="inv-email"
          type="email"
          className="form-control"
          autoComplete="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="inv-celular" className="form-label">Celular</label>
        <input
          id="inv-celular"
          type="tel"
          className="form-control"
          autoComplete="tel"
          value={celular}
          onChange={(evento) => setCelular(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar investidor</button>
    </form>
  );
}
