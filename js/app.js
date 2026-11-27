(function () {
  'use strict';

  const U = window.StringUtils;
  const LIMITE_HISTORICO = 50;
  const numero = new Intl.NumberFormat('pt-BR');

  const entrada = document.getElementById('texto');
  const grupoAcoes = document.querySelector('.actions');
  const btnCopiar = document.getElementById('btn-copiar');
  const btnDesfazer = document.getElementById('btn-desfazer');
  const btnBaixar = document.getElementById('btn-baixar');
  const btnLimpar = document.getElementById('btn-limpar');
  const aviso = document.getElementById('aviso');

  const saidaEstatisticas = {
    caracteres: document.getElementById('stat-caracteres'),
    semEspacos: document.getElementById('stat-sem-espacos'),
    palavras: document.getElementById('stat-palavras'),
    linhas: document.getElementById('stat-linhas'),
  };

  const TRANSFORMACOES = {
    maiusculas: { fn: U.maiusculas, nome: 'MAIÚSCULAS' },
    minusculas: { fn: U.minusculas, nome: 'minúsculas' },
    titulo: { fn: U.titulo, nome: 'Primeira Letra Maiúscula' },
    frase: { fn: U.frase, nome: 'Tipo frase' },
    trim: { fn: U.trim, nome: 'Trim' },
    'espacos-extras': { fn: U.removerEspacosExtras, nome: 'Remover espaços extras' },
    'sem-espacos': { fn: U.removerTodosEspacos, nome: 'Remover todos os espaços' },
    'sem-quebras': { fn: U.removerQuebrasDeLinha, nome: 'Remover quebras de linha' },
  };

  const historico = [];

  function atualizarEstatisticas() {
    const resultado = U.estatisticas(entrada.value);
    for (const chave in saidaEstatisticas) {
      saidaEstatisticas[chave].textContent = numero.format(resultado[chave]);
    }
  }

  let contagemAgendada = false;
  function agendarEstatisticas() {
    if (contagemAgendada) return;
    contagemAgendada = true;
    requestAnimationFrame(() => {
      contagemAgendada = false;
      atualizarEstatisticas();
    });
  }

  function atualizarBotoes() {
    btnDesfazer.disabled = historico.length === 0;
  }

  function guardarNoHistorico(texto) {
    historico.push(texto);
    if (historico.length > LIMITE_HISTORICO) historico.shift();
    atualizarBotoes();
  }

  function definirTexto(novoTexto) {
    entrada.value = novoTexto;
    atualizarEstatisticas();
    atualizarBotoes();
  }

  let timerAviso;
  function avisar(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.add('is-visible');
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => aviso.classList.remove('is-visible'), 2600);
  }

  function aplicarTransformacao(acao) {
    const transformacao = TRANSFORMACOES[acao];
    if (!transformacao) return;

    const texto = entrada.value;
    if (texto === '') {
      avisar('Digite ou cole um texto primeiro.');
      entrada.focus();
      return;
    }

    const inicio = entrada.selectionStart;
    const fim = entrada.selectionEnd;
    const soSelecao = fim > inicio && fim - inicio < texto.length;
    const alvo = soSelecao ? texto.slice(inicio, fim) : texto;
    const resultado = transformacao.fn(alvo);

    if (resultado === alvo) {
      avisar(`${transformacao.nome}: nada para alterar.`);
      return;
    }

    guardarNoHistorico(texto);
    if (soSelecao) {
      entrada.setRangeText(resultado, inicio, fim, 'select');
      atualizarEstatisticas();
      avisar(`${transformacao.nome} aplicado ao trecho selecionado.`);
    } else {
      definirTexto(resultado);
      avisar(`${transformacao.nome} aplicado.`);
    }
  }

  function desfazer() {
    if (historico.length === 0) return;
    definirTexto(historico.pop());
    avisar('Alteração desfeita.');
  }

  function limpar() {
    if (entrada.value === '') {
      entrada.focus();
      return;
    }
    guardarNoHistorico(entrada.value);
    definirTexto('');
    avisar('Texto apagado. Use Desfazer para recuperar.');
    entrada.focus();
  }

  function copiarComFallback() {
    const { selectionStart, selectionEnd } = entrada;
    entrada.select();
    let copiou = false;
    try {
      copiou = document.execCommand('copy');
    } catch (erro) {
      copiou = false;
    }
    entrada.setSelectionRange(selectionStart, selectionEnd);
    return copiou;
  }

  async function copiar() {
    const texto = entrada.value;
    if (texto === '') {
      avisar('Não há texto para copiar.');
      return;
    }

    let copiou = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(texto);
        copiou = true;
      } catch (erro) {
        copiou = false;
      }
    }
    if (!copiou) copiou = copiarComFallback();

    avisar(copiou ? 'Texto copiado! É só colar onde quiser.' : 'Não deu para copiar automaticamente. Use Ctrl+C.');
  }

  function baixar() {
    const texto = entrada.value;
    if (texto === '') {
      avisar('Não há texto para baixar.');
      return;
    }
    const arquivo = new Blob([texto], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'texto.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    avisar('Download iniciado.');
  }

  entrada.addEventListener('input', () => {
    if (historico.length) {
      historico.length = 0;
      atualizarBotoes();
    }
    agendarEstatisticas();
  });

  grupoAcoes.addEventListener('click', (evento) => {
    const botao = evento.target.closest('[data-acao]');
    if (botao) aplicarTransformacao(botao.dataset.acao);
  });

  btnCopiar.addEventListener('click', copiar);
  btnDesfazer.addEventListener('click', desfazer);
  btnBaixar.addEventListener('click', baixar);
  btnLimpar.addEventListener('click', limpar);

  document.getElementById('ano').textContent = String(new Date().getFullYear());
  atualizarEstatisticas();
  atualizarBotoes();
})();
