(() => {
  if (window.__PAGEPROOF_CLIP_READY) return;
  window.__PAGEPROOF_CLIP_READY = true;

  function visibleText(node) {
    return (node?.innerText || node?.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function attr(node, name) {
    return (node?.getAttribute(name) || '').trim();
  }

  function fieldLabel(field) {
    const id = attr(field, 'id');
    if (id) {
      const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
      if (label && visibleText(label)) return visibleText(label);
    }

    const parentLabel = field.closest('label');
    if (parentLabel && visibleText(parentLabel)) return visibleText(parentLabel);

    return attr(field, 'aria-label') || attr(field, 'placeholder') || attr(field, 'name');
  }

  function isHidden(node) {
    const style = window.getComputedStyle(node);
    return style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0;
  }

  function collect() {
    const title = document.title.trim();
    const description = attr(document.querySelector('meta[name="description"]'), 'content');
    const canonical = attr(document.querySelector('link[rel="canonical"]'), 'href');
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
      .slice(0, 30)
      .map((node) => ({ level: node.tagName.toLowerCase(), text: visibleText(node).slice(0, 160) }))
      .filter((item) => item.text);

    const links = Array.from(document.querySelectorAll('a[href]'))
      .slice(0, 80)
      .map((node) => ({ text: visibleText(node).slice(0, 120), href: node.href }))
      .filter((item) => item.text || item.href);

    const images = Array.from(document.images)
      .slice(0, 80)
      .map((node) => ({
        src: node.currentSrc || node.src,
        alt: attr(node, 'alt'),
        width: node.naturalWidth || node.width,
        height: node.naturalHeight || node.height
      }));

    const fields = Array.from(document.querySelectorAll('input, select, textarea'))
      .filter((node) => !isHidden(node) && attr(node, 'type') !== 'hidden')
      .slice(0, 80)
      .map((node) => ({
        tag: node.tagName.toLowerCase(),
        type: attr(node, 'type') || node.tagName.toLowerCase(),
        name: attr(node, 'name'),
        id: attr(node, 'id'),
        label: fieldLabel(node),
        required: Boolean(node.required || attr(node, 'aria-required') === 'true')
      }));

    const buttons = Array.from(document.querySelectorAll('button, [role="button"], input[type="submit"], input[type="button"]'))
      .filter((node) => !isHidden(node))
      .slice(0, 60)
      .map((node) => ({
        text: visibleText(node) || attr(node, 'value') || attr(node, 'aria-label'),
        type: attr(node, 'type') || node.tagName.toLowerCase()
      }));

    return {
      capturedAt: new Date().toISOString(),
      url: location.href,
      title,
      description,
      canonical,
      lang: attr(document.documentElement, 'lang'),
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      counts: {
        headings: headings.length,
        links: links.length,
        images: images.length,
        fields: fields.length,
        buttons: buttons.length
      },
      headings,
      links,
      images,
      fields,
      buttons
    };
  }

  window.__PAGEPROOF_COLLECT = collect;

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type !== 'PAGEPROOF_COLLECT') return false;
    try {
      sendResponse({ ok: true, snapshot: collect() });
    } catch (error) {
      sendResponse({ ok: false, error: error.message });
    }
    return true;
  });
})();
