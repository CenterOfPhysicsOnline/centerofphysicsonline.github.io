(() => {
    const modal = document.createElement('dialog');
    if (!modal.showModal) return;
    modal.className = 'pdf-preview';
    modal.setAttribute('aria-labelledby', 'pdf-title');
    modal.innerHTML = `
        <div class="pdf-bar">
            <strong id="pdf-title"></strong>
            <a target="_blank" rel="noopener"></a>
            <a download></a>
            <button type="button" autofocus>×</button>
        </div>
        <p hidden role="status"></p>
        <iframe></iframe>`;
    document.body.append(modal);
    const title = modal.querySelector('strong');
    const [open, download] = modal.querySelectorAll('a');
    const close = modal.querySelector('button');
    const frame = modal.querySelector('iframe');
    const status = modal.querySelector('p');
    let active;

    function translate() {
        const en = document.documentElement.lang === 'en';
        const parts = [active.dataset.previewTitle || active.textContent.trim()];
        for (let group = active.closest('details'); group; group = group.parentElement.closest('details')) {
            const heading = group.querySelector(':scope > summary');
            if (heading) parts.unshift(heading.textContent.trim());
        }
        title.textContent = frame.title = parts.join(' / ');
        open.textContent = en ? 'Open in new tab' : 'Deschide în filă nouă';
        download.textContent = en ? 'Download' : 'Descarcă';
        close.setAttribute('aria-label', en ? 'Close preview' : 'Închide previzualizarea');
        status.textContent = en ? 'This PDF is unavailable.' : 'Acest PDF nu este disponibil.';
    }
    document.addEventListener('cpho-language', () => { if (active) translate(); });
    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href]');
        if (!link || modal.contains(link) || link.dataset.directDownload !== undefined || !/\.pdf$/i.test(link.pathname)) return;
        event.preventDefault();
        active = link;
        open.href = download.href = link.href;
        translate();
        status.hidden = true;
        frame.hidden = false;
        modal.showModal();
        frame.src = link.href;
        // An iframe load event alone cannot distinguish a PDF from a server error page.
        if (/^https?:$/.test(link.protocol) && link.origin === location.origin) {
            fetch(link.href, { method: 'HEAD' }).then(response => {
                if (active === link && [404,410].includes(response.status)) {
                    frame.hidden = true;
                    status.hidden = false;
                }
            }).catch(() => {}); // Local files and servers without HEAD still use the native viewer.
        }
    });
    close.onclick = () => modal.close();
    modal.onclick = event => {
        if (event.target !== modal) return;
        const rect = modal.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
    };
    modal.onclose = () => {
        active = null;
        frame.removeAttribute('src');
    };
})();
