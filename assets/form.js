/* Formulários do Wilson Amorim: monta as perguntas, envia para o e-mail e abre o WhatsApp. */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbxNEeeWWVQRC-h9OKsW8H0CpInMdORUdHifhyQ-w4XfBOoVY9D2NQXdbDWGePP1uHhm/exec';
  var ZAP = '5512996602626';
  var F = window.FORM, $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var n = 0;
  function ops(q, lista) {
    return '<div class="ops">' + lista.map(function (o) {
      n++; return '<label class="op"><input type="' + (q.tipo === 'radio' ? 'radio' : 'checkbox') + '" name="' + q.id + '" value="' + esc(o) + '"' + (q.req && q.tipo === 'radio' ? ' required' : '') + '><span>' + esc(o) + '</span></label>';
    }).join('') + '</div>';
  }
  function pergunta(q) {
    var h = '<h3>' + esc(q.t) + (q.req ? ' <i>*</i>' : '') + '</h3>' + (q.a ? '<p class="ajuda">' + esc(q.a) + '</p>' : '');
    if (q.tipo === 'radio' || q.tipo === 'check') h += q.grupos ? q.grupos.map(function (g) { return '<div class="grupo">' + esc(g.g) + '</div>' + ops(q, g.op); }).join('') : ops(q, q.op);
    else if (q.tipo === 'area') h += '<textarea class="campo" name="' + q.id + '" placeholder="' + esc(q.ph || 'Escreva aqui') + '"' + (q.req ? ' required' : '') + '></textarea>';
    else h += '<input class="campo" type="text" name="' + q.id + '" placeholder="' + esc(q.ph || '') + '"' + (q.req ? ' required' : '') + '>';
    if (q.img) h = '<div class="lado"><div>' + h + '</div><img src="' + q.img + '" alt="' + esc(q.imgAlt || '') + '" loading="lazy"></div>';
    if (q.port) h += '<div class="port">' + q.port.map(function (u) { return '<img src="' + u + '" alt="" loading="lazy">'; }).join('') + '</div>';
    return '<div class="q" data-id="' + q.id + '">' + h + '</div>';
  }
  var extras = (F.extras || []).map(function (e) { return '<input class="campo" name="' + e.id + '" placeholder="' + esc(e.t) + '"' + (e.req ? ' required' : '') + '>'; }).join('');
  $('#form').innerHTML = F.perguntas.map(pergunta).join('') +
    '<div class="q"><h3>Seus dados <i>*</i></h3><p class="ajuda">Para enviarmos a sua resposta e falarmos com você.</p><div class="contato">' +
    '<input class="campo" name="nome" placeholder="Seu nome" autocomplete="name" required>' +
    '<input class="campo" name="whatsapp" type="tel" placeholder="WhatsApp com DDD" autocomplete="tel" required>' +
    '<input class="campo" name="email" type="email" placeholder="Seu e-mail" autocomplete="email" required>' + extras + '</div>' +
    '<input class="hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true"></div>' +
    '<p class="erro" id="erro" role="alert"></p><button class="enviar" id="enviar">Enviar</button>';

  $('#form').onsubmit = function (ev) {
    ev.preventDefault();
    var fd = new FormData($('#form')), erro = $('#erro'), resp = [];
    for (var i = 0; i < F.perguntas.length; i++) {
      var q = F.perguntas[i], v = fd.getAll(q.id).map(function (x) { return String(x).trim(); }).filter(Boolean).join(', ');
      if (q.req && !v) { erro.textContent = 'Responda: ' + q.t; document.querySelector('[data-id="' + q.id + '"]').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (v) resp.push([q.t, v]);
    }
    (F.extras || []).forEach(function (e) { var v = String(fd.get(e.id) || '').trim(); if (v) resp.push([e.t, v]); });
    var dado = { acao: 'formulario', pagina: F.pagina, assunto: F.assunto, nome: String(fd.get('nome')).trim(), email: String(fd.get('email')).trim(),
      whatsapp: String(fd.get('whatsapp')).trim(), site: String(fd.get('site') || ''), respostas: resp };
    var b = $('#enviar'); b.disabled = true; b.textContent = 'Enviando…'; erro.textContent = '';
    var msg = '*' + F.assunto + ' | Wilson Amorim*\n\n' + resp.map(function (r) { return '*' + r[0] + ':* ' + r[1].slice(0, 600); }).join('\n') +
      '\n\n*Nome:* ' + dado.nome + '\n*WhatsApp:* ' + dado.whatsapp + '\n*E-mail:* ' + dado.email;
    var zap = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(msg.slice(0, 6000));
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(dado) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) throw new Error(j.erro || 'Não foi possível enviar.');
        $('#conteudo').innerHTML = '<div class="ok"><h2>' + F.okTitulo + '</h2><p>' + esc(F.okTexto) + '</p><a href="' + zap + '">Enviar também pelo WhatsApp</a></div>';
        window.scrollTo(0, $('#conteudo').offsetTop - 20);
        setTimeout(function () { location.href = zap; }, 1600);
      })
      .catch(function (e) { erro.textContent = e.message + ' Tente de novo ou fale pelo WhatsApp (12) 99660-2626.'; b.disabled = false; b.textContent = 'Enviar'; });
  };
})();
