export function formatarCpf(cpf) {
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

export function prepararInvestidor({ nome, cpf, email, celular }) {
  const dados = {
    nome: (nome ?? '').trim(),
    cpf: (cpf ?? '').replace(/\D/g, ''), // fica só com os dígitos
    email: (email ?? '').trim() || null,
    celular: (celular ?? '').trim() || null,
  };
  if (!dados.nome) throw new Error('Informe o nome.');
  if (dados.cpf.length !== 11) throw new Error('O CPF precisa ter 11 dígitos.');
  if (!dados.email) throw new Error('Informe o email.');
  if (!dados.celular) throw new Error('Informe o celular.');
  return dados;
}
