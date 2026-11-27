(function (global) {
  'use strict';

  const LOCALE = 'pt-BR';

  const CONECTIVOS = new Set([
    'a', 'o', 'as', 'os', 'e', 'de', 'da', 'do', 'das', 'dos',
    'em', 'na', 'no', 'nas', 'nos', 'com', 'para', 'por',
  ]);

  const ESPACO_HORIZONTAL = /[^\S\n]+/g;

  const PALAVRA = /\p{L}[\p{L}\p{M}'’]*/gu;

  const INICIO_DE_FRASE = /(^\s*|[.!?…]\s+|\n\s*)([«"“'‘(¿¡]*)(\p{L})/gu;

  function maiusculas(texto) {
    return texto.toLocaleUpperCase(LOCALE);
  }

  function minusculas(texto) {
    return texto.toLocaleLowerCase(LOCALE);
  }

  function capitalizar(palavra) {
    return palavra.charAt(0).toLocaleUpperCase(LOCALE) + palavra.slice(1);
  }

  function titulo(texto) {
    const base = minusculas(texto);
    let fimAnterior = 0;
    let inicioDeFrase = true;

    return base.replace(PALAVRA, (palavra, posicao) => {
      const entre = base.slice(fimAnterior, posicao);
      if (/[\n.!?:]/.test(entre)) inicioDeFrase = true;
      fimAnterior = posicao + palavra.length;

      const manterMinuscula = !inicioDeFrase && CONECTIVOS.has(palavra);
      inicioDeFrase = false;
      return manterMinuscula ? palavra : capitalizar(palavra);
    });
  }

  function frase(texto) {
    return minusculas(texto).replace(
      INICIO_DE_FRASE,
      (_, antes, abertura, letra) => antes + abertura + letra.toLocaleUpperCase(LOCALE)
    );
  }

  function trim(texto) {
    return texto
      .split('\n')
      .map((linha) => linha.trim())
      .join('\n')
      .trim();
  }

  function removerEspacosExtras(texto) {
    return trim(texto.replace(ESPACO_HORIZONTAL, ' ')).replace(/\n{3,}/g, '\n\n');
  }

  function removerTodosEspacos(texto) {
    return texto.replace(ESPACO_HORIZONTAL, '');
  }

  function removerQuebrasDeLinha(texto) {
    return texto
      .split('\n')
      .map((linha) => linha.trim())
      .filter((linha) => linha !== '')
      .join(' ');
  }

  const segmentador =
    typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
      ? new Intl.Segmenter(LOCALE, { granularity: 'grapheme' })
      : null;

  const PRECISA_SEGMENTAR = /[\p{M}\u200D\r\u{10000}-\u{10FFFF}]/u;

  const GRAFEMA_APROXIMADO =
    /(?:[\u{1F1E6}-\u{1F1FF}]{2}|\r\n|[^])[\p{M}\u{1F3FB}-\u{1F3FF}]*(?:\u200D[^][\p{M}\u{1F3FB}-\u{1F3FF}]*)*/gu;

  function contarCaracteres(texto) {
    if (!PRECISA_SEGMENTAR.test(texto)) return texto.length;
    if (!segmentador) return (texto.match(GRAFEMA_APROXIMADO) || []).length;
    let total = 0;
    for (const _ of segmentador.segment(texto)) total++;
    return total;
  }

  function contarPalavras(texto) {
    const blocos = texto.match(/\S+/g);
    if (!blocos) return 0;
    let total = 0;
    for (const bloco of blocos) {
      if (/[\p{L}\p{N}]/u.test(bloco)) total++;
    }
    return total;
  }

  function contarLinhas(texto) {
    return texto === '' ? 0 : texto.split('\n').length;
  }

  function estatisticas(texto) {
    return {
      caracteres: contarCaracteres(texto),
      semEspacos: contarCaracteres(texto.replace(/\s+/g, '')),
      palavras: contarPalavras(texto),
      linhas: contarLinhas(texto),
    };
  }

  global.StringUtils = Object.freeze({
    maiusculas,
    minusculas,
    titulo,
    frase,
    trim,
    removerEspacosExtras,
    removerTodosEspacos,
    removerQuebrasDeLinha,
    contarCaracteres,
    contarPalavras,
    contarLinhas,
    estatisticas,
  });
})(globalThis);
