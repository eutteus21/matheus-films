/**
 * Matheus.Films — Configuração Principal & Interatividade
 * ---------------------------------------------------------------------------
 * COMO ADICIONAR SEUS VÍDEOS E FOTOS REAIS:
 * 1. Vídeos: em `PORTFOLIO_VIDEOS`, cole o caminho ou URL do seu `.mp4` em `videoUrl`
 *    (ex: "./videos/imovel-1.mp4").
 * 2. Fotos dos 4 equipamentos: substitua os arquivos verticais em `./assets/`:
 *    - equip-sony-zve10.jpg
 *    - equip-dji-lito-x1.jpg
 *    - equip-hollyland-lark-m2.jpg
 *    - equip-scorp-mini-3-pro.jpg
 */

const SITE_CONFIG = {
  brandName: 'Matheus.Films',
  region: 'Baixada Santista (013) — Praia Grande, Santos e região',
  whatsappNumber: '5513997177612',
  displayPhone: '(13) 99717-7612',
  instagramHandle: '@matheeus.films',
  instagramUrl: 'https://instagram.com/matheeus.films',
};

const PORTFOLIO_VIDEOS = {
  showreel: {
    niche: 'Showreel Oficial — Baixada Santista 013',
    segmentPrefill: 'Imobiliária',
    title: 'Matheus.Films — Drone, Câmera & Edição',
    desc: 'Compilado com tomadas aéreas, tours imobiliários dinâmicos, bastidores políticos de alta conexão e gastronomia cinematográfica.',
    gear: 'Sony ZV-E10 | DJI Lito X1 | Hollyland Lark M2 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/hero-showreel.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 32,
  },
  'imob-mansao': {
    niche: 'Imobiliária — Drone + 4K',
    segmentPrefill: 'Imobiliária',
    title: 'Residência Alto Padrão — Golden Hour',
    desc: 'Abertura aérea ao entardecer valorizando arquitetura, iluminação da piscina e integração com a natureza, seguida de tour fluido estabilizado.',
    gear: 'DJI Lito X1 | Sony ZV-E10 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/imob-drone-featured.jpg',
    videoUrl: '',
    wide: true,
    durationSec: 45,
  },
  'imob-corretor': {
    niche: 'Imobiliária — Tour Guiado',
    segmentPrefill: 'Imobiliária',
    title: 'Apresentação Dinâmica com Corretor',
    desc: 'Vídeo vertical pensado para parar o feed: gancho rápido nos 3 primeiros segundos, áudio sem fio cristalino e cortes ágeis destacando os diferenciais.',
    gear: 'Sony ZV-E10 | Hollyland Lark M2 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/imob-corretor.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 38,
  },
  'imob-cobertura': {
    niche: 'Imobiliária — Interior 4K',
    segmentPrefill: 'Imobiliária',
    title: 'Cobertura com Vista Panorâmica',
    desc: 'Movimentos suaves com gimbal e lente grande-angular para mostrar a amplitude real dos ambientes combinada com color grading quente ao pôr do sol.',
    gear: 'Sony ZV-E10 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/imob-interior.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 34,
  },
  'imob-entorno': {
    niche: 'Imobiliária — Drone Aéreo',
    segmentPrefill: 'Imobiliária',
    title: 'Valorização do Bairro e Localização',
    desc: 'Planos aéreos noturnos e crepusculares mostrando acessos, avenida principal e a força da região onde o imóvel está inserido.',
    gear: 'DJI Lito X1 | Edição Cinematográfica',
    poster: './assets/drone-aereo.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 28,
  },
  'imob-lancamento': {
    niche: 'Imobiliária — Tráfego Pago',
    segmentPrefill: 'Imobiliária',
    title: 'Teaser Rápido de Lançamento',
    desc: 'Edição de alto impacto com cortes no ritmo da trilha, ideal para campanhas de anúncios focadas em geração de leads qualificados.',
    gear: 'DJI Lito X1 | Sony ZV-E10',
    poster: './assets/imob-drone-featured.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 24,
  },
  'pol-ruas': {
    niche: 'Política — Conexão nas Ruas',
    segmentPrefill: 'Política / Campanha',
    title: 'Caminhada e Escuta Real nos Bairros',
    desc: 'Captação documental próxima das pessoas, fugindo totalmente do formato engessado. Mostra presença verdadeira, empatia e gera identificação imediata no feed.',
    gear: 'Sony ZV-E10 | Hollyland Lark M2 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/politica-ruas.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 40,
  },
  'pol-discurso': {
    niche: 'Política — Retenção e Discurso',
    segmentPrefill: 'Política / Campanha',
    title: 'Cortes de Discurso que Prendem Atenção',
    desc: 'Seleção dos melhores trechos de fala, ritmo acelerado, áudio limpo e enquadramento cinematográfico prontos para viralizar no Instagram e WhatsApp.',
    gear: 'Sony ZV-E10 | Hollyland Lark M2',
    poster: './assets/politica-discurso.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 35,
  },
  'rest-prato': {
    niche: 'Restaurantes — Gastronomia 4K',
    segmentPrefill: 'Restaurante',
    title: 'Finalização na Cozinha e Textura Real',
    desc: 'Closes nítidos do preparo, vapor subindo e acabamento do chef com som ambiente envolvente para despertar desejo imediato no público.',
    gear: 'Sony ZV-E10 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/restaurante-prato.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 26,
  },
  'rest-drinks': {
    niche: 'Restaurantes — Bar & Experiência',
    segmentPrefill: 'Restaurante',
    title: 'Drinks Defumados, Brasa e Clima da Casa',
    desc: 'Combinação de iluminação moody, cortes rítmicos e detalhes da cozinha e do bar para vender a experiência completa antes mesmo do cliente reservar.',
    gear: 'Sony ZV-E10 | Gimbal Scorp Mini 3 Pro',
    poster: './assets/restaurante-drinks.jpg',
    videoUrl: '',
    wide: false,
    durationSec: 30,
  },
};

const PROOF_DATA = {
  imobiliaria: {
    quote:
      '“O vídeo com drone e áudio limpo mudou completamente a percepção do imóvel — os clientes já chegam na visita encantados.”',
    author: 'Foco em conversão — Corretores e Imobiliárias na Baixada Santista',
  },
  politica: {
    quote:
      '“Finalmente saímos daquele vídeo quadradão de política. Os cortes rápidos na rua aumentaram muito o engajamento e as mensagens no WhatsApp.”',
    author: 'Experiência real de 3 anos — Campanhas e Mandatos',
  },
  restaurante: {
    quote:
      '“Quando postamos os closes da cozinha e dos drinks no Reels, o pessoal começou a marcar os amigos na hora querendo reservar mesa.”',
    author: 'Visual que dá vontade — Restaurantes e Bares em Praia Grande e Santos',
  },
  drone: {
    quote:
      '“Agilidade na gravação e edição afiada. Em poucas horas de diária já saímos com material de câmera, gimbal e drone pronto para a semana inteira.”',
    author: 'Produção completa — Captação + Drone + Edição',
  },
};

(function initMatheusFilms() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const displayPhoneEl = document.getElementById('display-phone');
  if (displayPhoneEl) displayPhoneEl.textContent = SITE_CONFIG.displayPhone;

  const igLink = document.getElementById('instagram-link');
  const igHandle = document.getElementById('instagram-handle');
  if (igLink) igLink.href = SITE_CONFIG.instagramUrl;
  if (igHandle) igHandle.textContent = SITE_CONFIG.instagramHandle;

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  // -------------------------------------------------------------------------
  // 1. Tabs Navigation (Imobiliária, Política, Restaurantes, Todos, Equipamento)
  // -------------------------------------------------------------------------
  const tabButtons = document.querySelectorAll('.tab-btn[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function activateTab(tabName) {
    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
      if (isMatch) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${tabName}`);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Header nav links that jump straight to a specific tab
  document.querySelectorAll('[data-jump-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      activateTab(link.dataset.jumpTab);
    });
  });

  // -------------------------------------------------------------------------
  // 2. Social Proof Switcher
  // -------------------------------------------------------------------------
  const proofQuote = document.getElementById('proof-quote-text');
  const proofAuthorLabel = document.getElementById('proof-author-label');
  const proofPills = document.querySelectorAll('.proof-pill[data-proof]');

  proofPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.proof;
      const item = PROOF_DATA[key];
      if (!item) return;

      proofPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');

      if (proofQuote) proofQuote.textContent = item.quote;
      if (proofAuthorLabel) proofAuthorLabel.textContent = item.author;
    });
  });

  // -------------------------------------------------------------------------
  // 3. Interactive WhatsApp Message Builder (with Approximate Video Quantity)
  // -------------------------------------------------------------------------
  let selectedSegment = 'Imobiliária';
  let selectedService = 'Vídeo completo (captação + edição)';
  let selectedQuantity = '2 a 4 vídeos';

  const segmentChips = document.querySelectorAll('#segment-chips .chip-btn');
  const serviceChips = document.querySelectorAll('#service-chips .chip-btn');
  const quantityChips = document.querySelectorAll('#quantity-chips .chip-btn');
  const previewEl = document.getElementById('wa-preview-message');
  const sendBtn = document.getElementById('wa-send-btn');

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Bom dia';
    if (hour >= 12 && hour < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  function updateWhatsAppPreview() {
    const greeting = getGreeting();
    const msg = `${greeting}, Matheus! Vim pelo site da ${SITE_CONFIG.brandName}. Tenho interesse em ${selectedService} para ${selectedSegment}, com uma média de ${selectedQuantity}. Como funciona para agendarmos?`;
    if (previewEl) previewEl.textContent = msg;
    if (sendBtn) {
      sendBtn.href = buildWhatsAppUrl(msg);
    }
  }

  segmentChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedSegment = chip.dataset.segment;
      segmentChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      updateWhatsAppPreview();
    });
  });

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedService = chip.dataset.service;
      serviceChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      updateWhatsAppPreview();
    });
  });

  quantityChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedQuantity = chip.dataset.quantity;
      quantityChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      updateWhatsAppPreview();
    });
  });

  updateWhatsAppPreview();

  // Copy Phone Button + Toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(SITE_CONFIG.displayPhone)
          .then(() => showToast('Telefone (13) 99717-7612 copiado!'))
          .catch(() => showToast(`WhatsApp: ${SITE_CONFIG.displayPhone}`));
      } else {
        showToast(`WhatsApp: ${SITE_CONFIG.displayPhone}`);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 4. FAQ Accordion
  // -------------------------------------------------------------------------
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // -------------------------------------------------------------------------
  // 5. Video Preview Modal (with Direct WhatsApp CTA Link)
  // -------------------------------------------------------------------------
  const modal = document.getElementById('video-modal');
  const modalDialog = document.getElementById('modal-dialog');
  const modalMedia = document.getElementById('modal-media');
  const modalPoster = document.getElementById('modal-poster');
  const modalVideo = document.getElementById('modal-video');
  const modalSimControls = document.getElementById('modal-sim-controls');
  const modalProgressFill = document.getElementById('modal-progress-fill');
  const modalTimeLabel = document.getElementById('modal-time-label');
  const modalPlayToggle = document.getElementById('modal-play-toggle');
  const modalSoundToggle = document.getElementById('modal-sound-toggle');
  const modalNiche = document.getElementById('modal-niche');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalGear = document.getElementById('modal-gear');
  const modalQuoteBtn = document.getElementById('modal-quote-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  let simTimer = null;
  let simElapsed = 0;
  let simDuration = 30;
  let simPlaying = false;
  let simSoundOn = true;

  function formatSec(sec) {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function stopSim() {
    clearInterval(simTimer);
    simTimer = null;
    simPlaying = false;
    if (modalMedia) modalMedia.classList.remove('is-playing');
    if (modalPlayToggle) modalPlayToggle.textContent = 'Reproduzir';
  }

  function startSim() {
    clearInterval(simTimer);
    simPlaying = true;
    if (modalMedia) modalMedia.classList.add('is-playing');
    if (modalPlayToggle) modalPlayToggle.textContent = 'Pausar';

    simTimer = setInterval(() => {
      simElapsed += 0.2;
      if (simElapsed >= simDuration) {
        simElapsed = 0;
      }
      const pct = Math.min(100, (simElapsed / simDuration) * 100);
      if (modalProgressFill) modalProgressFill.style.width = `${pct}%`;
      if (modalTimeLabel) {
        modalTimeLabel.textContent = `${formatSec(simElapsed)} / ${formatSec(simDuration)}`;
      }
    }, 200);
  }

  function openVideoModal(videoId) {
    const data = PORTFOLIO_VIDEOS[videoId];
    if (!data || !modal) return;

    modalDialog.classList.toggle('is-wide', Boolean(data.wide));
    modalNiche.textContent = data.niche;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalGear.textContent = `Setup usado: ${data.gear}`;

    if (modalQuoteBtn) {
      const greeting = getGreeting();
      const waMsg = `${greeting}, Matheus! Vim pelo site da ${SITE_CONFIG.brandName}. Gostei do estilo "${data.title}" (${data.segmentPrefill}) e quero fazer um orçamento.`;
      modalQuoteBtn.href = buildWhatsAppUrl(waMsg);
    }

    if (data.videoUrl) {
      modalPoster.style.display = 'none';
      modalSimControls.style.display = 'none';
      modalVideo.style.display = 'block';
      modalVideo.src = data.videoUrl;
      modalVideo.play().catch(() => {});
    } else {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.style.display = 'none';
      modalPoster.style.display = 'block';
      modalPoster.src = data.poster;
      modalPoster.alt = data.title;
      modalSimControls.style.display = 'block';

      simDuration = data.durationSec || 30;
      simElapsed = 0;
      modalProgressFill.style.width = '0%';
      modalTimeLabel.textContent = `0:00 / ${formatSec(simDuration)}`;
      startSim();
    }

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    if (!modal) return;
    stopSim();
    modalVideo.pause();
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-video-id]').forEach((card) => {
    card.addEventListener('click', () => openVideoModal(card.dataset.videoId));
  });

  if (modalPlayToggle) {
    modalPlayToggle.addEventListener('click', () => {
      if (simPlaying) stopSim();
      else startSim();
    });
  }

  if (modalSoundToggle) {
    modalSoundToggle.addEventListener('click', () => {
      simSoundOn = !simSoundOn;
      modalSoundToggle.textContent = simSoundOn ? 'Som: ON' : 'Som: Mudo';
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeVideoModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeVideoModal();
    }
  });

  // -------------------------------------------------------------------------
  // 6. Hide mobile sticky CTA when user reaches #orcamento
  // -------------------------------------------------------------------------
  const stickyBar = document.getElementById('sticky-wa-bar');
  const contactSection = document.getElementById('orcamento');
  if (stickyBar && contactSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stickyBar.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(contactSection);
  }
})();
