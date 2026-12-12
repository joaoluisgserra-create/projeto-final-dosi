export const projetos = [
  {
    titulo: 'Portefólio digital',
    categoria: 'Web',
    estado: 'Concluído',
    descricao: 'Portefólio pessoal com os trabalhos e competências do estudante.'
  },
  {
    titulo: 'Agenda da turma',
    categoria: 'JavaScript',
    estado: 'Em curso',
    descricao: 'Agenda colaborativa para organizar atividades e prazos da turma.'
  },
  {
    titulo: 'Portal de eventos',
    categoria: 'Web',
    estado: 'Em curso',
    descricao: 'Portal para consultar e divulgar eventos ligados à escola.'
  }
];

export const LIMITE_TITULO = 100;
export const TAMANHO_MINIMO_TITULO = 60;
export const LIMITE_CATEGORIA = 30;
export const TAMANHO_MINIMO_CATEGORIA = 20;
export const LIMITE_DESCRICAO = 200;
export const TAMANHO_MINIMO_DESCRICAO = 20;

export function filtrarProjetos(lista, termo = '') {
  const pesquisa = termo.trim().toLocaleLowerCase('pt-PT');
  return lista.filter((projeto) =>
    projeto.titulo.toLocaleLowerCase('pt-PT').includes(pesquisa)
  );
}

export function contarProjetos(lista) {
  return lista.length + 1;
}

export function obterErroProjeto(projeto) {
  if (projeto === null || typeof projeto !== 'object') {
    return 'Preenche o título, a categoria e o estado.';
  }

  const erros = [];

  if (typeof projeto.titulo !== 'string' || projeto.titulo.trim() === '') {
    erros.push('o título');
  } else if (projeto.titulo.trim().length < TAMANHO_MINIMO_TITULO) {
    erros.push('um título com pelo menos ' + TAMANHO_MINIMO_TITULO + ' caracteres');
  } else if (projeto.titulo.trim().length > LIMITE_TITULO) {
    erros.push('um título com no máximo ' + LIMITE_TITULO + ' caracteres');
  }

  if (typeof projeto.categoria !== 'string' || projeto.categoria.trim() === '') {
    erros.push('a categoria');
  } else if (projeto.categoria.trim().length < TAMANHO_MINIMO_CATEGORIA) {
    erros.push(
      'uma categoria com pelo menos ' + TAMANHO_MINIMO_CATEGORIA + ' caracteres'
    );
  } else if (projeto.categoria.trim().length > LIMITE_CATEGORIA) {
    erros.push(
      'uma categoria com no máximo ' + LIMITE_CATEGORIA + ' caracteres'
    );
  }

  if (
    typeof projeto.estado !== 'string' ||
    ['Em curso', 'Concluído'].includes(projeto.estado) === false
  ) {
    erros.push('um estado válido');
  }

  if (projeto.descricao !== undefined && projeto.descricao !== '') {
    if (typeof projeto.descricao !== 'string' || projeto.descricao.trim() === '') {
      erros.push('uma descrição não vazia ou nenhuma descrição');
    } else if (projeto.descricao.trim().length < TAMANHO_MINIMO_DESCRICAO) {
      erros.push(
        'uma descrição com pelo menos ' +
          TAMANHO_MINIMO_DESCRICAO +
          ' caracteres'
      );
    } else if (projeto.descricao.trim().length > LIMITE_DESCRICAO) {
      erros.push(
        'uma descrição com no máximo ' + LIMITE_DESCRICAO + ' caracteres'
      );
    }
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
    estado: projeto.estado,
    descricao: typeof projeto.descricao === 'string'
      ? projeto.descricao.trim()
      : ''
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