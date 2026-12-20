/**
 * KIZUNA STUDIO — Script Principal (Vanilla ES6+)
 * Edite o objeto CONFIG_NEGOCIO abaixo para atualizar preços, contatos e textos.
 */

const CONFIG_NEGOCIO = {
  marca: 'Kizuna Studio',
  responsavel: 'Dante',
  whatsappNumero: '5531983544735',
  whatsappFormatado: '(31) 98354-4735',
  instagramHandle: '@kizuna_studio26',
  instagramUrl: 'https://instagram.com/kizuna_studio26',
  fusoHorario: 'America/Sao_Paulo',
  horarioAtendimento: {
    diasUteis: [1, 2, 3, 4, 5, 6], // 1 = Segunda ... 6 = Sábado
    horaInicio: 8,
    horaFim: 20,
  },
  servicos: {
    'site-completo': {
      nome: 'Criação de Site Completo',
      preco: 'R$ 34,99',
      descricaoCurta: 'Pagamento único • Hospedagem gratuita de cortesia',
    },
    'reparo-pequeno': {
      nome: 'Reparo Pequeno',
      preco: 'GRÁTIS (R$ 0,00)',
      descricaoCurta: 'Ajustes rápidos de texto, telefone ou horário',
    },
    'reparo-medio': {
      nome: 'Reparo Médio',
      preco: 'R$ 4,99',
      descricaoCurta: 'Alteração de bloco/seção, fotos ou novos itens',
    },
    'reparo-grande': {
      nome: 'Reparo Grande',
      preco: 'R$ 9,99',
      descricaoCurta: 'Reestruturação de layout, novas seções ou paleta',
    },
  },
  portfolio: {
    cafeteria: {
      tag: 'Gastronomia',
      titulo: 'Cafeterias & Confeitarias',
      imagem: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
      descricao:
        'Modelo pensado para dar água na boca no primeiro segundo. Ideal para cafeterias, docerias, padarias artesanais e hamburguerias locais que querem receber pedidos direto no WhatsApp.',
      recursos: [
        'Vitrine visual dos produtos mais pedidos',
        'Botão direto para pedido no WhatsApp',
        'Horários de funcionamento e mapa interativo',
        '100% adaptado para quem abre pelo Instagram',
      ],
    },
    barbearia: {
      tag: 'Beleza & Estilo',
      titulo: 'Barbearias & Estética',
      imagem: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80',
      descricao:
        'Visual marcante e moderno para barbearias, salões, manicures e studios de estética. Mostra tabela de serviços com clareza e facilita o agendamento imediato.',
      recursos: [
        'Tabela clara de cortes, combos e procedimentos',
        'Galeria de resultados e ambiente do studio',
        'Agendamento em 1 clique pelo WhatsApp',
        'Link integrado para Instagram e localização',
      ],
    },
    comercio: {
      tag: 'Lojas & Serviços',
      titulo: 'Comércio Local & Serviços',
      imagem: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80',
      descricao:
        'Estrutura versátil para oficinas, lojas de bairro, assistências técnicas, pet shops e prestadores de serviço que precisam transmitir confiança e profissionalismo.',
      recursos: [
        'Apresentação clara dos serviços oferecidos',
        'Botão rápido de orçamento no WhatsApp',
        'Avaliações de clientes da região',
        'Carregamento ultrarrápido no 4G/5G',
      ],
    },
    saude: {
      tag: 'Saúde & Bem-Estar',
      titulo: 'Clínicas, Studios & Consultórios',
      imagem: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      descricao:
        'Layout limpo e sofisticado para clínicas odontológicas, psicólogos, fisioterapeutas e estúdios de pilates que buscam autoridade e facilidade no agendamento.',
      recursos: [
        'Apresentação das especialidades e equipe',
        'Dúvidas frequentes para reduzir perguntas repetitivas',
        'Contato direto com a recepção no WhatsApp',
        'Design elegante e confiável',
      ],
    },
  },
};

/* ==========================================================================
   UTILITÁRIOS
   ========================================================================== */
function gerarLinkWhatsApp(mensagem) {
  const textoCodificado = encodeURIComponent(mensagem);
  return `https://wa.me/${CONFIG_NEGOCIO.whatsappNumero}?text=${textoCodificado}`;
}

/* ==========================================================================
   1. PRELOADER TEMÁTICO
   ========================================================================== */
function iniciarPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const esconderPreloader = () => {
    preloader.classList.add('hidden');
  };

  window.addEventListener('load', () => {
    setTimeout(esconderPreloader, 350);
  });

  // Garantia de fallback caso algum recurso externo demore
  setTimeout(esconderPreloader, 1800);
}

/* ==========================================================================
   2. NAVBAR INTELIGENTE & MENU MOBILE
   ========================================================================== */
function iniciarNavbar() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const atualizarEstadoScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 36);
  };

  window.addEventListener('scroll', atualizarEstadoScroll, { passive: true });
  atualizarEstadoScroll();

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const aberto = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(aberto));
      mobileMenu.setAttribute('aria-hidden', String(!aberto));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }
}

/* ==========================================================================
   3. INDICADOR DINÂMICO DE ATENDIMENTO (HORÁRIO DE BRASÍLIA)
   ========================================================================== */
function iniciarStatusAtendimento() {
  const badges = document.querySelectorAll('[data-status-badge]');
  if (!badges.length) return;

  const atualizarStatus = () => {
    const agora = new Date();
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: CONFIG_NEGOCIO.fusoHorario,
      weekday: 'short',
      hour: '2-digit',
      hour12: false,
    }).formatToParts(agora);

    const mapaDias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const diaSemanaStr = partes.find((p) => p.type === 'weekday')?.value || 'Mon';
    const horaAtual = parseInt(partes.find((p) => p.type === 'hour')?.value || '12', 10);
    const diaSemana = mapaDias[diaSemanaStr];

    const { diasUteis, horaInicio, horaFim } = CONFIG_NEGOCIO.horarioAtendimento;
    const online = diasUteis.includes(diaSemana) && horaAtual >= horaInicio && horaAtual < horaFim;

    badges.forEach((badge) => {
      const texto = badge.querySelector('[data-status-text]');
      badge.classList.toggle('is-online', online);
      badge.classList.toggle('is-offline', !online);
      if (texto) {
        texto.textContent = online
          ? `${CONFIG_NEGOCIO.responsavel} Online Agora`
          : 'Atendimento via WhatsApp';
      }
    });
  };

  atualizarStatus();
  setInterval(atualizarStatus, 60000);
}

/* ==========================================================================
   4. SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function iniciarScrollReveal() {
  const elementos = document.querySelectorAll('.reveal');
  if (!elementos.length) return;

  if (!('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elementos.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. LINKS DIRETOS DO WHATSAPP
   ========================================================================== */
function iniciarLinksWhatsApp() {
  const heroBtn = document.getElementById('hero-whatsapp-cta');
  const contactBtn = document.getElementById('contact-whatsapp-cta');
  const floatingBtn = document.getElementById('floating-whatsapp');

  const msgSite = `Olá ${CONFIG_NEGOCIO.responsavel}! Vi o site da ${CONFIG_NEGOCIO.marca} e quero fazer o site profissional da minha empresa por R$ 34,99.`;
  const msgContato = `Olá ${CONFIG_NEGOCIO.responsavel}! Gostaria de tirar uma dúvida sobre os sites da ${CONFIG_NEGOCIO.marca}.`;

  if (heroBtn) {
    heroBtn.href = gerarLinkWhatsApp(msgSite);
    heroBtn.target = '_blank';
    heroBtn.rel = 'noopener noreferrer';
  }

  if (contactBtn) {
    contactBtn.href = gerarLinkWhatsApp(msgContato);
    contactBtn.target = '_blank';
    contactBtn.rel = 'noopener noreferrer';
  }

  if (floatingBtn) {
    floatingBtn.href = gerarLinkWhatsApp(msgSite);
  }
}

/* ==========================================================================
   6. TABELA DE PREÇOS & MONTADOR RÁPIDO (WHATSAPP CHECKOUT)
   ========================================================================== */
function iniciarCheckoutWhatsApp() {
  const form = document.getElementById('whatsapp-checkout-form');
  const summaryService = document.getElementById('summary-service');
  const summaryPrice = document.getElementById('summary-price');
  const feedback = document.getElementById('form-feedback');
  const radioInputs = document.querySelectorAll('input[name="servico"]');
  const selectButtons = document.querySelectorAll('[data-select-service]');
  const pricingCards = document.querySelectorAll('[data-service-card]');
  const empresaInput = document.getElementById('empresa');
  const simuladorEl = document.getElementById('simulador');

  if (!form) return;

  const atualizarServicoSelecionado = (chaveServico) => {
    const servico = CONFIG_NEGOCIO.servicos[chaveServico];
    if (!servico) return;

    if (summaryService) summaryService.textContent = servico.nome;
    if (summaryPrice) summaryPrice.textContent = servico.preco;

    // Atualiza pills
    radioInputs.forEach((radio) => {
      const ativo = radio.value === chaveServico;
      radio.checked = ativo;
      radio.closest('.service-pill')?.classList.toggle('active', ativo);
    });

    // Destaca o card correspondente
    pricingCards.forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.serviceCard === chaveServico);
    });
  };

  radioInputs.forEach((radio) => {
    radio.addEventListener('change', () => {
      atualizarServicoSelecionado(radio.value);
    });
  });

  selectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chave = btn.dataset.selectService;
      atualizarServicoSelecionado(chave);
      if (simuladorEl) {
        simuladorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (empresaInput) {
        setTimeout(() => empresaInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (feedback) feedback.textContent = '';

    const servicoChave = form.querySelector('input[name="servico"]:checked')?.value || 'site-completo';
    const servico = CONFIG_NEGOCIO.servicos[servicoChave];
    const empresa = document.getElementById('empresa')?.value.trim() || '';
    const ramo = document.getElementById('ramo')?.value.trim() || '';
    const detalhes = document.getElementById('detalhes')?.value.trim() || '';

    if (!empresa || !ramo) {
      if (feedback) {
        feedback.textContent = 'Por favor, informe o nome da empresa e o ramo de atuação antes de enviar.';
      }
      if (!empresa) {
        document.getElementById('empresa')?.focus();
      } else {
        document.getElementById('ramo')?.focus();
      }
      return;
    }

    const linhas = [
      `Olá ${CONFIG_NEGOCIO.responsavel}! Vim pelo site da *${CONFIG_NEGOCIO.marca}* e gostaria de solicitar um serviço:`,
      '',
      `*Serviço:* ${servico.nome} (${servico.preco})`,
      `*Empresa:* ${empresa}`,
      `*Ramo:* ${ramo}`,
    ];

    if (detalhes) {
      linhas.push(`*Observações:* ${detalhes}`);
    }

    linhas.push('', 'Podemos começar?');

    const url = gerarLinkWhatsApp(linhas.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Estado inicial
  atualizarServicoSelecionado('site-completo');
}

/* ==========================================================================
   7. LIGHTBOX MODAL DO PORTFÓLIO
   ========================================================================== */
function iniciarPortfolioModal() {
  const modal = document.getElementById('portfolio-modal');
  const cards = document.querySelectorAll('[data-portfolio-id]');
  if (!modal || !cards.length) return;

  const modalImg = document.getElementById('modal-image');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeatures = document.getElementById('modal-features');
  const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
  const closeTriggers = modal.querySelectorAll('[data-close-modal]');

  const abrirModal = (id) => {
    const item = CONFIG_NEGOCIO.portfolio[id];
    if (!item) return;

    modalImg.src = item.imagem;
    modalImg.alt = `Modelo ${item.titulo}`;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.titulo;
    modalDesc.textContent = item.descricao;

    modalFeatures.innerHTML = '';
    item.recursos.forEach((rec) => {
      const li = document.createElement('li');
      li.textContent = rec;
      modalFeatures.appendChild(li);
    });

    const msg = `Olá ${CONFIG_NEGOCIO.responsavel}! Gostei do modelo "${item.titulo}" no portfólio da ${CONFIG_NEGOCIO.marca} e quero um site nesse estilo por R$ 34,99.`;
    modalWhatsappBtn.href = gerarLinkWhatsApp(msg);
    modalWhatsappBtn.target = '_blank';
    modalWhatsappBtn.rel = 'noopener noreferrer';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const fecharModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => abrirModal(card.dataset.portfolioId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirModal(card.dataset.portfolioId);
      }
    });
  });

  closeTriggers.forEach((btn) => btn.addEventListener('click', fecharModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      fecharModal();
    }
  });
}

/* ==========================================================================
   8. CARROSSEL DE DEPOIMENTOS
   ========================================================================== */
function iniciarCarrossel() {
  const wrapper = document.getElementById('testimonials-carousel');
  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (!wrapper || !track) return;

  const slides = Array.from(track.children);
  let indiceAtual = 0;
  let timerAutoPlay = null;
  let inicioToqueX = 0;

  const itensVisiveis = () => (window.innerWidth >= 1024 ? 2 : 1);
  const maxIndice = () => Math.max(0, slides.length - itensVisiveis());

  const renderizarDots = () => {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const totalPosicoes = maxIndice() + 1;

    for (let i = 0; i < totalPosicoes; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === indiceAtual ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
      dot.addEventListener('click', () => {
        irPara(i);
        reiniciarAutoPlay();
      });
      dotsContainer.appendChild(dot);
    }
  };

  const atualizarPosicao = () => {
    const limite = maxIndice();
    if (indiceAtual > limite) indiceAtual = limite;
    if (indiceAtual < 0) indiceAtual = 0;

    const cardWidth = slides[0].getBoundingClientRect().width;
    const estilo = window.getComputedStyle(slides[0]);
    const margemDireita = parseFloat(estilo.marginRight) || 0;
    const deslocamento = indiceAtual * (cardWidth + margemDireita);

    track.style.transform = `translateX(-${deslocamento}px)`;

    const dots = dotsContainer?.querySelectorAll('.carousel-dot') || [];
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === indiceAtual);
    });
  };

  const irPara = (novoIndice) => {
    const limite = maxIndice();
    if (novoIndice > limite) {
      indiceAtual = 0;
    } else if (novoIndice < 0) {
      indiceAtual = limite;
    } else {
      indiceAtual = novoIndice;
    }
    atualizarPosicao();
  };

  const iniciarAutoPlay = () => {
    pararAutoPlay();
    timerAutoPlay = setInterval(() => irPara(indiceAtual + 1), 6000);
  };

  const pararAutoPlay = () => {
    if (timerAutoPlay) clearInterval(timerAutoPlay);
  };

  const reiniciarAutoPlay = () => {
    pararAutoPlay();
    iniciarAutoPlay();
  };

  prevBtn?.addEventListener('click', () => {
    irPara(indiceAtual - 1);
    reiniciarAutoPlay();
  });

  nextBtn?.addEventListener('click', () => {
    irPara(indiceAtual + 1);
    reiniciarAutoPlay();
  });

  wrapper.addEventListener('mouseenter', pararAutoPlay);
  wrapper.addEventListener('mouseleave', iniciarAutoPlay);

  // Suporte a swipe em telas touch
  track.addEventListener(
    'touchstart',
    (e) => {
      inicioToqueX = e.changedTouches[0].clientX;
      pararAutoPlay();
    },
    { passive: true }
  );

  track.addEventListener(
    'touchend',
    (e) => {
      const fimToqueX = e.changedTouches[0].clientX;
      const diff = inicioToqueX - fimToqueX;
      if (Math.abs(diff) > 45) {
        irPara(diff > 0 ? indiceAtual + 1 : indiceAtual - 1);
      }
      iniciarAutoPlay();
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    renderizarDots();
    atualizarPosicao();
  });

  renderizarDots();
  atualizarPosicao();
  iniciarAutoPlay();
}

/* ==========================================================================
   9. FAQ ACORDEÃO
   ========================================================================== */
function iniciarFaq() {
  const itens = document.querySelectorAll('.faq-item');
  if (!itens.length) return;

  itens.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const jaAtivo = item.classList.contains('active');

      itens.forEach((outro) => {
        outro.classList.remove('active');
        outro.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!jaAtivo) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   10. BOTÃO VOLTAR AO TOPO & ANO ATUAL
   ========================================================================== */
function iniciarExtras() {
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (backToTop) {
    window.addEventListener(
      'scroll',
      () => {
        backToTop.classList.toggle('visible', window.scrollY > 420);
      },
      { passive: true }
    );

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   INICIALIZAÇÃO GERAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  iniciarPreloader();
  iniciarNavbar();
  iniciarStatusAtendimento();
  iniciarScrollReveal();
  iniciarLinksWhatsApp();
  iniciarCheckoutWhatsApp();
  iniciarPortfolioModal();
  iniciarCarrossel();
  iniciarFaq();
  iniciarExtras();
});
