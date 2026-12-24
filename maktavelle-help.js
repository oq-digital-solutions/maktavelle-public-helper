(() => {
  const labels = {
    ar: ['كيف تستخدم مكتافيل؟', 'دليل المكتب الذكي', 'دليل استخدام الوكلاء', 'المساعدة السريعة'],
    en: ['How to use Maktavelle', 'Smart office guide', 'AI agents guide', 'Quick help'],
    fr: ['Comment utiliser Maktavelle', 'Guide du bureau intelligent', 'Guide des agents IA', 'Aide rapide'],
    es: ['Cómo usar Maktavelle', 'Guía de la oficina inteligente', 'Guía de agentes de IA', 'Ayuda rápida'],
    tr: ['Maktavelle nasıl kullanılır?', 'Akıllı ofis kılavuzu', 'Yapay zekâ ajanları kılavuzu', 'Hızlı yardım'],
    hi: ['Maktavelle का उपयोग कैसे करें', 'स्मार्ट कार्यालय मार्गदर्शिका', 'एआई एजेंट मार्गदर्शिका', 'त्वरित सहायता'],
    zh: ['如何使用 Maktavelle', '智能办公室指南', 'AI 智能体指南', '快速帮助']
  };
  const sections = { home: '', office: '#office-guide', agents: '#agents-guide', quick: '#faq' };
  const links = document.querySelectorAll('[data-guide]');
  function renderHelp() {
    const lang = document.documentElement.lang;
    const copy = labels[lang] || labels.ar;
    links.forEach((link) => {
      const section = link.dataset.guide;
      const label = copy[Object.keys(sections).indexOf(section)];
      link.href = '/guide.html?lang=' + lang + sections[section];
      link.setAttribute('aria-label', label);
      if (section === 'quick') link.title = label;
      else link.textContent = label;
    });
  }
  document.querySelector('#lang').addEventListener('change', renderHelp);
  renderHelp();
})();

;(() => {
  "use strict";
  if (location.origin !== "https://maktavelle-ai.pages.dev" ||
      !["/", "/index.html"].includes(location.pathname)) return;
  const link = document.getElementById("subscription-top");
  if (!link || link.tagName !== "A" || link.getAttribute("href") !== "#royal-subscription") return;
  link.setAttribute("href", "/subscriptions");
})();
