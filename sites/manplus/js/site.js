/* Manplus · comportamento do site (sem dependências) */
{
  const WHATSAPP = '5511962570905';
  // Google Tag Manager do site atual: só carrega no domínio oficial (não em testes).
  const GTM_ID = 'GTM-M36RJVLP';
  const DOMINIO = 'manplus.com.br';

  window.dataLayer = window.dataLayer || [];
  const evento = (nome, dados = {}) => window.dataLayer.push({ event: nome, ...dados });

  if (location.hostname === DOMINIO || location.hostname.endsWith('.' + DOMINIO)) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  // Ano no rodapé
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Cabeçalho com sombra ao rolar
  const header = document.querySelector('.header');
  const aoRolar = () => header.classList.toggle('rolou', window.scrollY > 8);
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // Menu do celular
  const menuBtn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  const fecharMenu = () => {
    menu.classList.remove('aberto');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
    menuBtn.querySelector('use').setAttribute('href', '#i-menu');
  };
  menuBtn.addEventListener('click', () => {
    const abrir = !menu.classList.contains('aberto');
    if (!abrir) return fecharMenu();
    menu.classList.add('aberto');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Fechar menu');
    menuBtn.querySelector('use').setAttribute('href', '#i-close');
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

  // Item do menu ativo conforme a seção visível
  const links = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
  const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observadorSecoes = new IntersectionObserver((entradas) => {
      for (const ent of entradas) {
        if (!ent.isIntersecting) continue;
        for (const a of links) a.classList.toggle('ativo', a.getAttribute('href') === '#' + ent.target.id);
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    for (const s of secoes) observadorSecoes.observe(s);
  }

  // Vídeos: capa leve, o YouTube só carrega ao clicar
  for (const v of document.querySelectorAll('.video[data-id]')) {
    const id = v.dataset.id;
    const capa = v.querySelector('img');
    // Tenta a capa em alta resolução; se não existir, fica a padrão.
    const hd = new Image();
    hd.onload = () => { if (hd.naturalWidth >= 640) capa.src = hd.src; };
    hd.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';
    capa.addEventListener('error', () => { capa.style.display = 'none'; });

    v.querySelector('.video-capa').addEventListener('click', (e) => {
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
      f.title = v.dataset.titulo || 'Vídeo';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      v.replaceChildren(f);
      evento('video_play', { video_id: id });
    });
  }

  // Botões "Solicitar orçamento" de cada serviço já escolhem o serviço no formulário
  const selServico = document.getElementById('f-servico');
  for (const b of document.querySelectorAll('[data-servico]')) {
    b.addEventListener('click', () => {
      selServico.value = b.dataset.servico;
      if (selServico.value !== b.dataset.servico) selServico.value = '';
    });
  }

  // Cliques em WhatsApp, telefone e e-mail (para o Google Tag Manager)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-evento]');
    if (a) evento('contato_' + a.dataset.evento, { link_url: a.href });
  });

  // Formulário: máscara de telefone, validação e envio pelo WhatsApp
  const form = document.getElementById('form-orcamento');
  const tel = document.getElementById('f-telefone');
  const status = document.getElementById('form-status');

  tel.addEventListener('input', () => {
    let v = tel.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{0,4})$/, '($1) $2-$3');
    else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    else if (v.length) v = v.replace(/^(\d{0,2})$/, '($1');
    tel.value = v;
  });

  const regras = {
    'f-nome': (v) => v.trim().length >= 2 || 'Por favor, informe seu nome.',
    'f-telefone': (v) => v.replace(/\D/g, '').length >= 10 || 'Informe um telefone com DDD.',
    'f-email': (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Informe um e-mail válido.',
    'f-mensagem': (v) => v.trim().length >= 2 || 'Escreva uma mensagem.',
  };

  const marcarErro = (campo, msg) => {
    const caixa = campo.closest('.campo');
    caixa.classList.toggle('erro', !!msg);
    let span = caixa.querySelector('.msg-erro');
    if (msg) {
      if (!span) {
        span = document.createElement('span');
        span.className = 'msg-erro';
        span.id = campo.id + '-erro';
        caixa.appendChild(span);
      }
      span.textContent = msg;
      campo.setAttribute('aria-invalid', 'true');
      campo.setAttribute('aria-describedby', span.id);
    } else {
      if (span) span.remove();
      campo.removeAttribute('aria-invalid');
      campo.removeAttribute('aria-describedby');
    }
  };

  const validar = (campo) => {
    const r = regras[campo.id](campo.value);
    marcarErro(campo, r === true ? '' : r);
    return r === true;
  };

  for (const id of Object.keys(regras)) {
    const campo = document.getElementById(id);
    campo.addEventListener('blur', () => { if (campo.value) validar(campo); });
    campo.addEventListener('input', () => { if (campo.closest('.campo').classList.contains('erro')) validar(campo); });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const campos = Object.keys(regras).map((id) => document.getElementById(id));
    const invalidos = campos.filter((c) => !validar(c));
    if (invalidos.length) {
      invalidos[0].focus();
      status.classList.remove('ok');
      status.textContent = 'Confira os campos destacados.';
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const texto = [
      'Olá, Manplus! Gostaria de um orçamento.',
      '',
      '*Nome:* ' + d.nome.trim(),
      '*Telefone:* ' + d.telefone.trim(),
      '*E-mail:* ' + d.email.trim(),
      d.servico ? '*Serviço:* ' + d.servico : '',
      '*Mensagem:* ' + d.mensagem.trim(),
    ].filter((l, i) => l !== '' || i === 1).join('\n');
    const url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
    evento('formulario_enviado', { servico: d.servico || 'não informado' });
    const janela = window.open(url, '_blank');
    if (janela) janela.opener = null;
    status.classList.add('ok');
    status.textContent = '';
    status.append('Pronto! Abrimos o WhatsApp com a sua mensagem. ');
    if (!janela) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Toque aqui se ele não abriu.';
      status.append(a);
    }
  });
}
