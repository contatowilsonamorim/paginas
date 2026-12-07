/* Atendimento · Wilson Amorim — funções comuns do lado do cliente */
(function (g) {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var brl = function (v) { return 'R$ ' + (Number(v) || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var data = function (v) { if (!v) return ''; var d = new Date(v); return isNaN(d) ? String(v) : d.toLocaleDateString('pt-BR'); };
  var mem = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* Chamada à API (ou ao modo demonstração, se a API ainda não estiver configurada) */
  function api(acao, d) {
    var corpo = Object.assign({ acao: acao }, d || {});
    if (!g.ATD_API) return g.ATD_DEMO ? g.ATD_DEMO.chamar(corpo) : Promise.reject(new Error('Atendimento em configuração.'));
    return fetch(g.ATD_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(corpo) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.erro || 'Não foi possível concluir.'); return j.dados; });
  }

  function toast(t) {
    var e = $('#toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); }
    e.textContent = t; e.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.style.display = 'none'; }, 3200);
  }

  function zap(texto) { return 'https://wa.me/' + ATD.ZAP + '?text=' + encodeURIComponent(texto); }

  var LOGO = '<svg width="20" height="16" viewBox="0 0 30 24" aria-hidden="true"><polygon points="0,0 8,0 5.5,15" fill="currentColor"/><polygon points="22,0 30,0 24.5,15" fill="currentColor"/><polygon points="15,8 19,24 11,24" fill="currentColor"/></svg>';
  function topo(extra) { return '<div class="top">' + LOGO + '<b>Wilson Amorim</b><span class="sep"></span><span>' + esc(extra || 'Atendimento') + '</span></div>'; }

  /* ---------- Arquivos ---------- */
  function lerArquivo(f) {
    return new Promise(function (ok, erro) {
      if (f.size > 10 * 1024 * 1024) return erro(new Error('"' + f.name + '" passa de 10 MB. Envie um link dele no campo "Algo mais".'));
      var r = new FileReader(); r.onload = function () { ok(String(r.result).split(',')[1]); }; r.onerror = function () { erro(new Error('Não foi possível ler o arquivo.')); }; r.readAsDataURL(f);
    });
  }
  function enviarArquivos(token, files, categoria, extra) {
    var lista = Array.prototype.slice.call(files), feitos = [];
    return lista.reduce(function (pr, f) {
      return pr.then(function () {
        return lerArquivo(f).then(function (b64) {
          return api('cliente.arquivo', Object.assign({ token: token, categoria: categoria, nome: f.name, tipo: f.type, base64: b64 }, extra || {}));
        }).then(function (r) { feitos.push(r); });
      });
    }, Promise.resolve()).then(function () { return feitos; });
  }

  /* ---------- PIX (BR Code estático com valor) ---------- */
  function tlv(id, v) { v = String(v); return id + ('0' + v.length).slice(-2) + v; }
  function crc16(s) {
    var c = 0xFFFF;
    for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var j = 0; j < 8; j++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) : (c << 1); c &= 0xFFFF; }
    return ('000' + c.toString(16).toUpperCase()).slice(-4);
  }
  function semAcento(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase(); }
  function pix(cfg, valor, txid) {
    var p = tlv('00', '01') + tlv('26', tlv('00', 'br.gov.bcb.pix') + tlv('01', cfg.chave)) + tlv('52', '0000') + tlv('53', '986') +
      (valor ? tlv('54', Number(valor).toFixed(2)) : '') + tlv('58', 'BR') + tlv('59', semAcento(cfg.nome).slice(0, 25)) +
      tlv('60', semAcento(cfg.cidade).slice(0, 15)) + tlv('62', tlv('05', (semAcento(txid || '').replace(/ /g, '') || '***').slice(0, 25))) + '6304';
    return p + crc16(p);
  }
  function qrSvg(texto) {
    if (!g.qrcode) return '<p class="pq mt">QR Code indisponível. Use o código abaixo.</p>';
    var q = g.qrcode(0, 'M'); q.addData(texto); q.make();
    return q.createSvgTag({ cellSize: 5, margin: 0, scalable: true });
  }
  function copiar(t, msg) {
    var ok = function () { toast(msg || 'Copiado.'); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { prompt('Copie:', t); });
    else { prompt('Copie:', t); }
  }

  /* ---------- Formulário em etapas (briefings e dados) ---------- */
  function opcoes(q, val) {
    var tipo = q.tipo === 'radio' ? 'radio' : 'checkbox', sel = [].concat(val || []);
    var item = function (o) { return '<label class="op"><input type="' + tipo + '" name="' + q.id + '" value="' + esc(o) + '"' + (sel.indexOf(o) >= 0 ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; };
    if (q.grupos) return q.grupos.map(function (gr) { return '<div class="grp">' + esc(gr.g) + '</div><div class="ops">' + gr.op.map(item).join('') + '</div>'; }).join('');
    return '<div class="ops">' + q.op.map(item).join('') + '</div>';
  }
  function campo(q, v) {
    var h = '<h3>' + esc(q.t) + (q.req ? ' <i>*</i>' : '') + '</h3>' + (q.a ? '<p class="aj">' + esc(q.a) + '</p>' : '');
    if (q.tipo === 'radio' || q.tipo === 'check') h += opcoes(q, v);
    else if (q.tipo === 'area') h += '<textarea class="campo" name="' + q.id + '" placeholder="' + esc(q.ph || 'Escreva aqui') + '">' + esc(v || '') + '</textarea>';
    else if (q.tipo === 'arquivo') {
      h += '<label class="up"><input type="file" multiple data-up="' + q.id + '"><b>Toque para anexar</b><span>Fotos, PDF, logos · até 10 MB cada</span></label><ul class="arqs" data-lista="' + q.id + '">' +
        [].concat(v || []).map(function (a) { return '<li><span>' + esc(a.nome) + '</span><span class="mt">enviado</span></li>'; }).join('') + '</ul>';
    }
    else h += '<input class="campo" name="' + q.id + '" value="' + esc(v || '') + '" placeholder="' + esc(q.ph || '') + '"' + (q.tipo === 'cep' ? ' inputmode="numeric" maxlength="9" data-cep' : '') + '>';
    return '<div class="q" data-q="' + q.id + '">' + h + '</div>';
  }

  /* Monta um formulário em etapas.
     opts: { alvo, secoes:[{secao,ajuda,perguntas}], valores, token, titulo, aoSalvar(valores, final), aoFim(), categoriaArquivo } */
  function formEtapas(opts) {
    var i = 0, val = Object.assign({}, opts.valores || {}), sec = opts.secoes;
    function coletar() {
      var s = sec[i];
      s.perguntas.forEach(function (q) {
        if (q.tipo === 'arquivo') return;
        if (q.tipo === 'check') val[q.id] = $$('input[name="' + q.id + '"]:checked', opts.alvo).map(function (x) { return x.value; });
        else if (q.tipo === 'radio') { var r = $('input[name="' + q.id + '"]:checked', opts.alvo); val[q.id] = r ? r.value : ''; }
        else { var c = $('[name="' + q.id + '"]', opts.alvo); if (c) val[q.id] = c.value.trim(); }
      });
    }
    function validar() {
      var falta = sec[i].perguntas.filter(function (q) { var v = val[q.id]; return q.req && (!v || (Array.isArray(v) && !v.length)); })[0];
      if (falta) { $('#ferro', opts.alvo).textContent = 'Responda: ' + falta.t; $('[data-q="' + falta.id + '"]', opts.alvo).scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
      return true;
    }
    function render() {
      var s = sec[i], ult = i === sec.length - 1;
      opts.alvo.innerHTML =
        '<button class="lnk" id="fvolta">← ' + (i ? 'Etapa anterior' : 'Voltar') + '</button>' +
        (sec.length > 1 ? '<div class="prog" aria-label="Etapa ' + (i + 1) + ' de ' + sec.length + '">' + sec.map(function (_, k) { return '<span' + (k <= i ? ' class="on"' : '') + '></span>'; }).join('') + '</div>' : '<div style="height:14px"></div>') +
        '<span class="pq mt">' + esc(opts.titulo || '') + (sec.length > 1 ? ' · etapa ' + (i + 1) + ' de ' + sec.length : '') + '</span>' +
        '<h2 style="margin-top:6px">' + esc(s.secao) + '</h2>' + (s.ajuda ? '<p class="mt">' + esc(s.ajuda) + '</p>' : '') +
        s.perguntas.map(function (q) { return campo(q, val[q.id]); }).join('') +
        '<p class="erro" id="ferro" role="alert"></p>' +
        '<div class="fixo"><div class="in"><button class="btn" id="fseg">' + (ult ? 'Enviar' : 'Salvar e continuar') + '</button></div></div>';
      window.scrollTo(0, 0);
      $('#fvolta', opts.alvo).onclick = function () { coletar(); if (i) { i--; render(); } else { opts.aoSalvar && opts.aoSalvar(val, false); opts.aoVoltar && opts.aoVoltar(); } };
      $('#fseg', opts.alvo).onclick = function () {
        coletar(); if (!validar()) return;
        var b = this; b.disabled = true; b.textContent = ult ? 'Enviando…' : 'Salvando…';
        Promise.resolve(opts.aoSalvar ? opts.aoSalvar(val, ult) : null).then(function () {
          if (ult) { opts.aoFim && opts.aoFim(val); } else { i++; render(); }
        }).catch(function (e) { $('#ferro', opts.alvo).textContent = e.message; b.disabled = false; b.textContent = ult ? 'Enviar' : 'Salvar e continuar'; });
      };
      $$('[data-up]', opts.alvo).forEach(function (inp) {
        inp.onchange = function () {
          var id = inp.getAttribute('data-up'), ul = $('[data-lista="' + id + '"]', opts.alvo), fs = inp.files;
          if (!fs.length) return;
          Array.prototype.forEach.call(fs, function (f) { ul.insertAdjacentHTML('beforeend', '<li data-env="' + esc(f.name) + '"><span>' + esc(f.name) + '</span><span class="mt">enviando…</span></li>'); });
          enviarArquivos(opts.token, fs, opts.categoriaArquivo || 'briefing').then(function (rs) {
            val[id] = [].concat(val[id] || []).concat(rs.map(function (r) { return { nome: r.nome, url: r.url }; }));
            $$('[data-env]', ul).forEach(function (li) { li.lastChild.textContent = 'enviado'; li.removeAttribute('data-env'); });
            opts.aoSalvar && opts.aoSalvar(val, false);
          }).catch(function (e) { $$('[data-env]', ul).forEach(function (li) { li.remove(); }); toast(e.message); });
          inp.value = '';
        };
      });
      $$('[data-cep]', opts.alvo).forEach(function (inp) {
        inp.onblur = function () {
          var cep = inp.value.replace(/\D/g, ''); if (cep.length !== 8) return;
          fetch('https://viacep.com.br/ws/' + cep + '/json/').then(function (r) { return r.json(); }).then(function (j) {
            if (j.erro) return; var end = $('[name="endereco"]', opts.alvo);
            if (end && !end.value.trim()) end.value = j.logradouro + ', nº , ' + j.bairro + ', ' + j.localidade + ' - ' + j.uf + ', CEP ' + j.cep;
          }).catch(function () {});
        };
      });
    }
    render();
  }

  g.ATDUI = { $: $, $$: $$, esc: esc, brl: brl, data: data, mem: mem, api: api, toast: toast, zap: zap, topo: topo, LOGO: LOGO,
    pix: pix, qrSvg: qrSvg, copiar: copiar, enviarArquivos: enviarArquivos, formEtapas: formEtapas };
})(window);
