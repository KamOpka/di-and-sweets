/* ==========================================================================
   Di and Sweets — Interactive Behavior & Mercury Editorial Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Adaptive Navigation Polarity (dark over charcoal, light over lavender)
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  const navBurger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const themedSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-theme]'));

  function updateNavTheme() {
    if (!siteNav || themedSections.length === 0) return;
    const probeY = 40;
    let theme = 'dark';
    for (let i = 0; i < themedSections.length; i++) {
      const rect = themedSections[i].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        theme = themedSections[i].dataset.navTheme || 'dark';
        break;
      }
    }
    siteNav.classList.toggle('is-light', theme === 'light' && !siteNav.classList.contains('is-menu-open'));
  }

  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme, { passive: true });
  updateNavTheme();

  function setMobileMenu(open) {
    if (!siteNav || !navBurger || !mobileMenu) return;
    siteNav.classList.toggle('is-menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    updateNavTheme();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      setMobileMenu(!siteNav.classList.contains('is-menu-open'));
    });
  }

  document.querySelectorAll('.mobile-menu-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     2. Interactive Mercury Assortment Tabs (Section 2)
     ------------------------------------------------------------------------ */
  const TAB_DATA = {
    berries: {
      label: 'Клубника в шоколаде',
      kpis: [
        { label: 'Наборы от', value: '1 600 ₽' },
        { label: 'Сборка', value: 'За 10–15 мин' },
        { label: 'Самовывоз', value: 'Бесплатно' }
      ],
      rows: [
        { badge: '01', name: 'Розовый бокс-шайба с клубникой', sub: 'Бельгийский шоколад · прозрачная крышка', price: '2 200 ₽', service: 'Розовый бокс-шайба с клубникой в шоколаде' },
        { badge: '02', name: 'Красный бокс-шайба с миксом ягод', sub: 'Клубника, малина и хрустящие посыпки', price: '2 590 ₽', service: 'Красный бокс-шайба с миксом ягод' },
        { badge: '03', name: 'Клубника в белом шоколаде', sub: 'Нежный белый шоколад · компактный набор', price: '1 600 ₽', service: 'Клубника в белом шоколаде' },
        { badge: '04', name: 'Бокс: клубника, малина, макарон', sub: 'Ягодный микс с миндальными макарон', price: '3 490 ₽', service: 'Бокс-шайба: клубника, малина, макарон' },
        { badge: '05', name: 'Мини-бокс с малиной и ягодами', sub: 'Аккуратный комплимент с лентой', price: '1 650 ₽', service: 'Мини-бокс с малиной и ягодами' }
      ]
    },
    mochi: {
      label: 'Моти и макарон',
      kpis: [
        { label: 'Наборы от', value: '1 200 ₽' },
        { label: 'Ассорти', value: 'До 21 шт' },
        { label: 'Доставка', value: 'От 30 мин' }
      ],
      rows: [
        { badge: '01', name: 'Микс: моти и макарон', sub: 'Японские моти и макарон в одном боксе', price: '3 800 ₽', service: 'Микс: моти и макарон' },
        { badge: '02', name: 'Ассорти макарон (бокс-шайба S)', sub: 'Кремовые начинки и цветочный декор', price: '1 680 ₽', service: 'Ассорти макарон (бокс-шайба S)' },
        { badge: '03', name: 'Коробка-шайба: клубника и макарон', sub: 'Свежая ягода в шоколаде + макарон', price: '2 550 ₽', service: 'Коробка-шайба: клубника и макарон' },
        { badge: '04', name: 'Большой бокс макарон 15 / 21 шт', sub: 'Подарочная коробка с прозрачной крышкой', price: 'от 2 950 ₽', service: 'Ассорти макарон 15 / 20 / 21 шт' },
        { badge: '05', name: 'Ассорти чизкейков (3 или 4 шт)', sub: 'Нежные порционные чизкейки · на палочке 9 шт', price: 'от 1 200 ₽', service: 'Ассорти чизкейков (3 или 4 шт)' }
      ]
    },
    boxes: {
      label: 'Сердца и корзины',
      kpis: [
        { label: 'Боксы от', value: '3 300 ₽' },
        { label: 'Оформление', value: 'Лента и открытка' },
        { label: 'В наличии', value: 'Каждый день' }
      ],
      rows: [
        { badge: '01', name: 'Коричневый бокс-сердце с клубникой', sub: 'Премиальный размер · молочный и белый шоколад', price: '5 300 ₽', service: 'Коричневый бокс-сердце с клубникой' },
        { badge: '02', name: 'Премиум малиновое сердце с ассорти', sub: 'Клубника, малина, макарон и декор', price: '6 400 ₽', service: 'Коричневый бокс-сердце с клубникой' },
        { badge: '03', name: 'Премиальный розовый бокс XL', sub: 'Большой подарочный бокс с ягодами', price: '6 800 ₽', service: 'Коричневый бокс-сердце с клубникой' },
        { badge: '04', name: 'Ягодная корзина / корзина 3 кг', sub: 'Праздничная корзина для особого повода', price: 'от 5 700 ₽', service: 'Ягодная корзина / корзина со свежей клубникой' }
      ]
    },
    bouquets: {
      label: 'Десерты и букеты',
      kpis: [
        { label: 'Подарки от', value: '1 390 ₽' },
        { label: 'Букеты', value: '14–101 шт' },
        { label: 'Заказ', value: 'День в день' }
      ],
      rows: [
        { badge: '01', name: 'Ягодные пончики в шоколаде', sub: '4 шоколадных пончика со свежими ягодами', price: '1 800 ₽', service: 'Ягодные пончики в шоколаде' },
        { badge: '02', name: 'Финики в шоколаде (шайба S / M)', sub: 'С орехами, малиной и пищевым декором', price: 'от 1 780 ₽', service: 'Бокс-шайба с корпусными десертами / финиками' },
        { badge: '03', name: 'Корпусные десерты (шайба S / M)', sub: 'Авторские муссовые десерты ручной работы', price: 'от 2 750 ₽', service: 'Бокс-шайба с корпусными десертами / финиками' },
        { badge: '04', name: 'Букет или сердце из Raffaello', sub: '14, 21, 26, 47 или 101 конфета на выбор', price: 'от 1 390 ₽', service: 'Букет из конфет Raffaello' }
      ]
    }
  };

  const tabBtns = document.querySelectorAll('.mercury-tab');
  const panelTabLabel = document.getElementById('panelTabLabel');
  const panelKpi1Label = document.getElementById('panelKpi1Label');
  const panelKpi1Val = document.getElementById('panelKpi1Val');
  const panelKpi2Label = document.getElementById('panelKpi2Label');
  const panelKpi2Val = document.getElementById('panelKpi2Val');
  const panelKpi3Label = document.getElementById('panelKpi3Label');
  const panelKpi3Val = document.getElementById('panelKpi3Val');
  const panelRows = document.getElementById('panelRows');

  function renderProgramTab(key) {
    const data = TAB_DATA[key];
    if (!data || !panelRows) return;

    tabBtns.forEach(function (btn) {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (panelTabLabel) panelTabLabel.textContent = data.label;
    if (panelKpi1Label) panelKpi1Label.textContent = data.kpis[0].label;
    if (panelKpi1Val) panelKpi1Val.textContent = data.kpis[0].value;
    if (panelKpi2Label) panelKpi2Label.textContent = data.kpis[1].label;
    if (panelKpi2Val) panelKpi2Val.textContent = data.kpis[1].value;
    if (panelKpi3Label) panelKpi3Label.textContent = data.kpis[2].label;
    if (panelKpi3Val) panelKpi3Val.textContent = data.kpis[2].value;

    panelRows.innerHTML = '';
    data.rows.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'panel-row';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');

      row.innerHTML =
        '<div class="panel-row-left">' +
          '<span class="panel-row-icon">' + item.badge + '</span>' +
          '<div>' +
            '<div class="panel-row-name">' + item.name + '</div>' +
            '<div class="panel-row-sub">' + item.sub + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="panel-row-price">' + item.price + '</span>';

      function openRow() {
        openBookingModal({
          service: item.service,
          format: key === 'boxes' || key === 'bouquets' ? 'В подарок с лентой' : 'Самовывоз (ТРЦ «Макси»)'
        });
      }

      row.addEventListener('click', openRow);
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openRow();
        }
      });

      panelRows.appendChild(row);
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderProgramTab(btn.dataset.tab);
    });
  });

  renderProgramTab('berries');

  /* ------------------------------------------------------------------------
     3. Price Catalog Filtering
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const catalogRows = document.querySelectorAll('.catalog-row');

  function applyFilter(category) {
    filterPills.forEach(function (pill) {
      const active = pill.dataset.filter === category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    catalogRows.forEach(function (row) {
      const match = category === 'all' || row.dataset.category === category;
      row.classList.toggle('is-hidden', !match);
    });
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      applyFilter(pill.dataset.filter || 'all');
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.dataset.jumpFilter) {
        applyFilter(link.dataset.jumpFilter);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Order Modal & Hero Capsule
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('bookingModalClose');
  const serviceSelect = document.getElementById('bookingService');
  const formatPills = document.querySelectorAll('.format-pill');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDetails = document.getElementById('summaryDetails');
  const heroQuickForm = document.getElementById('heroQuickForm');
  const heroQuickInput = document.getElementById('heroQuickInput');

  let selectedFormat = 'Самовывоз (ТРЦ «Макси»)';

  function updateSummary() {
    if (!serviceSelect || !summaryTitle || !summaryDetails) return;
    const opt = serviceSelect.options[serviceSelect.selectedIndex];
    const name = opt ? opt.value : 'Подарочный набор';
    const price = opt ? opt.dataset.price : 'от 1 600 ₽';
    const extra = selectedFormat === 'Доставка по Смоленску'
      ? 'Доставка от 30 мин (+350 ₽)'
      : 'Ежедневно 10:00–22:00';
    summaryTitle.textContent = name;
    summaryDetails.textContent = selectedFormat + ' · ' + price + ' · ' + extra;
  }

  function setFormat(fmt) {
    selectedFormat = fmt || 'Самовывоз (ТРЦ «Макси»)';
    formatPills.forEach(function (pill) {
      pill.classList.toggle('is-active', pill.dataset.formatOpt === selectedFormat);
    });
    updateSummary();
  }

  function openBookingModal(opts) {
    if (!modal) return;
    setMobileMenu(false);

    if (opts && opts.service && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === opts.service) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    setFormat(opts && opts.format ? opts.format : 'Самовывоз (ТРЦ «Макси»)');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(function (el) {
    el.addEventListener('click', function () {
      openBookingModal({
        service: el.dataset.service || null,
        format: el.dataset.format || null
      });
    });
  });

  catalogRows.forEach(function (row) {
    function openCat() {
      openBookingModal({
        service: row.dataset.service || null,
        format: row.dataset.category === 'gifts' ? 'В подарок с лентой' : 'Самовывоз (ТРЦ «Макси»)'
      });
    }
    row.addEventListener('click', openCat);
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCat();
      }
    });
  });

  if (heroQuickForm) {
    heroQuickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = heroQuickInput ? heroQuickInput.value.trim().toLowerCase() : '';
      let matchedService = null;
      let matchedFormat = 'Самовывоз (ТРЦ «Макси»)';
      if (val.indexOf('моти') !== -1) {
        matchedService = 'Микс: моти и макарон';
      } else if (val.indexOf('макарон') !== -1) {
        matchedService = 'Ассорти макарон (бокс-шайба S)';
      } else if (val.indexOf('сердц') !== -1 || val.indexOf('подар') !== -1) {
        matchedService = 'Коричневый бокс-сердце с клубникой';
        matchedFormat = 'В подарок с лентой';
      } else if (val.indexOf('чизкейк') !== -1) {
        matchedService = 'Ассорти чизкейков (3 или 4 шт)';
      } else if (val.indexOf('пончик') !== -1) {
        matchedService = 'Ягодные пончики в шоколаде';
      } else if (val.indexOf('рафаэл') !== -1 || val.indexOf('raffaello') !== -1 || val.indexOf('букет') !== -1) {
        matchedService = 'Букет из конфет Raffaello';
        matchedFormat = 'В подарок с лентой';
      } else if (val.indexOf('бел') !== -1) {
        matchedService = 'Клубника в белом шоколаде';
      } else if (val.indexOf('корзин') !== -1) {
        matchedService = 'Ягодная корзина / корзина со свежей клубникой';
        matchedFormat = 'В подарок с лентой';
      }
      openBookingModal({
        service: matchedService,
        format: matchedFormat
      });
    });
  }

  if (serviceSelect) serviceSelect.addEventListener('change', updateSummary);
  formatPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      setFormat(pill.dataset.formatOpt);
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeBookingModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeBookingModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBookingModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Luxury Editorial Typography & Scroll Motion
     ------------------------------------------------------------------------ */
  function splitWords(el, baseDelay, step) {
    if (!el || el.dataset.splitDone === 'true') return;
    const text = (el.textContent || '').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);

    const words = text.split(/\s+/);
    const frag = document.createDocumentFragment();
    words.forEach(function (word, idx) {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;
      inner.style.setProperty('--word-delay', baseDelay + idx * step + 'ms');

      mask.appendChild(inner);
      frag.appendChild(mask);
      if (idx < words.length - 1) frag.appendChild(document.createTextNode(' '));
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.splitDone = 'true';
  }

  document.querySelectorAll('.split-heading').forEach(function (heading) {
    const isHero = !!heading.closest('.hero');
    splitWords(heading, isHero ? 80 : 60, isHero ? 55 : 42);
  });

  document.querySelectorAll('.capability-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', (idx % 2) * 110 + 'ms');
  });

  document.querySelectorAll('.proof-cell').forEach(function (cell, idx) {
    cell.style.setProperty('--stagger-delay', idx * 90 + 'ms');
  });

  document.querySelectorAll('.dark-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', idx * 120 + 'ms');
  });

  document.documentElement.classList.add('js-motion-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('is-hero-loaded');
    });
  });

  const revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending = [];

    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top <= vh * 0.9) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('is-pending');
        pending.push(el);
      }
    });

    if (pending.length > 0) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
      );

      pending.forEach(function (el) { obs.observe(el); });

      function revealFallback() {
        const curH = window.innerHeight || document.documentElement.clientHeight;
        pending.forEach(function (el) {
          if (!el.classList.contains('is-pending')) return;
          if (el.getBoundingClientRect().top <= curH * 0.94) {
            el.classList.remove('is-pending');
            el.classList.add('is-visible');
            obs.unobserve(el);
          }
        });
      }

      window.addEventListener('scroll', revealFallback, { passive: true });
      window.addEventListener('resize', revealFallback, { passive: true });
    }
  }
})();
