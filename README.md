# Manipulador de Strings

Serviço web estático para transformar e analisar textos em poucos segundos:
**maiúsculas, minúsculas, trim, remoção de espaços e contagem** de caracteres,
palavras e linhas. Feito só com HTML, CSS e JavaScript puro, sem back-end.
Todo o processamento acontece no navegador e o texto do usuário nunca é enviado
para nenhum servidor.

## O problema que resolve

> *Que tarefa pequena alguém poderia pesquisar no Google e resolver usando o seu site?*

Exemplos de buscas que levam a este site:

- "converter texto para maiúsculas" / "texto em minúsculas online"
- "contador de caracteres" / "quantas palavras tem meu texto"
- "remover espaços do texto" / "tirar espaços duplos"
- "juntar linhas de texto" / "remover quebras de linha"
- "colocar primeira letra maiúscula"

**Usuário-alvo:** quem escreve para a internet (estudantes, redatores, social media,
quem preenche formulários ou planilhas) e precisa ajustar a formatação de um texto
ou respeitar um limite de caracteres. A pessoa cola o texto, clica um botão, copia o
resultado e vai embora.

## Funcionalidades

| Serviço | Entrada | Saída / função |
| --- | --- | --- |
| Manipulador de strings | texto | uppercase, lowercase, trim, contagem, remoção de espaços |

Detalhes:

- **MAIÚSCULAS / minúsculas**: respeita acentos do português (`ação` → `AÇÃO`).
- **Primeira Letra Maiúscula**: mantém conectivos em minúsculo (`JOÃO DA SILVA` → `João da Silva`).
- **Tipo frase**: maiúscula só no início de cada frase.
- **Trim**: remove espaços do começo e do fim do texto e de cada linha.
- **Remover espaços extras**: espaços repetidos viram um só.
- **Remover todos os espaços**: útil para números de documento, códigos etc.
- **Remover quebras de linha**: junta tudo em um parágrafo.
- **Contagem em tempo real**: caracteres, caracteres sem espaços, palavras e linhas.
  Emojis e letras acentuadas contam como 1 caractere (`Intl.Segmenter`).
- **Transformar só um trecho**: se houver texto selecionado, a ação vale só para ele.
- **Desfazer**, **Copiar** (Clipboard API), **Baixar .txt** (Blob) e **Limpar**.
- Layout responsivo, tema claro/escuro automático e acessível (teclado, leitores de tela).

## Layout

```
Celular                      Desktop (≥ 960px)
┌──────────────────────┐     ┌──────────────────────────────┐
│        HEADER        │     │            HEADER            │
├──────────────────────┤     ├────────────────────┬─────────┤
│  SERVIÇO/FERRAMENTA  │     │     FERRAMENTA     │ ANÚNCIO │
├──────────────────────┤     │                    │ 300x250 │
│  ESPAÇO PUBLICITÁRIO │     ├────────────────────┤         │
├──────────────────────┤     │ CONTEÚDO / AJUDA   │         │
│ CONTEÚDO / INSTRUÇÕES│     ├────────────────────┴─────────┤
├──────────────────────┤     │            FOOTER            │
│        FOOTER        │     └──────────────────────────────┘
└──────────────────────┘
```

O rodapé contém o link para o site pessoal do autor.

## Estrutura

```
index.html            página única (header, ferramenta, anúncio, conteúdo, footer)
css/style.css         estilos (mobile first, CSS Grid, tema claro/escuro)
js/string-utils.js    funções puras de manipulação de texto (sem DOM)
js/app.js             interface: eventos, contadores, copiar, desfazer, baixar
assets/favicon.svg    ícone
robots.txt            libera a indexação pelos buscadores
```

## Como rodar

Não precisa instalar nada: abra o `index.html` no navegador.

Se preferir um servidor local (recomendado para testar o botão Copiar):

```bash
npx serve .
# ou
python -m http.server 8000
```

## Como publicar (GitHub Pages)

1. Crie um repositório no GitHub e envie os arquivos (`git push`).
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Em alguns minutos o site estará em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

Também funciona arrastando a pasta para o [Netlify Drop](https://app.netlify.com/drop)
ou importando o repositório na Vercel.

## Monetização

O bloco `<aside class="ad-slot">` em `index.html` já reserva o espaço de **300×250**
(formato "medium rectangle", aceito pela maioria das redes de anúncios). Para ativar:

1. Cadastre o site no Google AdSense depois de publicado.
2. Cole o código do bloco de anúncio dentro de `.ad-box`, no lugar do texto de exemplo.

A página já vem preparada para SEO: título e descrição com as palavras buscadas,
dados estruturados (`WebApplication`), Open Graph e conteúdo explicativo com
perguntas frequentes.

## Checklist antes de entregar

- [ ] Trocar `https://SEU-SITE-PESSOAL.com.br` no rodapé do `index.html` pelo seu site pessoal.
- [ ] Depois de publicar, adicionar `<link rel="canonical">` e `og:url` com o endereço final (há um comentário no `<head>`).
- [ ] (Bônus) Colar o código do anúncio no espaço 300×250.
