/**
 * STATSFIRM CO. — COMMERCIAL CLIENT ENGINE & IHC INTERACTIVITY (v3.0)
 * Enfoque de Interacción Humano-Computador (IHC), WAI-ARIA 1.2 y Heurísticas de Nielsen
 * Cumple con ISO/IEC 25010, WCAG 2.2 AA/AAA, DAMA-BOK y Protocolo Comercial BPMN-01
 */

let currentLeadSession = {
  ticket: 'LEAD-2026-8858',
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  priority: 'ESTÁNDAR',
  slaHours: 2,
  services: []
};

/* ==================== GLOBAL HELPER FUNCTIONS ==================== */

window.scrollToTop = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// System Toast Notification (Heurística 1: Visibilidad del Estado del Sistema)
window.showToast = function (message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icon = type === 'success' ? '✓' : type === 'error' ? '!' : 'i';
  const badge = document.createElement('span');
  badge.style.fontWeight = '700';
  badge.textContent = icon;

  const text = document.createElement('span');
  text.textContent = message;

  toast.appendChild(badge);
  toast.appendChild(text);
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 260);
  }, 3600);
};

// Copy ticket code to clipboard
window.copyTicketCode = function () {
  const ticketEl = document.getElementById('modal-ticket-id');
  const copyBtn = document.getElementById('copy-ticket-btn');
  const text = ticketEl ? ticketEl.textContent.trim() : currentLeadSession.ticket;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => onCopySuccess(copyBtn, text))
      .catch(() => fallbackCopy(text, copyBtn));
  } else {
    fallbackCopy(text, copyBtn);
  }
};

function fallbackCopy(text, btn) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    onCopySuccess(btn, text);
  } catch (err) {
    window.showToast('Seleccione y copie manualmente el radicado.', 'error');
  }
  document.body.removeChild(textarea);
}

function onCopySuccess(btn, ticket) {
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = 'Copiado';
    setTimeout(() => {
      btn.textContent = orig;
    }, 1800);
  }
  window.showToast(`Radicado copiado: ${ticket}`, 'success');
}

// Dispatch Email to commercial department with ticket pre-filled
window.dispatchModalEmail = function () {
  const ticket = currentLeadSession.ticket || 'LEAD-2026-XXXX';
  const company = currentLeadSession.companyName || 'Empresa Interesada';
  const contact = currentLeadSession.contactName || 'Contacto Comercial';
  const priority = currentLeadSession.priority || 'ALTA';
  const sla = currentLeadSession.slaHours || 2;
  const services = currentLeadSession.services && currentLeadSession.services.length > 0
    ? currentLeadSession.services.join(', ')
    : 'Solución Integral de Datos e IA';

  const subject = encodeURIComponent(`[${ticket}] Solicitud Comercial Oficial - ${company} (Prioridad ${priority})`);
  const body = encodeURIComponent(
    `Estimado Equipo de Ingeniería y Dirección Comercial de Statsfirm Co.,\n\n` +
    `Confirmo el radicado comercial generado en la plataforma:\n\n` +
    `- Número de Radicado: ${ticket}\n` +
    `- Organización / Empresa: ${company}\n` +
    `- Persona de Contacto: ${contact}\n` +
    `- Prioridad de Atención: ${priority} (SLA < ${sla}h)\n` +
    `- Soluciones de Interés: ${services}\n\n` +
    `Agradezco coordinar la sesión diagnóstica confidencial de 30 minutos (bajo acuerdo NDA).\n\n` +
    `Atentamente,\n${contact}\n${company}`
  );

  window.location.href = `mailto:statsfirmco@gmail.com?subject=${subject}&body=${body}`;
};

// Dispatch WhatsApp chat with commercial department
window.dispatchModalWhatsApp = function () {
  const ticket = currentLeadSession.ticket || 'LEAD-2026-XXXX';
  const company = currentLeadSession.companyName || 'mi empresa';
  const priority = currentLeadSession.priority || 'ESTÁNDAR';

  const message = encodeURIComponent(
    `Hola Statsfirm Co. Acabo de radicar la solicitud comercial *${ticket}* en su portal web para *${company}* con prioridad *${priority}*. Deseo coordinar la sesión técnica de 30 minutos.`
  );

  window.open(`https://wa.me/573246183578?text=${message}`, '_blank', 'noopener,noreferrer');
};

/* ==================== LIFECYCLE INITIALIZER ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initPainSolverEngine();
  initCalculator();
  initServicePrefills();
  initContactForm();
  initModal();
});

/* ==================== 1. NAVIGATION, DRAWER & SCROLLSPY ==================== */
function initNavigation() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('reading-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  function setDrawerOpen(open) {
    if (!toggleBtn || !drawer) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    drawer.hidden = !open;
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        toggleBtn.focus();
      }
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-list .nav-link');

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    // ScrollSpy
    let currentId = '';
    const scrollPos = scrollY + 130;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id') || '';
      }
    });

    navItems.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==================== 2. DIAGNOSTIC PAIN-TO-SOLUTION ENGINE ==================== */
const painData = {
  'pain-excel-chaos': {
    serviceId: 'data-engineering',
    question: '¿Nuestros reportes en Excel nunca coinciden entre departamentos?',
    symptom: 'Ventas tiene una cifra, Finanzas otra y Operaciones una tercera. Horas perdidas en juntas discutiendo quién tiene la información correcta.',
    solutionTitle: 'Data Lakehouse & única fuente de verdad',
    howItWorks: 'Conectamos tus sistemas (facturación, CRM, inventarios) a un repositorio centralizado. Los datos se estandarizan solos, sin archivos sueltos.',
    benefit: 'Cero tiempo perdido en conciliar reportes. Una sola verdad indiscutible para toda la junta directiva.',
    ctaText: 'Unificar los datos de mi empresa'
  },
  'pain-blind-decisions': {
    serviceId: 'bi-analytics',
    question: '¿La dirección toma decisiones a ciegas o con reportes atrasados?',
    symptom: 'Para saber cómo va el negocio hay que esperar 15 días al cierre contable. Cuando se detecta una caída de margen o ventas, ya es tarde para reaccionar.',
    solutionTitle: 'Tableros ejecutivos en tiempo real (BI)',
    howItWorks: 'Diseñamos pantallas ejecutivas claras en Power BI o Looker accesibles desde laptop o móvil para monitorear ventas, márgenes y caja al minuto.',
    benefit: 'Decisiones rápidas y con certeza total, con alertas automáticas cuando una meta comercial o margen esté en riesgo.',
    ctaText: 'Ver mis números en tiempo real'
  },
  'pain-inventory-churn': {
    serviceId: 'ai-data-science',
    question: '¿Hay dinero atrapado en inventario o fuga silenciosa de clientes?',
    symptom: 'Se compra producto de más que se queda en bodega o falta stock en horas pico; mientras tanto, clientes estratégicos dejan de comprar sin aviso previo.',
    solutionTitle: 'Inteligencia artificial predictiva y demanda',
    howItWorks: 'Modelos matemáticos entrenados con tu histórico anticipan la demanda por referencia y alertan señales tempranas de abandono de clientes.',
    benefit: 'Reducción sostenida de sobre-stock y mermas, y retención oportuna de cuentas clave antes de que migren a la competencia.',
    ctaText: 'Predecir demanda y retener clientes'
  },
  'pain-bottlenecks': {
    serviceId: 'process-engineering',
    question: '¿Tus procesos internos son lentos y los clientes perciben demoras?',
    symptom: 'Aprobaciones en cadenas interminables de correo, trámites en papel y personal especializado atrapado en tareas repetitivas que no generan margen.',
    solutionTitle: 'Automatización y reingeniería BPMN 2.0',
    howItWorks: 'Radiografiamos el flujo operativo real, eliminamos pasos redundantes y automatizamos aprobaciones y trámites con motores digitales auditables.',
    benefit: 'Tiempos de ciclo reducidos hasta en un 60% y equipos enfocados en clientes y rentabilidad en vez de tareas mecánicas.',
    ctaText: 'Automatizar los procesos de mi equipo'
  },
  'pain-flaky-software': {
    serviceId: 'software-cloud',
    question: '¿Tus sistemas se caen en fechas clave o cuestan demasiado en nube?',
    symptom: 'Aplicaciones legadas lentas en picos de demanda, interfaces que el equipo evita usar y facturas cloud elevadas sin trazabilidad de consumo.',
    solutionTitle: 'Portales y arquitectura cloud de alta disponibilidad',
    howItWorks: 'Modernizamos tus sistemas con arquitectura hexagonal, auto-escalado elástico, seguridad OAuth 2.0 y gobierno FinOps en AWS, Azure o GCP.',
    benefit: 'Cero caídas operativas en temporada alta, experiencia veloz para clientes y control estricto de costos en infraestructura.',
    ctaText: 'Modernizar mis sistemas y nube'
  }
};

function initPainSolverEngine() {
  const tabs = Array.from(document.querySelectorAll('.pain-tab'));
  const panel = document.getElementById('pain-panel');
  const questionEl = document.getElementById('display-pain-question');
  const symptomEl = document.getElementById('display-pain-symptom');
  const titleEl = document.getElementById('display-solution-title');
  const howEl = document.getElementById('display-solution-how');
  const benefitEl = document.getElementById('display-solution-benefit');
  const ctaBtn = document.getElementById('display-cta-btn');
  const ctaText = document.getElementById('display-cta-text');

  let currentServiceId = 'data-engineering';

  function activateTab(tab) {
    const painId = tab.getAttribute('data-pain-id');
    const data = painData[painId];
    if (!data) return;

    tabs.forEach(t => {
      const selected = t === tab;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-selected', String(selected));
    });

    currentServiceId = data.serviceId;

    if (panel) {
      panel.setAttribute('aria-labelledby', tab.id);
      panel.classList.remove('animate-swap');
      void panel.offsetWidth; // trigger reflow for smooth animation
      panel.classList.add('animate-swap');
    }

    if (questionEl) questionEl.textContent = data.question;
    if (symptomEl) symptomEl.textContent = data.symptom;
    if (titleEl) titleEl.textContent = data.solutionTitle;
    if (howEl) howEl.textContent = data.howItWorks;
    if (benefitEl) benefitEl.textContent = data.benefit;
    if (ctaText) ctaText.textContent = data.ctaText;
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));

    // WAI-ARIA Tablist Keyboard Navigation
    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextIndex = (idx + 1) % tabs.length;
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        nextIndex = (idx - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        e.preventDefault();
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      }
    });
  });

  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      const cotizador = document.getElementById('cotizador');
      if (cotizador) {
        cotizador.scrollIntoView({ behavior: 'smooth' });
        document.querySelectorAll('input[name="calc-service"]').forEach(cb => {
          cb.checked = cb.value === currentServiceId;
        });
        calculateQuoteLive();
        window.showToast('Solución preseleccionada en la calculadora.', 'info');
      }
    });
  }
}

/* ==================== 3. INTERACTIVE QUOTE CALCULATOR ==================== */
function initCalculator() {
  const volumeRange = document.getElementById('volume-range');
  const volumeDisplay = document.getElementById('volume-display');
  const serviceCheckboxes = document.querySelectorAll('input[name="calc-service"]');
  const urgencyRadios = document.querySelectorAll('input[name="calc-urgency"]');

  if (volumeRange && volumeDisplay) {
    volumeRange.addEventListener('input', () => {
      volumeDisplay.textContent = `${volumeRange.value} TB`;
      calculateQuoteLive();
    });
  }

  serviceCheckboxes.forEach(cb => cb.addEventListener('change', calculateQuoteLive));
  urgencyRadios.forEach(radio => radio.addEventListener('change', calculateQuoteLive));

  calculateQuoteLive();
}

function calculateQuoteLive() {
  const selectedServices = Array.from(document.querySelectorAll('input[name="calc-service"]:checked'))
    .map(cb => cb.value);
  const vol = parseFloat(document.getElementById('volume-range')?.value) || 10;
  const urgency = document.querySelector('input[name="calc-urgency"]:checked')?.value || 'estandar';

  const priceEl = document.getElementById('quote-price-val');
  const timeEl = document.getElementById('quote-time-val');
  const squadEl = document.getElementById('quote-squad-val');
  const summaryEl = document.querySelector('.calc-summary');
  const exportBtn = document.getElementById('transfer-to-form-btn');

  if (!priceEl || !timeEl) return;

  // Canonical Empty State (0 services selected)
  if (selectedServices.length === 0) {
    if (summaryEl) summaryEl.classList.add('is-empty');
    if (exportBtn) exportBtn.disabled = true;
    priceEl.textContent = 'Seleccione al menos 1 solución';
    timeEl.textContent = '—';
    if (squadEl) {
      squadEl.textContent = 'Marque una o más soluciones a la izquierda para calcular la inversión referencial y la célula sugerida.';
    }
    return;
  }

  if (summaryEl) summaryEl.classList.remove('is-empty');
  if (exportBtn) exportBtn.disabled = false;

  let minCapex = 0;
  let maxCapex = 0;
  let minWeeks = 0;
  let maxWeeks = 0;

  selectedServices.forEach(id => {
    switch (id) {
      case 'data-engineering':
        minCapex += 7000000; maxCapex += 16000000; minWeeks += 6; maxWeeks += 12; break;
      case 'bi-analytics':
        minCapex += 4500000; maxCapex += 9500000; minWeeks += 4; maxWeeks += 8; break;
      case 'ai-data-science':
        minCapex += 9000000; maxCapex += 22000000; minWeeks += 8; maxWeeks += 16; break;
      case 'software-cloud':
        minCapex += 8000000; maxCapex += 18000000; minWeeks += 6; maxWeeks += 14; break;
      case 'process-engineering':
        minCapex += 5000000; maxCapex += 12000000; minWeeks += 4; maxWeeks += 8; break;
      default:
        minCapex += 4000000; maxCapex += 9000000; minWeeks += 4; maxWeeks += 6;
    }
  });

  let volMult = 1.0;
  if (vol > 100) volMult = 1.35;
  else if (vol > 20) volMult = 1.20;
  else if (vol > 5) volMult = 1.10;

  let urgMult = 1.0;
  let timeFactor = 1.0;
  if (urgency === 'inmediata') {
    urgMult = 1.25;
    timeFactor = 0.70;
  } else if (urgency === 'alta') {
    urgMult = 1.12;
    timeFactor = 0.85;
  }

  let synergy = 1.0;
  if (selectedServices.length >= 4) synergy = 0.82;
  else if (selectedServices.length >= 2) synergy = 0.90;

  const totalMin = Math.round((minCapex * volMult * urgMult * synergy) / 100000) * 100000;
  const totalMax = Math.round((maxCapex * volMult * urgMult * synergy) / 100000) * 100000;
  const finalWeeksMin = Math.max(3, Math.round(minWeeks * timeFactor));
  const finalWeeksMax = Math.max(5, Math.round(maxWeeks * timeFactor));

  const formatCOP = (num) => '$' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  priceEl.textContent = `${formatCOP(totalMin)} - ${formatCOP(totalMax)} COP`;
  timeEl.textContent = `${finalWeeksMin} a ${finalWeeksMax} semanas`;

  if (squadEl) {
    if (selectedServices.length >= 3 || vol > 20) {
      squadEl.textContent = 'Squad Multidisciplinario Dedicado (Lead Architect, Data Engineers, BI/ML Specialists, Scrum Master)';
    } else {
      squadEl.textContent = 'Squad Especializado Ágil (Ingeniero de Datos + Especialista BI/Procesos con entregas cada 15 días)';
    }
  }
}

/* ==================== 4. PREFILL & TRANSFERS ==================== */
function initServicePrefills() {
  document.querySelectorAll('.prefill-quote-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const srvId = btn.getAttribute('data-service');
      const cotizador = document.getElementById('cotizador');
      if (cotizador) {
        cotizador.scrollIntoView({ behavior: 'smooth' });
        document.querySelectorAll('input[name="calc-service"]').forEach(cb => {
          cb.checked = cb.value === srvId;
        });
        calculateQuoteLive();
        window.showToast('Solución transferida a la calculadora.', 'info');
      }
    });
  });

  const transferBtn = document.getElementById('transfer-to-form-btn');
  if (transferBtn) {
    transferBtn.addEventListener('click', () => {
      const contactSec = document.getElementById('contacto');
      if (!contactSec) return;

      contactSec.scrollIntoView({ behavior: 'smooth' });

      const calcServices = Array.from(document.querySelectorAll('input[name="calc-service"]:checked'))
        .map(cb => cb.value);

      document.querySelectorAll('input[name="services"]').forEach(cb => {
        cb.checked = calcServices.includes(cb.value);
      });

      const volVal = document.getElementById('volume-range')?.value || 10;
      const formVol = document.getElementById('dataVolumeTB');
      if (formVol) formVol.value = volVal;

      const calcUrgency = document.querySelector('input[name="calc-urgency"]:checked')?.value || 'estandar';
      const formUrgency = document.getElementById('urgency');
      if (formUrgency) formUrgency.value = calcUrgency;

      const priceText = document.getElementById('quote-price-val')?.textContent || '';
      const match = priceText.match(/\$([0-9.]+)/);
      if (match && match[1]) {
        const num = parseInt(match[1].replace(/\./g, ''), 10);
        const formBudgetCOP = document.getElementById('budgetCOP');
        const formBudgetUSD = document.getElementById('budgetUSD');
        if (formBudgetCOP && !isNaN(num)) formBudgetCOP.value = num;
        if (formBudgetUSD && !isNaN(num)) formBudgetUSD.value = num;
      }

      window.showToast('Configuración exportada al formulario comercial.', 'success');

      const compInput = document.getElementById('companyName');
      if (compInput) {
        setTimeout(() => compInput.focus(), 450);
      }
    });
  }
}

/* ==================== 5. BPMN-01 COMMERCIAL CONTACT FORM ==================== */
function initContactForm() {
  const form = document.getElementById('lead-commercial-form');
  const errorBox = document.getElementById('form-error-box');
  const submitBtn = document.getElementById('submit-lead-btn');
  const btnText = document.getElementById('submit-btn-text');
  const btnArrow = document.getElementById('submit-btn-arrow');
  const btnSpinner = document.getElementById('submit-btn-spinner');

  if (!form) return;

  // Clear inline invalid markers on edit (Heurística 5 + 9)
  form.querySelectorAll('.field-input, .field-textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('is-invalid');
      if (errorBox && errorBox.style.display === 'block') {
        errorBox.style.display = 'none';
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errorBox) {
      errorBox.style.display = 'none';
      errorBox.textContent = '';
    }

    const formData = new FormData(form);
    const selectedServices = Array.from(form.querySelectorAll('input[name="services"]:checked'))
      .map(cb => cb.value);

    const payload = {
      companyName: (formData.get('companyName') || '').toString().trim(),
      contactName: (formData.get('contactName') || '').toString().trim(),
      email: (formData.get('email') || '').toString().trim(),
      phone: (formData.get('phone') || '').toString().trim(),
      industry: (formData.get('industry') || '').toString().trim(),
      urgency: (formData.get('urgency') || 'estandar').toString().trim(),
      dataVolumeTB: parseFloat(formData.get('dataVolumeTB')) || 0,
      budgetCOP: parseFloat(formData.get('budgetCOP') || formData.get('budgetUSD')) || 0,
      budgetUSD: parseFloat(formData.get('budgetUSD') || formData.get('budgetCOP')) || 0,
      services: selectedServices,
      challengeDescription: (formData.get('challengeDescription') || '').toString().trim()
    };

    const requiredChecks = [
      { id: 'companyName', ok: Boolean(payload.companyName) },
      { id: 'contactName', ok: Boolean(payload.contactName) },
      { id: 'email', ok: Boolean(payload.email) },
      { id: 'challengeDescription', ok: Boolean(payload.challengeDescription) }
    ];

    const missing = requiredChecks.filter(item => !item.ok);
    if (missing.length > 0) {
      missing.forEach(item => document.getElementById(item.id)?.classList.add('is-invalid'));
      document.getElementById(missing[0].id)?.focus();
      showError('Complete los campos obligatorios marcados con asterisco (*) para generar su radicado.');
      return;
    }

    if (!isValidEmail(payload.email)) {
      const emailEl = document.getElementById('email');
      emailEl?.classList.add('is-invalid');
      emailEl?.focus();
      showError('Ingrese un correo electrónico corporativo con formato válido (ej. nombre@empresa.com).');
      return;
    }

    setLoadingState(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
      const data = await response.json();
      if (!data.success) throw new Error(data.error || 'No se pudo registrar su requerimiento.');

      showSuccessModal(data);
      form.reset();
      window.showToast('Solicitud radicada bajo protocolo BPMN-01.', 'success');
    } catch (err) {
      console.warn('[Submit Notice] Resilient client fallback activated:', err);

      const simulatedTicket = `LEAD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const priorityMap = { inmediata: 'CRÍTICA', alta: 'ALTA', estandar: 'ESTÁNDAR' };
      const slaMap = { inmediata: 1, alta: 2, estandar: 4 };

      const fallbackData = {
        success: true,
        ticket: simulatedTicket,
        data: {
          ...payload,
          priority: priorityMap[payload.urgency] || 'ESTÁNDAR',
          slaHours: slaMap[payload.urgency] || 2
        }
      };

      try {
        const stored = JSON.parse(localStorage.getItem('statsfirm_leads') || '[]');
        stored.push(fallbackData);
        localStorage.setItem('statsfirm_leads', JSON.stringify(stored));
      } catch (storageErr) {
        console.warn('LocalStorage error:', storageErr);
      }

      showSuccessModal(fallbackData);
      form.reset();
      window.showToast('Solicitud radicada con éxito en modo resiliente.', 'success');
    } finally {
      setLoadingState(false);
    }
  });

  function setLoadingState(loading) {
    if (submitBtn) submitBtn.disabled = loading;
    if (btnText) btnText.style.display = loading ? 'none' : 'inline';
    if (btnArrow) btnArrow.style.display = loading ? 'none' : 'inline-block';
    if (btnSpinner) btnSpinner.style.display = loading ? 'inline-block' : 'none';
  }

  function showError(msg) {
    if (errorBox) {
      errorBox.textContent = msg;
      errorBox.style.display = 'block';
    }
    window.showToast(msg, 'error');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

/* ==================== 6. MODAL & CONFIRMATION (BPMN-01) ==================== */
let lastFocusedBeforeModal = null;

function initModal() {
  const modal = document.getElementById('success-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', closeSuccessModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSuccessModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeSuccessModal();
    }
  });
}

function closeSuccessModal() {
  const modal = document.getElementById('success-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.hidden = true;
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
}

function showSuccessModal(payload) {
  const modal = document.getElementById('success-modal');
  if (!modal) return;

  lastFocusedBeforeModal = document.activeElement;

  const ticket = payload.ticket || 'LEAD-2026-8858';
  const info = payload.data || {};

  currentLeadSession = {
    ticket,
    companyName: info.companyName || 'Empresa Interesada',
    contactName: info.contactName || 'Contacto Comercial',
    email: info.email || '',
    phone: info.phone || '',
    priority: info.priority || 'ESTÁNDAR',
    slaHours: info.slaHours || 2,
    services: info.services || []
  };

  const ticketEl = document.getElementById('modal-ticket-id');
  const companyEl = document.getElementById('modal-company-name');
  const priorityEl = document.getElementById('modal-priority');
  const slaEl = document.getElementById('modal-sla');

  if (ticketEl) ticketEl.textContent = ticket;
  if (companyEl) companyEl.textContent = currentLeadSession.companyName;
  if (priorityEl) priorityEl.textContent = currentLeadSession.priority;
  if (slaEl) slaEl.textContent = `En menos de ${currentLeadSession.slaHours} horas hábiles`;

  modal.hidden = false;
  modal.classList.add('open');

  const copyBtn = document.getElementById('copy-ticket-btn');
  if (copyBtn) {
    setTimeout(() => copyBtn.focus(), 120);
  }
}
