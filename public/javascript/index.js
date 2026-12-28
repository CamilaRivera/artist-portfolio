(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const themeControl = document.querySelector('#color-theme');
  if (themeControl) {
    const root = document.documentElement;
    const themeKey = 'flavia-canepa-theme';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    const themeMeta = document.querySelector('meta[name="color-scheme"]');
    const systemOption = themeControl.querySelector('[value="system"]');
    const validTheme = (value) =>
      value === 'light' || value === 'dark' ? value : 'system';
    let preference = validTheme(root.dataset.theme);
    const applyTheme = () => {
      if (preference === 'system') delete root.dataset.theme;
      else root.dataset.theme = preference;
      themeMeta.content = preference === 'system' ? 'light dark' : preference;
      themeControl.value = preference;
      const deviceTheme = systemTheme.matches ? 'dark' : 'light';
      const currentTheme = preference === 'system' ? deviceTheme : preference;
      document
        .querySelector('.theme-control__light')
        .toggleAttribute('hidden', currentTheme === 'dark');
      document
        .querySelector('.theme-control__dark')
        .toggleAttribute('hidden', currentTheme === 'light');
      const deviceLabel = themeControl.querySelector(
        `[value="${deviceTheme}"]`,
      ).textContent;
      systemOption.textContent = `${systemOption.dataset.label} (${deviceLabel})`;
    };
    applyTheme();
    themeControl.addEventListener('change', () => {
      preference = validTheme(themeControl.value);
      applyTheme();
      try {
        if (preference === 'system') localStorage.removeItem(themeKey);
        else localStorage.setItem(themeKey, preference);
      } catch {
        // The control still works when browser storage is unavailable.
      }
    });
    systemTheme.addEventListener('change', applyTheme);
    window.addEventListener('storage', (event) => {
      if (event.key !== themeKey && event.key !== null) return;
      preference = validTheme(event.newValue);
      applyTheme();
    });
  }

  const menu = document.querySelector('#navigation-links');
  if (menu && 'showPopover' in menu) {
    const toggle = document.querySelector('.navbar__toggle');
    const syncMenu = () => {
      if (!toggle.offsetWidth) menu.removeAttribute('popover');
      else if (!menu.hasAttribute('popover'))
        menu.setAttribute('popover', 'auto');
    };
    syncMenu();
    // The CSS breakpoint accounts for both viewport width and text size.
    new ResizeObserver(syncMenu).observe(toggle);
    document.addEventListener('focusin', (event) => {
      if (menu.matches(':popover-open') && !event.target.closest('.navbar')) {
        menu.hidePopover();
      }
    });
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a') && menu.matches(':popover-open')) {
        menu.hidePopover();
      }
    });
  }

  const actions = document.querySelector('.mobile-actions');
  const heroActions = document.querySelector('.hero .button-row');
  if (actions && heroActions && 'IntersectionObserver' in window) {
    const header = document.querySelector('.site-header');
    const observer = new IntersectionObserver(
      ([entry]) => {
        actions.hidden =
          entry.isIntersecting ||
          entry.boundingClientRect.bottom > (entry.rootBounds?.top ?? 0);
      },
      { rootMargin: '-' + header.offsetHeight + 'px 0px 0px' },
    );
    observer.observe(heroActions);
  }

  // Resizing can move a focused price out of view without a new focus event.
  const prices = document.querySelector('.commission-section-container');
  if (prices && 'ResizeObserver' in window) {
    new ResizeObserver(() => {
      prices.querySelector('.price-select:focus')?.scrollIntoView({
        block: 'nearest',
      });
    }).observe(prices);
  }

  // Open an answer when arriving from a pricing or portrait link.
  const showAnswer = () => {
    const answer = document.getElementById(location.hash.slice(1));
    if (answer?.matches('details.faq-item')) answer.open = true;
  };
  showAnswer();
  window.addEventListener('hashchange', showAnswer);

  const dialog = document.querySelector('.artwork-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const links = [...document.querySelectorAll('[data-artwork]')];
    // The homepage hero also appears as the first gallery item.
    const works = [...new Map(links.map((link) => [link.href, link])).values()];
    const image = dialog.querySelector('img');
    const source = dialog.querySelector('source');
    const caption = dialog.querySelector('.artwork-dialog__caption');
    const counter = dialog.querySelector('.artwork-dialog__position');
    let current = 0;
    const showArtwork = (index) => {
      current = (index + works.length) % works.length;
      const artwork = works[current];
      const selected = artwork.querySelector('img');
      image.alt = selected.alt;
      image.width = Number(selected.getAttribute('width'));
      image.height = Number(selected.getAttribute('height'));
      // Reuse the picture's candidates. The larger sizes hint selects the detail view.
      image.sizes = selected.dataset.overlaySizes;
      source.sizes = image.sizes;
      source.srcset = artwork.querySelector('source').srcset;
      image.srcset = selected.srcset;
      image.src = selected.src;
      caption.textContent = selected.alt;
      counter.textContent = current + 1 + ' / ' + works.length;
    };
    if (works.length > 1) {
      dialog.querySelector('.artwork-dialog__controls').hidden = false;
      dialog
        .querySelector('[data-previous]')
        .addEventListener('click', () => showArtwork(current - 1));
      dialog
        .querySelector('[data-next]')
        .addEventListener('click', () => showArtwork(current + 1));
      dialog.addEventListener('keydown', (event) => {
        if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey)
          return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        showArtwork(current + (event.key === 'ArrowRight' ? 1 : -1));
      });
    }
    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        // Retain ordinary image links for new-tab and modified clicks.
        if (
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        showArtwork(works.findIndex((item) => item.href === link.href));
        dialog.showModal();
        document.documentElement.classList.add('artwork-open');
      });
    });
    dialog
      .querySelector('.artwork-dialog__close')
      .addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      )
        dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('artwork-open');
    });
  }

  const form = document.querySelector('.contact-form');
  if (!form) return;
  const type = form.querySelector('#type');
  const summary = form.querySelector('#type-summary');
  const syncOption = () => {
    const option = type.selectedOptions[0];
    summary.textContent = option.dataset.summary;
    document.querySelectorAll('.language-switch a').forEach((link) => {
      const url = new URL(link.href);
      url.search = '';
      if (option.dataset.optionId) {
        url.searchParams.set('option', option.dataset.optionId);
      }
      link.href = url.href;
    });
  };
  type.addEventListener('change', syncOption);
  syncOption();

  const invalid = form.querySelector('[aria-invalid="true"]');
  invalid?.focus();
  form.querySelectorAll('[aria-invalid="true"]').forEach((field) => {
    field.addEventListener('input', () => {
      if (!field.validity.valid || !field.value.trim()) return;
      field.removeAttribute('aria-invalid');
      document.getElementById(field.id + '-error').hidden = true;
    });
  });
  const sitekey = form.dataset.sitekey;
  const submitButton = form.querySelector('[type="submit"]');
  const initialLabel = [...submitButton.childNodes];
  const errorMessage = form.querySelector('[data-form-error]');
  let captchaPromise;
  let submitting = false;

  const resetSubmission = () => {
    submitting = false;
    submitButton.disabled = false;
    submitButton.replaceChildren(...initialLabel);
    form.removeAttribute('aria-busy');
    form.querySelector('[name="token"]').value = '';
  };
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) resetSubmission();
    syncOption();
  });

  const withTimeout = (promise, duration) =>
    new Promise((resolve, reject) => {
      const timer = window.setTimeout(
        () => reject(new Error('Verification timed out')),
        duration,
      );
      promise.then(
        (result) => {
          clearTimeout(timer);
          resolve(result);
        },
        (error) => {
          clearTimeout(timer);
          reject(error);
        },
      );
    });

  const loadCaptcha = () => {
    if (!sitekey) return Promise.reject(new Error('Verification unavailable'));
    if (window.grecaptcha?.execute) return Promise.resolve(window.grecaptcha);
    if (captchaPromise) return captchaPromise;
    captchaPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const fail = () => {
        clearTimeout(timer);
        script.remove();
        reject(new Error('Verification unavailable'));
      };
      const timer = window.setTimeout(fail, 12000);
      script.src =
        'https://www.google.com/recaptcha/api.js?render=' +
        encodeURIComponent(sitekey);
      script.async = true;
      script.onerror = fail;
      script.onload = () => {
        if (!window.grecaptcha?.ready) {
          fail();
          return;
        }
        window.grecaptcha.ready(() => {
          clearTimeout(timer);
          resolve(window.grecaptcha);
        });
      };
      document.head.appendChild(script);
    }).catch((error) => {
      captchaPromise = undefined;
      throw error;
    });
    return captchaPromise;
  };

  form.addEventListener(
    'focusin',
    () => {
      loadCaptcha().catch(() => {});
    },
    { once: true },
  );

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting || !form.reportValidity()) return;
    submitting = true;
    submitButton.disabled = true;
    submitButton.textContent = form.dataset.submitting;
    form.setAttribute('aria-busy', 'true');
    errorMessage.hidden = true;
    try {
      const captcha = await loadCaptcha();
      await withTimeout(
        new Promise((resolve) => captcha.ready(resolve)),
        12000,
      );
      const token = await withTimeout(
        captcha.execute(sitekey, { action: 'contact' }),
        12000,
      );
      if (typeof token !== 'string' || !token)
        throw new Error('Verification unavailable');
      form.querySelector('[name="token"]').value = token;
      HTMLFormElement.prototype.submit.call(form);
    } catch {
      resetSubmission();
      errorMessage.textContent = form.dataset.verificationError;
      errorMessage.hidden = false;
    }
  });
})();
