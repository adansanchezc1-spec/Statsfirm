/**
 * STATSFIRM CO. — CLIENT INTERACTION & CONTEXTUAL EMAIL ENGINE (v3.1)
 * Estándares: WAI-ARIA 1.2, WCAG 2.2 AA/AAA, ISO 9241-210 & Heurísticas de Nielsen
 */

const CONTACT_EMAIL = 'statsfirmco@gmail.com';

/* ==================== CONTEXTUAL EMAIL TEMPLATES ==================== */
const emailTemplates = {
  general: {
    subject: 'Solicitud de diagnóstico y propuesta — Statsfirm Co.',
    body: [
      'Hola equipo de Statsfirm Co.,',
      '',
      'Deseo solicitar una sesión diagnóstica y propuesta para nuestra empresa. A continuación comparto los datos iniciales:',
      '',
      '1. Empresa y sector:',
      '2. Nombre y cargo:',
      '3. Teléfono / WhatsApp de contacto:',
      '4. Solución de interés (ej. Centralización de datos / Tableros BI / IA Predictiva / Software & Nube / Automatización de procesos):',
      '5. Principal reto o necesidad a resolver:',
      '6. Plazo estimado o prioridad de inicio:',
      '7. Disponibilidad sugerida para sesión de 30 min (bajo NDA):',
      '',
      'Quedo atento a su respuesta.'
    ].join('\n')
  },
  'data-engineering': {
    subject: 'Solicitud: Centralización y tuberías de datos (Data Lakehouse)',
    body: [
      'Hola equipo de Statsfirm Co.,',
      '',
      'Estamos interesados en centralizar nuestros datos en una única fuente de verdad (Data Lakehouse). Estos son los datos iniciales:',
      '',
      '1. Empresa y sector:',
      '2. Nombre y cargo:',
      '3. Teléfono / WhatsApp:',
      '4. Sistemas actuales a conectar (ERP, CRM, facturación, inventarios, Excel):',
      '5. Volumen aproximado o número de fuentes de datos:',
      '6. Principal problema actual con los reportes o datos:',
      '7. Disponibilidad para sesión diagnóstica (30 min bajo NDA):',
      '',
      'Quedo atento.'
    ].join('\n')
  },
  'bi-analytics': {
    subject: 'Solicitud: Tableros ejecutivos en tiempo real (BI)',
    body: [
      'Hola equipo de Statsfirm Co.,',
      '',
      'Buscamos implementar tableros ejecutivos en tiempo real para dirección y operaciones. Comparto los datos iniciales:',
      '',
      '1. Empresa y sector:',
      '2. Nombre y cargo:',
      '3. Teléfono / WhatsApp:',
      '4. Áreas y KPIs clave que necesitan monitorear (ventas, margen, cartera, operación):',
      '5. Herramienta actual o preferida (Power BI, Looker, Superset o por definir):',
      '6. Fuentes donde reposan hoy los datos:',
      '7. Disponibilidad para sesión diagnóstica (30 min bajo NDA):',
      '',
      'Quedo atento.'
    ].join('\n')
  },
  'ai-data-science': {
    subject: 'Solicitud: Modelos predictivos e Inteligencia Artificial',
    body: [
      'Hola equipo de Statsfirm Co.,',
      '',
      'Deseamos explorar modelos predictivos y Machine Learning aplicados al negocio. Datos iniciales:',
      '',
      '1. Empresa y sector:',
      '2. Nombre y cargo:',
      '3. Teléfono / WhatsApp:',
      '4. Caso de uso deseado (pronóstico de demanda, optimización de inventario, retención de clientes u otro):',
      '5. Datos históricos disponibles actualmente:',
      '6. Impacto de negocio que esperan lograr:',
      '7. Disponibilidad para sesión diagnóstica (30 min bajo NDA):',
      '',
      'Quedo atento.'
    ].join('\n')
  },
  'software-cloud': {
    subject: 'Solicitud: Portales corporativos y arquitectura Cloud',
    body: [
      'Hola equipo de Statsfirm Co.,',
      '',
      'Requerimos apoyo en desarrollo de portales / modernización de arquitectura en la nube. Datos iniciales:',
      '',
      '1. Empresa y sector:',
      '2. Nombre y cargo:',
      '3. Teléfono / WhatsApp:',
      '4. Tipo de solución requerida (portal web, APIs, migración cloud, optimización de costos FinOps):',
      '5. Infraestructura o proveedor actual (AWS, Azure, GCP, on-premise):',
      '6. Reto principal (rendimiento, caídas, escalabilidad o costos):',
      '7. Disponibilidad para sesión diagnóstica (30 min bajo NDA):',
      '',
      'Quedo atento.'
    ].join('\n')
  },
  'process-engineering': {
    subject: 'Solicitud: Automatización y optimización de procesos (BPMN 2.0)',
    body: [
      'Hola equipo de Statsfirm Co.,',
      '',
      'Queremos optimizar y automatizar flujos operativos internos. Comparto los datos iniciales:',
      '',
      '1. Empresa y sector:',
      '2. Nombre y cargo:',
      '3. Teléfono / WhatsApp:',
      '4. Proceso o área con mayores demoras / reprocesos manuales:',
      '5. Equipos o áreas involucradas en el flujo:',
      '6. Herramientas que utilizan hoy (correo, Excel, ERP, formularios):',
      '7. Disponibilidad para sesión diagnóstica (30 min bajo NDA):',
      '',
      'Quedo atento.'
    ].join('\n')
  }
};

function buildMailtoHref(topicKey) {
  const tpl = emailTemplates[topicKey] || emailTemplates.general;
  const subject = encodeURIComponent(tpl.subject);
  const body = encodeURIComponent(tpl.body);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

window.scrollToTop = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/* ==================== LIFECYCLE INITIALIZER ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initContextualEmailLinks();
  initNavigation();
  initPainSolverEngine();
});

/* ==================== 1. CONTEXTUAL MAILTO LINKS ==================== */
function initContextualEmailLinks() {
  document.querySelectorAll('.js-email-cta').forEach(link => {
    const topic = link.getAttribute('data-email-topic') || 'general';
    link.setAttribute('href', buildMailtoHref(topic));
  });
}

/* ==================== 2. NAVIGATION, DRAWER & SCROLLSPY ==================== */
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

/* ==================== 3. DIAGNOSTIC PAIN-TO-SOLUTION ENGINE ==================== */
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

  // Set initial mailto href for the default active tab
  if (ctaBtn) {
    ctaBtn.setAttribute('href', buildMailtoHref('data-engineering'));
  }

  function activateTab(tab) {
    const painId = tab.getAttribute('data-pain-id');
    const data = painData[painId];
    if (!data) return;

    tabs.forEach(t => {
      const selected = t === tab;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-selected', String(selected));
    });

    if (panel) {
      panel.setAttribute('aria-labelledby', tab.id);
      panel.classList.remove('animate-swap');
      void panel.offsetWidth;
      panel.classList.add('animate-swap');
    }

    if (questionEl) questionEl.textContent = data.question;
    if (symptomEl) symptomEl.textContent = data.symptom;
    if (titleEl) titleEl.textContent = data.solutionTitle;
    if (howEl) howEl.textContent = data.howItWorks;
    if (benefitEl) benefitEl.textContent = data.benefit;
    if (ctaText) ctaText.textContent = data.ctaText;
    if (ctaBtn) ctaBtn.setAttribute('href', buildMailtoHref(data.serviceId));
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));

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
}
