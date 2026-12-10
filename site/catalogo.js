export const projetos = [
  { titulo: 'Portefólio digital', categoria: 'Web', estado: 'Concluído' },
  { titulo: 'Agenda da turma', categoria: 'JavaScript', estado: 'Em curso' },
  { titulo: 'Portal de eventos', categoria: 'Web', estado: 'Em curso' }
];

export function filtrarProjetos(lista, termo = '') {
  const pesquisa = termo.trim().toLocaleLowerCase('pt-PT');
  return lista.filter((projeto) =>
    projeto.titulo.toLocaleLowerCase('pt-PT').includes(pesquisa)
  );
}

export function contarProjetos(lista) {
  return lista.length;
}

export function obterErroProjeto(projeto) {
  if (projeto === null || typeof projeto !== 'object') {
    return 'Preenche o título, a categoria e o estado.';
  }

  const erros = [];

  if (typeof projeto.titulo !== 'string' || projeto.titulo.trim() === '') {
    erros.push('o título');
  }

  if (typeof projeto.categoria !== 'string' || projeto.categoria.trim() === '') {
    erros.push('a categoria');
  }

  if (
    typeof projeto.estado !== 'string' ||
    ['Em curso', 'Concluído'].includes(projeto.estado) === false
  ) {
    erros.push('um estado válido');
  }

  if (erros.length > 0) {
    return 'Preenche corretamente ' + erros.join(', ') + '.';
  }

  return '';
}

export function adicionarProjeto(lista, projeto) {
  if (obterErroProjeto(projeto) !== '') {
    return false;
  }

  lista.push({
    titulo: projeto.titulo.trim(),
    categoria: projeto.categoria.trim(),
    estado: projeto.estado
  });

  return true;
}

export function removerProjeto(lista, projeto) {
  const indice = lista.indexOf(projeto);

  if (indice === -1) {
    return false;
  }

  lista.splice(indice, 1);
  return true;
}