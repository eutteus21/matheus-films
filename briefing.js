/**
 * Matheus.Films — Fluxo Interativo do Briefing (/briefing)
 * 6 passos rápidos, barra de progresso leve e isolamento completo por nicho.
 */

const BRIEFING_CONFIG = {
  brandName: 'Matheus.Films',
  whatsappNumber: '5513997177612',
};

const NICHE_META = {
  imobiliaria: {
    label: 'Imobiliária / Corretor',
    step4Kicker: 'Passo 4 — Detalhes do Imóvel',
    step4Title: 'DETALHES DO <span class="accent">IMÓVEL</span>',
    step4Lead: 'Esses pontos ajudam a valorizar o imóvel no ângulo e na luz certos.',
    objectives: [
      'Vender um imóvel',
      'Divulgar lançamento',
      'Captar leads (tráfego pago)',
      'Fortalecer minha marca pessoal',
      'Aluguel / temporada',
    ],
    audiencePlaceholder: 'Ex.: Famílias buscando alto padrão em Praia Grande, investidores, compradores de 1º imóvel...',
  },
  restaurante: {
    label: 'Restaurante / Gastronomia',
    step4Kicker: 'Passo 4 — Detalhes da Casa e Cardápio',
    step4Title: 'DETALHES DA <span class="accent">CASA E CARDÁPIO</span>',
    step4Lead: 'Me conta o que dá mais água na boca na sua casa para destacarmos na filmagem.',
    objectives: [
      'Atrair clientes para o salão',
      'Impulsionar delivery',
      'Lançar prato ou cardápio novo',
      'Rodar anúncio / tráfego pago',
      'Fortalecer a marca no Instagram',
    ],
    audiencePlaceholder: 'Ex.: Moradores de Praia Grande e Santos, casais para jantar, jovens no happy hour, famílias no fim de semana...',
  },
  politica: {
    label: 'Política / Campanha',
    step4Kicker: 'Passo 4 — Detalhes da Campanha / Mandato',
    step4Title: 'ESTRATÉGIA DA <span class="accent">COMUNICAÇÃO</span>',
    step4Lead: 'Alinhamento rápido para fugir do vídeo quadradão e gerar conexão real com o eleitor.',
    objectives: [
      'Conectar com eleitores no feed',
      'Divulgar entregas e projetos',
      'Fortalecer posicionamento / discurso',
      'Cobrir agendas e caminhadas',
      'Aumentar alcance no WhatsApp e Reels',
    ],
    audiencePlaceholder: 'Ex.: Moradores de bairros específicos, jovens eleitores, comerciantes, lideranças comunitárias...',
  },
  outro: {
    label: 'Outro projeto',
    step4Kicker: 'Passo 4 — Detalhes do Projeto',
    step4Title: 'DETALHES DO <span class="accent">PROJETO</span>',
    step4Lead: 'Conte rapidamente o que precisa ganhar destaque nesse material.',
    objectives: [
      'Vender serviço ou produto',
      'Rodar anúncio / tráfego pago',
      'Fortalecer a marca',
      'Cobertura de evento',
      'Conteúdo recorrente para redes',
    ],
    audiencePlaceholder: 'Ex.: Clientes locais na Baixada Santista, empresas B2B, público jovem no Instagram...',
  },
};

(function initBriefing() {
  const TOTAL_STEPS = 6;
  let currentStep = 0; // 0 = Intro, 1..6 = Perguntas, 7 = Resumo final
  let selectedNiche = '';

  const singleState = {};
  const multiState = {
    objectives: [],
    channels: [],
    rest_scenes: [],
    pol_format: [],
  };

  const stepCards = document.querySelectorAll('.step-card');
  const progressShell = document.getElementById('progress-shell');
  const progressLabel = document.getElementById('progress-label');
  const progressTimeHint = document.getElementById('progress-time-hint');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');

  const nameInput = document.getElementById('client-name');
  const phoneInput = document.getElementById('client-phone');
  const companyInput = document.getElementById('client-company');
  const errName = document.getElementById('err-name');
  const errNiche = document.getElementById('err-niche');

  const objectiveChipsContainer = document.getElementById('objective-chips');
  const targetAudienceInput = document.getElementById('target-audience');

  const nicheStepKicker = document.getElementById('niche-step-kicker');
  const nicheStepTitle = document.getElementById('niche-step-title');
  const nicheStepLead = document.getElementById('niche-step-lead');

  const speakingWhoWrap = document.getElementById('speaking-who-wrap');
  const dronePermWrap = document.getElementById('drone-perm-wrap');

  const summaryPre = document.getElementById('summary-preview-text');
  const waSendBtn = document.getElementById('send-briefing-wa-btn');
  const copyBtn = document.getElementById('copy-briefing-btn');
  const downloadBtn = document.getElementById('download-briefing-btn');
  const toastEl = document.getElementById('toast');

  let latestPlainSummary = '';
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  // -------------------------------------------------------------------------
  // Progress Bar & Step Transitions (designed to feel light and fast)
  // -------------------------------------------------------------------------
  const timeHints = {
    1: 'Cerca de 2 min',
    2: 'Super rápido',
    3: 'Na metade',
    4: 'Quase lá',
    5: 'Falta pouco',
    6: 'Último passo',
  };

  function updateProgressUI() {
    if (currentStep === 0) {
      progressShell.classList.remove('is-visible');
      progressFill.style.width = '0%';
      progressBar.setAttribute('aria-valuenow', '0');
      return;
    }

    progressShell.classList.add('is-visible');

    if (currentStep >= 1 && currentStep <= TOTAL_STEPS) {
      // Visual head-start so progress bar feels brisk and encouraging
      const pct = Math.round(((currentStep - 0.15) / TOTAL_STEPS) * 100);
      progressLabel.innerHTML = `Passo <strong>${currentStep}</strong> de ${TOTAL_STEPS}`;
      progressTimeHint.querySelector('span').textContent = timeHints[currentStep] || 'Rápido';
      progressFill.style.width = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(pct));
    } else {
      progressLabel.innerHTML = `<strong>Concluído!</strong>`;
      progressTimeHint.querySelector('span').textContent = 'Pronto para enviar';
      progressFill.style.width = '100%';
      progressBar.setAttribute('aria-valuenow', '100');
    }
  }

  function goToStep(stepNum) {
    currentStep = stepNum;
    stepCards.forEach((card) => {
      card.classList.toggle('is-active', Number(card.dataset.step) === stepNum);
    });
    updateProgressUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // -------------------------------------------------------------------------
  // Niche Selection & Strict Isolation Across Steps
  // -------------------------------------------------------------------------
  function applyNicheAdaptation(nicheKey) {
    const meta = NICHE_META[nicheKey];
    if (!meta) return;

    selectedNiche = nicheKey;
    multiState.objectives = [];

    // Rebuild Step 2 objective chips exclusively for chosen niche
    objectiveChipsContainer.innerHTML = '';
    meta.objectives.forEach((objText) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.dataset.value = objText;
      btn.textContent = objText;
      btn.addEventListener('click', () => {
        const active = btn.classList.toggle('is-selected');
        if (active) {
          if (!multiState.objectives.includes(objText)) multiState.objectives.push(objText);
        } else {
          multiState.objectives = multiState.objectives.filter((item) => item !== objText);
        }
      });
      objectiveChipsContainer.appendChild(btn);
    });

    if (targetAudienceInput) {
      targetAudienceInput.placeholder = meta.audiencePlaceholder;
    }

    // Update Step 4 header & show ONLY the chosen niche panel
    if (nicheStepKicker) nicheStepKicker.textContent = meta.step4Kicker;
    if (nicheStepTitle) nicheStepTitle.innerHTML = meta.step4Title;
    if (nicheStepLead) nicheStepLead.textContent = meta.step4Lead;

    document.querySelectorAll('.niche-panel').forEach((panel) => {
      panel.classList.toggle('is-visible', panel.id === `niche-panel-${nicheKey}`);
    });
  }

  const nicheOptions = document.querySelectorAll('.niche-option[data-niche]');
  nicheOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      nicheOptions.forEach((el) => {
        el.classList.remove('is-selected');
        el.setAttribute('aria-checked', 'false');
      });
      opt.classList.add('is-selected');
      opt.setAttribute('aria-checked', 'true');
      errNiche.classList.remove('is-visible');
      applyNicheAdaptation(opt.dataset.niche);
    });
  });

  // -------------------------------------------------------------------------
  // Generic Single-Select and Multi-Select Chip Groups
  // -------------------------------------------------------------------------
  document.querySelectorAll('[data-single-group]').forEach((group) => {
    const key = group.dataset.singleGroup;
    group.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const alreadySelected = btn.classList.contains('is-selected');
        group.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('is-selected'));

        if (alreadySelected) {
          delete singleState[key];
        } else {
          btn.classList.add('is-selected');
          singleState[key] = btn.dataset.value;
        }

        // Toggle conditional fields cleanly
        if (key === 'speaking' && speakingWhoWrap) {
          speakingWhoWrap.classList.toggle('is-visible', singleState.speaking === 'Sim' || singleState.speaking === 'Ainda em dúvida');
        }
        if (key === 'drone' && dronePermWrap) {
          dronePermWrap.classList.toggle('is-visible', singleState.drone === 'Sim, quero drone');
        }
      });
    });
  });

  document.querySelectorAll('[data-multi-group]').forEach((group) => {
    const key = group.dataset.multiGroup;
    if (!multiState[key]) multiState[key] = [];
    group.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.value;
        const active = btn.classList.toggle('is-selected');
        if (active) {
          if (!multiState[key].includes(val)) multiState[key].push(val);
        } else {
          multiState[key] = multiState[key].filter((item) => item !== val);
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // Navigation Buttons
  // -------------------------------------------------------------------------
  document.getElementById('start-briefing-btn').addEventListener('click', () => {
    goToStep(1);
  });

  document.getElementById('step-1-next').addEventListener('click', () => {
    let valid = true;
    const nameVal = nameInput.value.trim();

    if (!nameVal) {
      nameInput.classList.add('is-invalid');
      errName.classList.add('is-visible');
      valid = false;
    } else {
      nameInput.classList.remove('is-invalid');
      errName.classList.remove('is-visible');
    }

    if (!selectedNiche) {
      errNiche.classList.add('is-visible');
      valid = false;
    } else {
      errNiche.classList.remove('is-visible');
    }

    if (valid) goToStep(2);
  });

  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) {
      nameInput.classList.remove('is-invalid');
      errName.classList.remove('is-visible');
    }
  });

  document.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (currentStep < TOTAL_STEPS) goToStep(currentStep + 1);
    });
  });

  document.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (currentStep > 0) goToStep(currentStep - 1);
    });
  });

  document.getElementById('finish-briefing-btn').addEventListener('click', () => {
    renderSummary();
    goToStep(7);
  });

  document.getElementById('edit-briefing-btn').addEventListener('click', () => {
    goToStep(1);
  });

  // -------------------------------------------------------------------------
  // Build Clean Formatted Summary (WhatsApp + Plain Text / .txt Download)
  // -------------------------------------------------------------------------
  function valOrEmpty(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function buildSummary(forWhatsApp) {
    const b = (txt) => (forWhatsApp ? `*${txt}*` : txt);
    const meta = NICHE_META[selectedNiche] || NICHE_META.outro;

    const lines = [];
    lines.push(`${b('BRIEFING CRIATIVO — MATHEUS.FILMS')}`);
    lines.push('');

    // Identificação
    lines.push(b('1. Identificação'));
    lines.push(`- Nome: ${nameInput.value.trim()}`);
    if (phoneInput.value.trim()) lines.push(`- WhatsApp: ${phoneInput.value.trim()}`);
    if (companyInput.value.trim()) lines.push(`- Empresa / Projeto: ${companyInput.value.trim()}`);
    lines.push(`- Nicho: ${meta.label}`);

    // Objetivo e Público
    const objParts = [...multiState.objectives];
    const objExtra = valOrEmpty('objective-extra');
    if (objExtra) objParts.push(objExtra);
    const audience = valOrEmpty('target-audience');

    if (objParts.length || audience) {
      lines.push('');
      lines.push(b('2. Objetivo e Público-Alvo'));
      if (objParts.length) lines.push(`- Objetivo: ${objParts.join(', ')}`);
      if (audience) lines.push(`- Público-alvo: ${audience}`);
    }

    // Serviço, Quantidade e Canais
    const service = singleState.service;
    const quantity = singleState.quantity;
    const channels = multiState.channels;
    const aspect = singleState.aspect;

    if (service || quantity || channels.length || aspect) {
      lines.push('');
      lines.push(b('3. Serviço, Quantidade e Formato'));
      if (service) lines.push(`- Serviço: ${service}`);
      if (quantity) lines.push(`- Quantidade aproximada: ${quantity}`);
      if (channels.length) lines.push(`- Onde publicar: ${channels.join(', ')}`);
      if (aspect) lines.push(`- Formato: ${aspect}`);
    }

    // Bloco Exclusivo do Nicho (ZERO vazamento de outros nichos)
    const nicheLines = [];
    if (selectedNiche === 'imobiliaria') {
      if (singleState.imob_type) nicheLines.push(`- Tipo de imóvel: ${singleState.imob_type}`);
      if (singleState.imob_focus) nicheLines.push(`- Foco: ${singleState.imob_focus}`);
      if (valOrEmpty('imob-highlights')) nicheLines.push(`- Diferenciais imperdíveis: ${valOrEmpty('imob-highlights')}`);
      if (singleState.imob_presenter) nicheLines.push(`- Apresentação: ${singleState.imob_presenter}`);
      if (singleState.imob_auth) nicheLines.push(`- Autorização de condomínio/drone: ${singleState.imob_auth}`);
      if (singleState.imob_light) nicheLines.push(`- Melhor luz natural: ${singleState.imob_light}`);
      if (nicheLines.length) {
        lines.push('');
        lines.push(b('4. Detalhes do Imóvel'));
        lines.push(...nicheLines);
      }
    } else if (selectedNiche === 'restaurante') {
      if (valOrEmpty('rest-dishes')) nicheLines.push(`- Carros-chefe (pratos/drinks): ${valOrEmpty('rest-dishes')}`);
      if (multiState.rest_scenes.length) nicheLines.push(`- Cenas desejadas: ${multiState.rest_scenes.join(', ')}`);
      if (singleState.rest_focus) nicheLines.push(`- Foco principal: ${singleState.rest_focus}`);
      if (singleState.rest_time) nicheLines.push(`- Melhor horário para gravar: ${singleState.rest_time}`);
      if (nicheLines.length) {
        lines.push('');
        lines.push(b('4. Detalhes da Casa e Cardápio'));
        lines.push(...nicheLines);
      }
    } else if (selectedNiche === 'politica') {
      if (multiState.pol_format.length) nicheLines.push(`- Formatos prioritários: ${multiState.pol_format.join(', ')}`);
      if (singleState.pol_tone) nicheLines.push(`- Tom da comunicação: ${singleState.pol_tone}`);
      if (valOrEmpty('pol-topics')) nicheLines.push(`- Pautas prioritárias: ${valOrEmpty('pol-topics')}`);
      if (nicheLines.length) {
        lines.push('');
        lines.push(b('4. Detalhes da Campanha / Mandato'));
        lines.push(...nicheLines);
      }
    } else if (selectedNiche === 'outro') {
      if (valOrEmpty('other-details')) {
        lines.push('');
        lines.push(b('4. Detalhes do Projeto'));
        lines.push(`- Pontos principais: ${valOrEmpty('other-details')}`);
      }
    }

    // Câmera, Drone e Referências
    const speaking = singleState.speaking;
    const speakingWho = valOrEmpty('speaking-who');
    const drone = singleState.drone;
    const droneNotes = valOrEmpty('drone-notes');
    const refLinks = valOrEmpty('ref-links');
    const refDislikes = valOrEmpty('ref-dislikes');

    if (speaking || drone || refLinks || refDislikes) {
      lines.push('');
      lines.push(b('5. Câmera, Drone e Referências'));
      if (speaking) {
        const whoText = speakingWho ? ` (${speakingWho})` : '';
        lines.push(`- Alguém falando na câmera: ${speaking}${whoText}`);
      }
      if (drone) {
        const dText = droneNotes ? ` — ${droneNotes}` : '';
        lines.push(`- Imagens com Drone: ${drone}${dText}`);
      }
      if (refLinks) lines.push(`- Referências: ${refLinks}`);
      if (refDislikes) lines.push(`- Evitar / Não gosta: ${refDislikes}`);
    }

    // Local, Data e Prazo
    const loc = valOrEmpty('shoot-location');
    const avail = valOrEmpty('shoot-availability');
    const deadline = valOrEmpty('shoot-deadline');

    if (loc || avail || deadline) {
      lines.push('');
      lines.push(b('6. Local, Data e Prazo'));
      if (loc) lines.push(`- Local / Cidade: ${loc}`);
      if (avail) lines.push(`- Melhores dias e horários: ${avail}`);
      if (deadline) lines.push(`- Data limite de entrega: ${deadline}`);
    }

    return lines.join('\n');
  }

  function renderSummary() {
    latestPlainSummary = buildSummary(false);
    const waSummary = buildSummary(true);

    if (summaryPre) summaryPre.textContent = latestPlainSummary;
    if (waSendBtn) {
      waSendBtn.href = `https://wa.me/${BRIEFING_CONFIG.whatsappNumber}?text=${encodeURIComponent(waSummary)}`;
    }
  }

  // Copy & Download Actions
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!latestPlainSummary) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(latestPlainSummary)
          .then(() => showToast('Briefing copiado! Agora é só colar onde preferir.'))
          .catch(() => showToast('Selecione o texto acima para copiar.'));
      } else {
        showToast('Selecione o texto acima para copiar.');
      }
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (!latestPlainSummary) return;
      const slug = (nameInput.value.trim() || 'cliente')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const blob = new Blob([latestPlainSummary], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `briefing-matheus-films-${slug || 'cliente'}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Resumo baixado em .txt!');
    });
  }
})();
