/* Modo demonstração: simula a API no próprio navegador (só quando ATD_API está vazio).
   Serve para ver e testar todo o fluxo antes de ligar a planilha. Nada sai do aparelho. */
(function (g) {
  'use strict';
  if (g.ATD_API) return;
  var K = 'atd-demo-v1';
  function id() { return Math.random().toString(36).slice(2, 12); }
  function hoje(d) { var x = new Date(); x.setDate(x.getDate() + (d || 0)); return x.toISOString(); }
  function horas(h) { return new Date(Date.now() - h * 3600000).toISOString(); }
  var F = ['orcamento', 'proposta', 'os', 'pagamento', 'briefing', 'producao', 'apresentacao', 'entrega', 'finalizado'];
  var FR = ['proposta', 'os', 'pagamento', 'viabilidade', 'gru1', 'procuracao', 'protocolo', 'acompanhamento', 'gru2', 'certificado'];
  var PDF = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

  function semente() {
    var c = [
      { id: 'c1', criado: horas(2), nome: 'Mariana Costa', empresa: 'Costa Arquitetura', whatsapp: '12991110001', email: 'mariana@exemplo.com', dados: {} },
      { id: 'c2', criado: horas(80), nome: 'Paulo Ribeiro', empresa: '', whatsapp: '12991110002', email: 'paulo@exemplo.com', dados: { razao: 'Paulo Ribeiro', doc: '000.000.000-00' } },
      { id: 'c3', criado: horas(200), nome: 'Renata Lume', empresa: 'Studio Lume', whatsapp: '12991110003', email: 'renata@exemplo.com', dados: {} },
      { id: 'c4', criado: horas(300), nome: 'Carlos Norte', empresa: 'Café Norte', whatsapp: '12991110004', email: 'carlos@exemplo.com', dados: { razao: 'Café Norte Ltda.', cnpj: '00.000.000/0001-00' } },
      { id: 'c5', criado: horas(900), nome: 'Helena Viva', empresa: 'Clínica Viva', whatsapp: '12991110005', email: 'helena@exemplo.com', dados: {} },
      { id: 'c6', criado: horas(30), nome: 'Grupo Alvorada', empresa: 'Grupo Alvorada', whatsapp: '12991110006', email: 'contato@exemplo.com', dados: {} }
    ];
    var prop = function (total, itens) { return { itens: itens, total: total, entradaPct: 50, condicoes: '50% na aprovação e 50% na entrega, via PIX.', prazo: '15 dias úteis após o briefing', validade: hoje(10) }; };
    var p = [
      { id: 'p1', token: 'demo-mariana', clienteId: 'c1', servicos: 'site,marca', titulo: '', etapas: F, etapa: 'orcamento', status: 'ativo', valor: '', proposta: null,
        orcamento: { respostas: [['Segmento', 'Arquitetura'], ['Investimento', 'R$ 5 mil a R$ 10 mil']], pecas: ['Cartão de visita'] }, registro: {}, criado: horas(0.2), atualizado: horas(0.2) },
      { id: 'p2', token: 'demo-paulo', clienteId: 'c2', servicos: 'capa', titulo: 'Capa do livro "Caminhos"', etapas: F, etapa: 'briefing', status: 'ativo', valor: 1800,
        proposta: prop(1800, [{ desc: 'Capa, lombada e contracapa', valor: 1500 }, { desc: 'Versão e-book e divulgação', valor: 300 }]), orcamento: {}, registro: {}, criado: horas(80), atualizado: horas(1) },
      { id: 'p3', token: 'demo-lume', clienteId: 'c3', servicos: 'marca', titulo: 'Identidade visual', etapas: F, etapa: 'pagamento', status: 'ativo', valor: 4800,
        proposta: prop(4800, [{ desc: 'Marca e identidade visual', valor: 4800 }]), aprovadoEm: horas(30), orcamento: {}, registro: {}, criado: horas(200), atualizado: horas(2) },
      { id: 'p4', token: 'demo-cafe', clienteId: 'c4', servicos: 'registro', titulo: 'Registro · Café Norte', etapas: FR, etapa: 'procuracao', status: 'ativo', valor: 1200,
        proposta: null, orcamento: {}, registro: { marca: 'CAFÉ NORTE', classe: '30 e 43', viabilidade: 'Marca liberada' }, criado: horas(300), atualizado: horas(48) },
      { id: 'p5', token: 'demo-viva', clienteId: 'c5', servicos: 'site', titulo: 'Website', etapas: F, etapa: 'entrega', status: 'ativo', valor: 7200,
        proposta: prop(7200, [{ desc: 'Website institucional', valor: 7200 }]), orcamento: {}, registro: {}, entregaAte: hoje(29), criado: horas(900), atualizado: horas(100) },
      { id: 'p6', token: 'demo-alvorada', clienteId: 'c6', servicos: 'diagnostico', titulo: 'Diagnóstico Saúde da Comunicação', etapas: F, etapa: 'proposta', status: 'ativo', valor: 4500,
        proposta: prop(4500, [{ desc: 'Diagnóstico Saúde da Comunicação · Essencial', valor: 4500 }]), orcamento: {}, registro: {}, criado: horas(30), atualizado: horas(3) }
    ];
    var e = [
      { id: 'e1', quando: horas(0.2), projetoId: 'p1', tipo: 'orcamento', resumo: 'site, marca · Costa Arquitetura', visto: false, avisos: 1 },
      { id: 'e2', quando: horas(0.8), projetoId: 'p2', tipo: 'briefing', resumo: 'Briefing de capa · em andamento (4 de 6 etapas)', visto: false, avisos: 2 },
      { id: 'e3', quando: horas(2), projetoId: 'p3', tipo: 'comprovante', resumo: 'Entrada 50% · R$ 2.400,00', visto: false, avisos: 6 },
      { id: 'e4', quando: horas(3), projetoId: 'p6', tipo: 'duvida', resumo: 'A reunião de devolutiva pode ser presencial?', visto: false, avisos: 4 },
      { id: 'e5', quando: horas(20), projetoId: 'p5', tipo: 'lembrete', resumo: 'Arquivos saem do ar em 29 dias. Envie o lembrete.', visto: false, avisos: 0 }
    ];
    var pg = [
      { id: 'g1', projetoId: 'p2', descricao: 'Entrada 50%', valor: 900, status: 'confirmado', pagoEm: horas(30) },
      { id: 'g2', projetoId: 'p2', descricao: 'Saldo 50% (na entrega)', valor: 900, status: 'pendente' },
      { id: 'g3', projetoId: 'p3', descricao: 'Entrada 50%', valor: 2400, status: 'enviado', comprovante: PDF },
      { id: 'g4', projetoId: 'p3', descricao: 'Saldo 50% (na entrega)', valor: 2400, status: 'pendente' },
      { id: 'g5', projetoId: 'p5', descricao: 'Entrada 50%', valor: 3600, status: 'confirmado', pagoEm: horas(700) },
      { id: 'g6', projetoId: 'p5', descricao: 'Saldo 50% (na entrega)', valor: 3600, status: 'confirmado', pagoEm: horas(100) },
      { id: 'g7', projetoId: 'p4', descricao: 'Pagamento integral', valor: 1200, status: 'confirmado', pagoEm: horas(250) }
    ];
    var a = [
      { id: 'a1', quando: horas(260), projetoId: 'p4', origem: 'advogada', categoria: 'parecer', nome: 'Parecer de viabilidade.pdf', url: PDF },
      { id: 'a2', quando: horas(100), projetoId: 'p4', origem: 'advogada', categoria: 'gru', nome: 'GRU taxa inicial.pdf', url: PDF },
      { id: 'a3', quando: horas(60), projetoId: 'p4', origem: 'wilson', categoria: 'procuracao_modelo', nome: 'Procuração — Café Norte.pdf', url: PDF }
    ];
    var r = [{ id: 'r1', quando: horas(1), projetoId: 'p2', servico: 'capa', dados: { titulo: 'Caminhos', autor: 'Paulo Ribeiro', resumo: 'Um livro sobre recomeços.' }, final: false }];
    var cm = [{ id: 'm1', criado: horas(10), tipo: 'Recesso', titulo: 'Recesso de fim de ano', texto: 'De 23/12 a 06/01 estaremos em recesso, só com plantão de informações. Retornamos em 07/01.', inicio: '', fim: '2027-01-06', ativo: false }];
    return { clientes: c, projetos: p, eventos: e, pagamentos: pg, arquivos: a, respostas: r, comunicados: cm };
  }
  function db() { var d = null; try { d = JSON.parse(localStorage.getItem(K)); } catch (e) {} if (!d) { d = semente(); salvar(d); } return d; }
  function salvar(d) { try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} }
  function acha(l, i) { return l.filter(function (x) { return x.id === i; })[0]; }
  function prox(p) { var i = p.etapas.indexOf(p.etapa); return i < p.etapas.length - 1 ? p.etapas[i + 1] : p.etapa; }
  function ev(d, pid, tipo, resumo) { d.eventos.push({ id: id(), quando: hoje(), projetoId: pid, tipo: tipo, resumo: resumo, visto: false, avisos: 1 }); }

  function visao(d, p) {
    var c = acha(d.clientes, p.clienteId), resp = {};
    d.respostas.forEach(function (r) { if (r.projetoId === p.id) resp[r.servico] = { dados: r.dados, final: r.final }; });
    var en = null;
    if (['entrega', 'finalizado', 'certificado'].indexOf(p.etapa) >= 0) en = { ate: p.entregaAte || hoje(180), vista: !!p.entregaVista, pasta: 'https://drive.google.com/',
      arquivos: [{ nome: 'Logotipo (PNG, PDF, SVG).zip', url: PDF }, { nome: 'Kit da marca.pdf', url: PDF }, { nome: 'Aplicações.zip', url: PDF }] };
    var depois = p.etapas.indexOf(p.etapa) >= p.etapas.indexOf('proposta');
    return { cliente: { nome: c.nome, empresa: c.empresa, dados: c.dados || {}, whatsapp: c.whatsapp, email: c.email },
      projeto: { titulo: p.titulo, servicos: p.servicos.split(','), etapas: p.etapas, etapa: p.etapa, status: p.status },
      proposta: depois ? p.proposta : null, respostas: resp,
      pagamentos: d.pagamentos.filter(function (x) { return x.projetoId === p.id; }),
      arquivos: d.arquivos.filter(function (x) { return x.projetoId === p.id && x.origem !== 'cliente'; }),
      entrega: en, registro: { classe: p.registro.classe, processo: p.registro.processo, viabilidade: p.registro.viabilidade, procuracaoAssinada: !!p.registro.procuracaoAssinada, notas: p.registro.notasCliente },
      pix: { chave: '57063967000130', nome: 'WILSON AMORIM', cidade: 'SAO JOSE DOS CAMPOS' },
      avisos: d.comunicados.filter(function (x) { return x.ativo; }).map(function (x) { return { tipo: x.tipo, titulo: x.titulo, texto: x.texto }; }) };
  }

  function chamar(o) {
    var d = db(), a = o.acao, r;
    var tk = function () { var p = d.projetos.filter(function (x) { return x.token === o.token; })[0]; if (!p) throw new Error('Link inválido. Na demonstração, use um dos links do painel.'); return p; };
    try {
      if (a === 'orcamento') {
        var c = { id: id(), criado: hoje(), nome: o.nome, empresa: o.empresa, whatsapp: String(o.whatsapp).replace(/\D/g, ''), email: o.email, dados: {} }; d.clientes.push(c);
        var so = o.servicos.length === 1 && o.servicos[0] === 'registro', et = so ? FR : F;
        var p = { id: id(), token: 'demo-' + id(), clienteId: c.id, servicos: o.servicos.join(','), titulo: '', etapas: et, etapa: et[0], status: 'ativo', valor: '', proposta: null,
          orcamento: { respostas: o.respostas, pecas: o.pecas }, registro: {}, criado: hoje(), atualizado: hoje() };
        d.projetos.push(p); ev(d, p.id, 'orcamento', o.servicos.join(', ') + (o.empresa ? ' · ' + o.empresa : ''));
        r = { token: p.token };
      } else if (a.indexOf('cliente.') === 0) {
        var pp = tk(), cc = acha(d.clientes, pp.clienteId), s = a.slice(8);
        if (s === 'aprovar' && pp.etapa === 'proposta') {
          pp.etapa = prox(pp); pp.aprovadoEm = hoje(); var t = Number(pp.proposta.total) || 0;
          if (!d.pagamentos.some(function (x) { return x.projetoId === pp.id; }) && t) {
            d.pagamentos.push({ id: id(), projetoId: pp.id, descricao: 'Entrada 50%', valor: t / 2, status: 'pendente' }, { id: id(), projetoId: pp.id, descricao: 'Saldo 50% (na entrega)', valor: t / 2, status: 'pendente' });
          }
          ev(d, pp.id, 'aprovacao', 'Proposta aprovada pelo link');
        }
        if (s === 'dados') { cc.dados = Object.assign(cc.dados || {}, o.dados); if (pp.etapa === 'os' || pp.etapa === 'titular') pp.etapa = prox(pp); ev(d, pp.id, 'dados', 'Dados recebidos'); }
        if (s === 'briefing') {
          var rr = d.respostas.filter(function (x) { return x.projetoId === pp.id && x.servico === o.servico; })[0];
          if (!rr) { rr = { id: id(), projetoId: pp.id, servico: o.servico }; d.respostas.push(rr); }
          rr.dados = o.dados; rr.final = !!o.final; rr.quando = hoje();
          if (o.final) {
            var falta = pp.servicos.split(',').filter(function (x) { return !d.respostas.some(function (y) { return y.projetoId === pp.id && y.servico === x && y.final; }); });
            if (!falta.length && pp.etapa === 'briefing') pp.etapa = prox(pp);
            ev(d, pp.id, 'briefing', 'Briefing de ' + o.servico + (falta.length ? ' (faltam: ' + falta.join(', ') + ')' : ' · completo'));
          }
        }
        if (s === 'arquivo') {
          var ar = { id: id(), quando: hoje(), projetoId: pp.id, origem: 'cliente', categoria: o.categoria, nome: o.nome, url: PDF }; d.arquivos.push(ar);
          if (o.categoria === 'comprovante') { var pg = acha(d.pagamentos, o.pagamentoId); if (pg) { pg.status = 'enviado'; pg.comprovante = PDF; } ev(d, pp.id, 'comprovante', pg ? pg.descricao : 'Comprovante do INPI'); }
          if (o.categoria === 'procuracao') { pp.registro.procuracaoAssinada = PDF; ev(d, pp.id, 'assinatura', 'Procuração assinada enviada'); }
          salvar(d); return delay({ url: PDF, nome: o.nome });
        }
        if (s === 'download') { pp.entregaVista = hoje(); ev(d, pp.id, 'download', 'Cliente confirmou o download'); }
        if (s === 'mensagem') { ev(d, pp.id, 'duvida', o.texto); salvar(d); return delay(true); }
        r = visao(d, pp);
      } else if (a.indexOf('adm.') === 0) {
        if (o.chave !== 'demo' && o.chave !== 'adv') throw new Error('SENHA: na demonstração, a senha é "demo" (ou "adv" para a advogada).');
        var adv = o.chave === 'adv', s2 = a.slice(4), P = o.id ? acha(d.projetos, o.id) : null;
        if (s2 === 'tudo') {
          var pr = d.projetos.filter(function (x) { return x.status !== 'excluido' && (!adv || x.servicos.indexOf('registro') >= 0); }), ids = pr.map(function (x) { return x.id; });
          r = JSON.parse(JSON.stringify({ papel: adv ? 'advogada' : 'admin', projetos: pr, clientes: d.clientes, eventos: d.eventos.filter(function (x) { return ids.indexOf(x.projetoId) >= 0; }),
            respostas: d.respostas, pagamentos: adv ? [] : d.pagamentos, arquivos: d.arquivos.filter(function (x) { return ids.indexOf(x.projetoId) >= 0; }), comunicados: adv ? [] : d.comunicados,
            config: { site: 'https://www.wilsonamorim.com.br', pix: '57063967000130', telegram: false, silencio: '21-7', intervalo: '10', prazo: '180' }, agora: hoje() }));
        }
        else if (s2 === 'visto') (o.ids || [o.id]).forEach(function (i) { var e = acha(d.eventos, i); if (e) e.visto = true; });
        else if (s2 === 'criar') {
          var c2 = { id: id(), criado: hoje(), nome: o.nome, empresa: o.empresa, whatsapp: String(o.whatsapp || '').replace(/\D/g, ''), email: o.email, dados: {} }; d.clientes.push(c2);
          var so2 = o.servicos.length === 1 && o.servicos[0] === 'registro', et2 = so2 ? FR : F;
          var np = { id: id(), token: 'demo-' + id(), clienteId: c2.id, servicos: o.servicos.join(','), titulo: o.titulo || '', etapas: et2, etapa: o.etapa || et2[0], status: 'ativo', valor: o.valor || '', proposta: null, orcamento: {}, registro: {}, criado: hoje(), atualizado: hoje() };
          d.projetos.push(np); r = { id: np.id, token: np.token };
        }
        else if (s2 === 'salvar') { ['titulo', 'valor', 'status', 'proposta'].forEach(function (k) { if (o[k] !== undefined) P[k] = o[k]; }); if (o.proposta && o.proposta.total) P.valor = o.proposta.total; }
        else if (s2 === 'etapa') { P.etapa = o.etapa; if (o.etapa === 'entrega' && !P.entregaAte) P.entregaAte = hoje(180); if (o.etapa === 'finalizado') P.status = 'finalizado'; r = { entregaAte: P.entregaAte }; }
        else if (s2 === 'pagamento') {
          var pg2 = o.pagamento;
          if (pg2.remover) d.pagamentos = d.pagamentos.filter(function (x) { return x.id !== pg2.id; });
          else { var ex = acha(d.pagamentos, pg2.id); if (!ex) { ex = { id: id() }; d.pagamentos.push(ex); } Object.assign(ex, pg2); if (ex.status === 'confirmado' && !ex.pagoEm) ex.pagoEm = hoje();
            var pj = acha(d.projetos, ex.projetoId); if (ex.status === 'confirmado' && pj && pj.etapa === 'pagamento' && /entrada|integral/i.test(ex.descricao)) pj.etapa = prox(pj); }
        }
        else if (s2 === 'registro') P.registro = Object.assign(P.registro || {}, o.campos);
        else if (s2 === 'arquivo') { var ar2 = { id: id(), quando: hoje(), projetoId: P.id, origem: adv ? 'advogada' : 'wilson', categoria: o.categoria, nome: o.nome, url: PDF }; d.arquivos.push(ar2); r = ar2; }
        else if (s2 === 'pdf') { var ar5 = { id: id(), quando: hoje(), projetoId: P.id, origem: 'wilson', categoria: o.categoria || 'outros', nome: (o.nome || 'Documento') + '.pdf', url: PDF }; d.arquivos.push(ar5); r = ar5; }
        else if (s2 === 'os') { var ar4 = { id: id(), quando: hoje(), projetoId: P.id, origem: 'wilson', categoria: 'os', nome: 'Ordem de Serviço.pdf', url: PDF }; d.arquivos.push(ar4); r = ar4; }
        else if (s2 === 'procuracao') { var ar3 = { id: id(), quando: hoje(), projetoId: P.id, origem: 'wilson', categoria: 'procuracao_modelo', nome: 'Procuração.pdf', url: PDF }; d.arquivos.push(ar3); r = ar3; }
        else if (s2 === 'cliente') { var c3 = acha(d.clientes, o.clienteId); ['nome', 'empresa', 'whatsapp', 'email', 'obs'].forEach(function (k) { if (o[k] !== undefined) c3[k] = o[k]; }); }
        else if (s2 === 'comunicado') { var cm = o.comunicado; if (cm.remover) d.comunicados = d.comunicados.filter(function (x) { return x.id !== cm.id; }); else { var e2 = acha(d.comunicados, cm.id); if (!e2) { e2 = { id: id(), criado: hoje() }; d.comunicados.push(e2); } Object.assign(e2, cm); r = e2; } }
        else if (s2 === 'excluir') P.status = 'excluido';
        else if (s2 === 'config' || s2 === 'telegramTeste') r = true;
        if (r === undefined) r = true;
      } else throw new Error('Ação desconhecida.');
      salvar(d);
      return delay(r);
    } catch (e) { return Promise.reject(e); }
  }
  function delay(v) { return new Promise(function (ok) { setTimeout(function () { ok(JSON.parse(JSON.stringify(v))); }, 250); }); }
  g.ATD_DEMO = { chamar: chamar, reiniciar: function () { try { localStorage.removeItem(K); } catch (e) {} } };
})(window);
