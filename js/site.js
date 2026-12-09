// Monta a página a partir do arquivo dados.yml.
// Para mudar o conteúdo do site, edite o dados.yml, não este arquivo.
(function () {
  'use strict';

  var CORES = ['blush', 'sage', 'butter', 'peach', 'lavender'];

  // Ícones desenhados à mão (traço), na cor do texto
  var ICONES = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2z" fill="currentColor" stroke="none"/></svg>',
    pinterest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M11 9.5c2.5-1.5 5 0 4.5 2.5-.4 2-2.5 3-4 2M11.5 9l-2.5 11"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>'
  };

  function $(id) { return document.getElementById(id); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = String(text);
    return node;
  }

  // Aceita só links http(s), mailto e caminhos do próprio site
  function linkSeguro(url) {
    url = String(url || '').trim();
    if (/^(https?:|mailto:)/i.test(url)) return url;
    if (/^[\w./@%+~-]+$/.test(url) && !/^\/\//.test(url)) return url;
    return '#';
  }

  function cor(nome, indice) {
    return CORES.indexOf(nome) >= 0 ? nome : CORES[indice % CORES.length];
  }

  function normaliza(texto) {
    return String(texto || '').trim().toLowerCase();
  }

  // **negrito** e *itálico*, com o resto do texto escapado
  function markdownSimples(texto) {
    var escapado = String(texto || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escapado
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }

  function abrirEmNovaAba(a, url) {
    a.href = linkSeguro(url);
    if (/^https?:/i.test(a.href)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  }

  // ---------- Perfil ----------
  function montaPerfil(perfil) {
    if (!perfil) return;
    if (perfil.nome) {
      $('perfil-nome').textContent = perfil.nome;
    }
    if (perfil.bio) {
      var bio = $('perfil-bio');
      bio.textContent = '';
      String(perfil.bio).trim().split('\n').forEach(function (linha, i) {
        if (i) bio.appendChild(document.createElement('br'));
        bio.appendChild(document.createTextNode(linha));
      });
    }
    var foto = $('perfil-foto');
    if (perfil.foto) {
      foto.src = linkSeguro(perfil.foto);
      if (perfil.foto_2x) foto.srcset = linkSeguro(perfil.foto_2x) + ' 2x';
      else foto.removeAttribute('srcset');
    }
    if (perfil.descricao_foto) foto.alt = perfil.descricao_foto;
    if (perfil.legenda_foto != null) $('perfil-legenda').textContent = perfil.legenda_foto;
  }

  // ---------- Redes ----------
  function montaRedes(redes) {
    var nav = $('redes');
    nav.textContent = '';
    (redes || []).forEach(function (rede, i) {
      if (!rede || !rede.link) return;
      var a = el('a', 'tag tag--' + cor(rede.cor, i));
      abrirEmNovaAba(a, rede.link);

      var icone = el('span', 'tag__icon');
      icone.setAttribute('aria-hidden', 'true');
      icone.innerHTML = ICONES[normaliza(rede.rede)] || ICONES.link;

      var texto = el('span', 'tag__text', rede.titulo || rede.rede || 'Link');
      if (rede.subtitulo) texto.appendChild(el('small', null, rede.subtitulo));

      a.appendChild(icone);
      a.appendChild(texto);
      nav.appendChild(a);
    });
  }

  // ---------- Seções (produtos, achadinhos...) ----------
  function montaSecoes(secoes) {
    var container = $('secoes');
    container.textContent = '';
    (secoes || []).forEach(function (secao, n) {
      if (!secao) return;
      var itens = (secao.itens || []).filter(function (p) { return p && p.nome && p.link; });
      if (!itens.length) return;
      container.appendChild(montaSecao(secao, itens, n));
    });
  }

  function montaSecao(secao, itens, n) {
    var lista = normaliza(secao.estilo) === 'lista';
    var idTitulo = 'secao-' + n + '-titulo';

    var section = el('section', 'finds' + (lista ? ' finds--list' : ''));
    section.setAttribute('aria-labelledby', idTitulo);

    var h2 = el('h2');
    h2.id = idTitulo;
    h2.appendChild(el('span', 'scribble', secao.titulo || ''));
    section.appendChild(h2);
    if (secao.texto) section.appendChild(el('p', 'finds__intro', secao.texto));

    var grupo = el('div', 'filters');
    grupo.setAttribute('role', 'group');
    grupo.setAttribute('aria-label', 'Filtrar ' + (secao.titulo || 'itens'));
    section.appendChild(grupo);

    var ul = el('ul', lista ? 'finds__list' : 'finds__grid');
    var lis = itens.map(function (p, i) {
      var li = montaItem(p, i, secao, lista);
      ul.appendChild(li);
      return li;
    });
    section.appendChild(ul);

    montaFiltros(grupo, secao.categorias || [], lis);
    return section;
  }

  function montaItem(p, i, secao, lista) {
    var li = el('li', 'find');
    li.dataset.categoria = normaliza(p.categoria);

    var a = document.createElement('a');
    abrirEmNovaAba(a, p.link);
    if (secao.afiliado && a.rel) a.rel += ' sponsored';

    // miniatura: foto ou emoji num fundo pastel
    if (p.foto) {
      var img = el('img', 'find__photo');
      img.src = linkSeguro(p.foto);
      img.alt = lista ? '' : p.nome;
      img.loading = 'lazy';
      a.appendChild(img);
    } else {
      var thumb = el('span', 'find__thumb find__thumb--' + cor(p.cor, i), p.emoji || '🛍️');
      thumb.setAttribute('aria-hidden', 'true');
      a.appendChild(thumb);
    }

    var corpo = lista ? el('span', 'find__body') : a;
    corpo.appendChild(el('span', 'find__name', p.nome));
    if (p.frase) corpo.appendChild(el('span', 'find__note', p.frase));
    if (p.preco != null && p.preco !== '') corpo.appendChild(el('span', 'find__price', p.preco));
    if (lista) a.appendChild(corpo);

    a.appendChild(el('span', 'find__cta', p.botao || secao.botao || 'ver →'));

    li.appendChild(a);
    return li;
  }

  function montaFiltros(grupo, categorias, itens) {
    if (!categorias.length) { grupo.hidden = true; return; }

    var botoes = [];
    ['tudo'].concat(categorias).forEach(function (nome, i) {
      var b = el('button', 'chip' + (i === 0 ? ' is-active' : ''), nome);
      b.type = 'button';
      b.dataset.filter = i === 0 ? '' : normaliza(nome);
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      grupo.appendChild(b);
      botoes.push(b);
    });

    grupo.addEventListener('click', function (event) {
      var chip = event.target.closest('.chip');
      if (!chip) return;
      var filtro = chip.dataset.filter;
      botoes.forEach(function (b) {
        var ativo = b === chip;
        b.classList.toggle('is-active', ativo);
        b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      });
      itens.forEach(function (item) {
        item.hidden = !!filtro && item.dataset.categoria !== filtro;
      });
    });
  }

  // ---------- Aviso e rodapé ----------
  function montaAviso(aviso) {
    if (!aviso) return;
    $('aviso-texto').innerHTML = markdownSimples(String(aviso).trim());
    $('aviso').hidden = false;
  }

  function montaRodape(rodape) {
    if (rodape) $('rodape').textContent = rodape;
  }

  function mostraErro(erro) {
    $('erro').hidden = false;
    console.error('[site] Não foi possível ler o dados.yml:', erro);
  }

  // ---------- Início ----------
  fetch('dados.yml', { cache: 'no-cache' })
    .then(function (resposta) {
      if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
      return resposta.text();
    })
    .then(function (texto) {
      var dados = window.jsyaml.load(texto) || {};
      montaPerfil(dados.perfil);
      montaRedes(dados.redes);
      montaSecoes(dados.secoes);
      montaAviso(dados.aviso);
      montaRodape(dados.rodape);
    })
    .catch(mostraErro);
})();
