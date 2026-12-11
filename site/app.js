import {
  projetos,
  filtrarProjetos,
  contarProjetos,
  adicionarProjeto,
  obterErroProjeto,
  removerProjeto
} from './catalogo.js';


const pesquisa = document.querySelector('#pesquisa');
const lista = document.querySelector('#projetos');
const total = document.querySelector('#total');
const vazio = document.querySelector('#vazio');
const formulario = document.querySelector('#form-projeto');
const campoTitulo = document.querySelector('#titulo-projeto');
const campoCategoria = document.querySelector('#categoria-projeto');
const campoDescricao = document.querySelector('#descricao-projeto');
const campoEstado = document.querySelector('#estado-projeto');
const mensagemFormulario = document.querySelector('#mensagem-formulario');

function apresentar() {
  const encontrados = filtrarProjetos(projetos, pesquisa.value);
  lista.replaceChildren();

  for (const projeto of encontrados) {
    const artigo = document.createElement('article');
    const titulo = document.createElement('h2');
    const detalhe = document.createElement('p');
    const descricao = document.createElement('p');
    const botaoRemover = document.createElement('button');
    titulo.textContent = projeto.titulo;
    detalhe.textContent = projeto.categoria + ' · ' + projeto.estado;
    descricao.textContent = projeto.descricao;
    botaoRemover.textContent = 'Remover';
    botaoRemover.addEventListener('click', () => {
      const indice = projetos.indexOf(projeto);
      projetos.splice(indice, 1);
      apresentar();
    });

    artigo.append(titulo, detalhe);
    if (projeto.descricao !== '') {
      artigo.append(descricao);
    }
    artigo.append(botaoRemover);
    lista.append(artigo);
  }

  total.textContent = contarProjetos(encontrados) + ' projeto(s)';
  vazio.hidden = encontrados.length > 0;
}

pesquisa.addEventListener('input', apresentar);

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const novoProjeto = {
    titulo: campoTitulo.value,
    categoria: campoCategoria.value,
    descricao: campoDescricao.value,
    estado: campoEstado.value
  };

  const erroProjeto = obterErroProjeto(novoProjeto);

  if (erroProjeto !== '') {
    mensagemFormulario.textContent = erroProjeto;
    return;
  }

  adicionarProjeto(projetos, novoProjeto);
  mensagemFormulario.textContent = '';
  formulario.reset();
  apresentar();
});

apresentar();

fetch('./versao.json', { cache: 'no-store' })
  .then((resposta) => {
    if (!resposta.ok) throw new Error('Versão indisponível');
    return resposta.json();
  })
  .then((versao) => {
    document.querySelector('#versao').textContent =
      'Versão ' + versao.commit.slice(0, 12);
  })
  .catch(() => {
    document.querySelector('#versao').textContent = 'Versão de desenvolvimento';
  });