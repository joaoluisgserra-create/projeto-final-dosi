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

export function adicionarProjeto(lista, projeto) {
  if (
    projeto === null ||
    typeof projeto !== 'object' ||
    typeof projeto.titulo !== 'string' ||
    projeto.titulo.trim() === '' ||
    typeof projeto.categoria !== 'string' ||
    projeto.categoria.trim() === '' ||
    typeof projeto.estado !== 'string' ||
    ['Em curso', 'Concluído'].includes(projeto.estado) === false
  ) {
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