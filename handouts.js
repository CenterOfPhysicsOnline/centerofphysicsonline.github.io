(() => {
    // Each document has a filename, original language, pages, author and RO/EN titles.
    const topics = [
        ['Termodinamică', 'Thermodynamics', '#ffbc80', [
            ['gazul_ideal (7).pdf','RO',16,'Grăjdeanu Tudor-Andrei','Gazul ideal (perfect)','The Ideal Gas'],
            ['principiul_I.pdf','RO',4,'Grăjdeanu Tudor-Andrei','Principiul I al termodinamicii','The First Law of Thermodynamics']
        ]],
        ['Mecanică','Mechanics','#7cdabb', [
            ['unghiul_de_frecare_revista_fizica.pdf','RO',8,'Popa Sever, Popa Daniela','Unghiul de frecare','The Angle of Friction']
        ]],
        ['Electrostatică','Electrostatics','#93c5ff', [
            ['E1.pdf','EN',18,'Kevin Zhou','Electromagnetism I: Electrostatică','Electromagnetism I: Electrostatics']
        ]],
        ['Unde','Waves','#c8abff', [
            ['W1.pdf','EN',19,'Kevin Zhou','Unde I: Ecuația undelor','Waves I: The Wave Equation']
        ]],
        ['Electrodinamică','Electrodynamics','#ff98ae',[]],
        ['Relativitate','Relativity','#eed580',[]]
    ];
    const select = selector => document.querySelector(selector);
    const sidebar = select('.library aside');
    const query = select('#query');
    let lang = 0, current = -1;
    const tr = (ro,en) => lang ? en : ro;
    const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const hash = '<span class="hash" aria-hidden="true">#</span>';

    function row([file,language,pages,author,ro,en]) {
        const url = 'Handouts/' + encodeURIComponent(file);
        const title = tr(ro,en);
        const label = tr('Descarcă','Download') + ' ' + title;
        return `<div class="entry">
            <a class="title" data-preview-title="${title}" href="${url}" target="_blank" rel="noopener">
                <span class="pdf">PDF</span>
                <span>${title}<small>${author} · ${pages} ${tr('pagini','pages')} · ${language}</small></span>
            </a>
            <a class="download" data-direct-download href="${url}" download aria-label="${label}" title="${label}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
            </a>
        </div>`;
    }

    function results() {
        const words = normalize(query.value.trim()).split(/\s+/);
        const groups = topics.map(([ro,en,color,docs],i) => {
            if (current !== -1 && current !== i) return '';
            const matches = docs.filter(doc => {
                const text = normalize([ro,en,...doc].join(' '));
                return words.every(word => text.includes(word));
            });
            if (!matches.length) return '';
            return `<div style="--accent:${color}"><div class="topic">${hash}${tr(ro,en)} <small>${matches.length}</small></div>${matches.map(row).join('')}</div>`;
        }).join('');
        const empty = current >= 0 && !topics[current][3].length
            ? topics[current][lang] + ' · ' + tr('În curând','Coming soon')
            : tr('Nu am găsit materiale.','No handouts found.');
        select('#results').innerHTML = groups || `<div class="empty">${empty}</div>`;
    }

    function render() {
        const code = tr('ro','en');
        document.documentElement.lang = code;
        select('.tools h2').textContent = tr('Handout-uri','Handouts');
        document.title = tr('Handout-uri','Handouts') + ' · CPhO';
        query.placeholder = tr('Caută după titlu sau autor','Search by title or author');
        query.setAttribute('aria-label',query.placeholder);
        const categories = tr('Categorii','Categories');
        sidebar.setAttribute('aria-label',categories);
        const total = topics.reduce((sum,t) => sum + t[3].length,0);
        sidebar.innerHTML = `<button data-id="-1">${tr('Toate materialele','All handouts')}<small>${total}</small></button>
            <h3>${categories}</h3>` + topics.map((t,i) =>
            `<button data-id="${i}" style="--accent:${t[2]}">${hash}${t[lang]}<small>${t[3].length || tr('În curând','Soon')}</small></button>`
        ).join('');
        update();
    }
    function update() {
        sidebar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',Number(b.dataset.id) === current));
        results();
    }
    sidebar.onclick = event => {
        const button = event.target.closest('button');
        if (!button) return;
        current = Number(button.dataset.id);
        update();
    };
    document.addEventListener('cpho-language', event => {
        lang = Number(event.detail === 'en');
        render();
    });
    query.oninput = results;
    render();
})();
