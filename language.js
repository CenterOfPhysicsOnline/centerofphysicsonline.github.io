(() => {
    const labels = {
        'Meniu': 'Menu',
        'Cartea precedentă': 'Previous book', 'Cartea următoare': 'Next book',
        'Cuprins': 'Contents',
        'Problema curentă și arhiva': 'Current problem and archive',
        'Mecanică, probabilități și astrofizică': 'Mechanics, probability and astrophysics',
        'Termodinamică, mecanică, electrostatică și unde': 'Thermodynamics, mechanics, electrostatics and waves',
        'Cine suntem': 'About us',
        'Copiază adresa de e-mail': 'Copy email address',
        'Ai găsit o greșeală într-o soluție sau ai o problemă de fizică de propus? Scrie-ne!': 'Spotted a mistake in a solution or have a physics problem to suggest? Write to us!',
        'Suntem doi elevi din Brașov. Am creat Center of Physics Online ca să adunăm într-un singur loc probleme, soluții și materiale de fizică.': 'We’re two students in Brașov. We created Center of Physics Online to bring physics problems, solutions and study materials together in one place.',
        'Termodinamică': 'Thermodynamics',
        'Problema săptămânii #45': 'Problem of the week #45',
        '2 decembrie 2026. Propunător: Hristev': '2 December 2026. Proposed by Hristev',
        'Indisponibil': 'Unavailable',
        'Acasa': 'Home', 'Acasă': 'Home', 'Carti': 'Books', 'Cărți': 'Books',
        'Problemele saptamanii': 'Problems of the week', 'Problemele săptămânii': 'Problems of the week',
        'Problema saptamanii': 'Problem of the week', 'Problema săptămânii': 'Problem of the week',
        'Concursuri, Olimpiade si Examene': 'Competitions, Olympiads and Exams',
        'Concursuri, Olimpiade și Examene': 'Competitions, Olympiads and Exams',
        'Handout-uri': 'Handouts', 'Concursul de fizica': 'Physics competition',
        'Concursul de fizica · CPhO': 'Physics competition · CPhO',
        'Concursul de fizică Horia Hulubei': 'Horia Hulubei Physics Competition',
        'În curând': 'Coming soon', 'Concursul Horia Hulubei': 'Horia Hulubei Competition',
        'Arhiva completa de subiecte ale Concursurilor si Olimpiadelor de Fizica': 'Complete archive of physics competition and olympiad papers',
        'Caută subiecte': 'Browse papers',
        'Două pendule cuplate printr-un resort, care își transferă energia': 'Two pendulums coupled by a spring exchanging energy',
        'Biblioteca': 'Library', 'Raft cu cărți': 'Bookshelf', 'Cărți – CPhO': 'Books – CPhO',
        'Bibliotecă – CPhO': 'Library – CPhO', 'Culegeri și manuale gratuite, gata de descărcat.': 'Free problem books and textbooks to download.',
        'Astronomie și astrofizică': 'Astronomy and astrophysics', 'PDF, în limba engleză.': 'PDF in English.',
        'RESURSE · BIBLIOTECĂ': 'RESOURCES · LIBRARY', 'Idei mari.': 'Big ideas.', 'Cărți pe măsură.': 'Books to match.',
        'O colecție de culegeri, manuale și materiale de studiu pentru cei curioși să înțeleagă mai mult din lumea fizicii și a astronomiei.': 'Problem books, textbooks and study materials for anyone curious about physics and astronomy.',
        'Explorează biblioteca': 'Explore the library', '01 / DOMENIU': '01 / SUBJECT', '1 RESURSĂ': '1 RESOURCE',
        'PDF · ENGLEZĂ': 'PDF · ENGLISH', 'Descarcă': 'Download',
        'Biblioteca este în continuă dezvoltare. Revenim pe măsură ce adăugăm noi materiale.': 'Our library is growing. Check back for new materials.',
        'Raft cu cărți de astronomie': 'Astronomy bookshelf', 'ASTRONOMIE': 'ASTRONOMY',
        'Biblioteca CPhO — raft cu cărți': 'CPhO library — bookshelf', 'Astronomie — Mihail Sandu': 'Astronomy — Mihail Sandu',
        'Arhivă': 'Archive', 'Arhiva': 'Archive', 'RESURSE PENTRU FIZICĂ': 'PHYSICS RESOURCES',
        'Înțelege fizica.': 'Understand physics.', 'Explorează mai departe.': 'Explore further.',
        'O arhivă de subiecte, soluții și materiale pentru cei pasionați de fizică — de la primele probleme până la olimpiade și concursuri.': 'Physics problems, solutions and study materials, from introductory exercises to olympiad papers.',
        'Explorează arhiva': 'Explore the archive', 'Vezi problema săptămânii': 'See the problem of the week',
        'Curiozitate · Rigoare · Descoperire': 'Curiosity · Rigour · Discovery', 'ÎNCEARCĂ-ȚI IDEILE': 'TEST YOUR IDEAS',
        'FIZICĂ': 'PHYSICS', 'NIVEL LICEU': 'HIGH SCHOOL',
        'O problemă nouă, o ocazie să gândești altfel. Enunțul va fi publicat în curând.': 'A new problem and a chance to think differently. Coming soon.',
        'Deschide': 'Open', 'RESURSE': 'RESOURCES', 'Explorează colecția.': 'Explore the collection.',
        'Materiale alese pentru studiu individual și pregătire.': 'Selected materials for independent study and practice.',
        'Concursuri și olimpiade': 'Competitions and olympiads', 'Subiecte și bareme organizate pe ani și clase.': 'Papers and marking schemes by year and grade.',
        'Culegeri și lucrări de referință pentru aprofundare.': 'Problem books and reference works for further study.',
        'Teorie, formule și metode esențiale.': 'Essential theory, formulas and methods.',
        'Concursul „Mihail Sandu”': 'Mihail Sandu Competition', 'Regulament, înscriere și subiecte din edițiile anterioare.': 'Rules, registration and past papers.',
        'Center of Physics Online — Acasă': 'Center of Physics Online — Home', 'Navigare principală': 'Main navigation',
        'Deschide pagina Problemele săptămânii': 'Open weekly problems',
        'Saptamanala': 'This week', 'Probleme si solutii': 'Problems and solutions', 'Secțiuni': 'Sections',
        'Solutia apare la finalul saptamanii': 'The solution will be posted at the end of the week.',
        'Soluția apare la finalul săptămânii.': 'The solution will be posted at the end of the week.',
        '22 decembrie 2026. Propunător: Hristev': '22 December 2026. Proposed by Hristev',
        'Concursul de fizica "Mihail Sandu"': 'Mihail Sandu Physics Competition',
        'Subiecte': 'Papers', 'Bareme': 'Marking schemes', 'Teoretică': 'Theory', 'Experimentală': 'Experiment',
        'Matematică': 'Mathematics', 'Fizică': 'Physics', 'Concursuri romanesti': 'Romanian competitions',
        'Olimpiada Judeteana de Fizica': 'County Physics Olympiad', 'Olimpiada Nationala de Fizică': 'National Physics Olympiad',
        'Concursul National de Fizica "Evrika"': 'Evrika National Physics Competition',
        'Concursul Intedisciplinar "Vranceanu-Procopiu"': 'Vranceanu-Procopiu Interdisciplinary Competition',
        'Stiintele Pamantului': 'Earth sciences', 'Loturi': 'Team selection', 'Locale': 'Local competitions',
        'Examene admitere CEX': 'CEX entrance exams', 'Competitii internationale': 'International competitions',
        'Competitii si examene americane': 'US competitions and exams', 'Competitii si examene englezesti': 'UK competitions and exams',
        'ESAT si PAT': 'ESAT and PAT', 'Competitii si examene indiene': 'Indian competitions and exams',
        'Competitii si examene din alte tari': 'Competitions and exams from other countries'
    };
    const months = {ianuarie:'January', februarie:'February', martie:'March', aprilie:'April', mai:'May', septembrie:'September', noiembrie:'November'};
    function english(text) {
        if (Object.hasOwn(labels, text)) return labels[text];
        if (text.startsWith('O butelie a fost')) return String.raw`A cylinder was sealed at temperature $t_1 = 27\,^\circ\mathrm{C}$ and atmospheric pressure $p_1 = 100\ \mathrm{kPa}$ with a stopper of cross-sectional area $S = 4\ \mathrm{cm}^2$, using a force $F = 10\ \mathrm{N}$. To what temperature must the cylinder be heated for the stopper to pop out?`;
        if (text.startsWith('Într-un cilindru vertical')) return String.raw`Hydrogen and helium are introduced into an evacuated vertical cylinder beneath a gas-tight, frictionless piston. The gases initially occupy half the cylinder. A hole in the piston is covered by a membrane permeable to $\mathrm{He}$, and the final volume of the mixture becomes $V/3$. Find the mass ratio $m_2/m_1$, where $m_2$ is the mass of $\mathrm{He}$ and $m_1$ is the mass of $\mathrm{H_2}$.`;
        if (/^(Coperta |Descarcă |An Introduction to Modern |Fundamental Astronomy |Astronomy and Astrophysics:)/.test(text))
            return text.replace(/^Coperta /,'Cover of ').replace(/^Descarcă /,'Download ').replace('ediția a doua','second edition').replace('ediția a șasea','sixth edition').replace('publicată de','published by').replace(' de ',' by ').replace(' și ',' and ').replace('volumul','volume').replace('în limba engleză','in English');
        return text.replace(/ clasa a (\d+)-a/, ' · Grade $1')
            .replace(/^Subiect (\d+)/,'Paper $1').replace(/^Barem (\d+)/,'Marking scheme $1')
            .replace(/^(\d+) (\w+)$/, (s,d,m) => months[m] ? d+' '+months[m] : s)
            .replace('Problemele saptamanii','Weekly problems').replace('Problema saptamanii','Problem of the week')
            .replace(/^Problema (\d+)/,'Problem $1');
    }

    const control = document.createElement('div');
    control.className = 'site-language';
    control.setAttribute('role','group');
    control.setAttribute('aria-label','Limba / Language');
    control.innerHTML = '<button type="button" lang="ro" aria-label="Română">RO</button><button type="button" lang="en" aria-label="English">EN</button>';
    const host = document.querySelector('.home-nav, header:not(.home-header)') || document.querySelector('main');
    host.append(control);

    function setupMobileMenu(header, nav) {
        const mobile = window.matchMedia('(max-width: 900px)');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'menu-toggle';
        button.setAttribute('aria-label', 'Meniu');
        nav.id = nav.id || 'site-navigation';
        nav.setAttribute('aria-label', 'Navigare principală');
        button.setAttribute('aria-controls', nav.id);
        button.setAttribute('aria-expanded', 'false');
        button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h18M3 12h18M3 19h18"/></svg>';
        header.insertBefore(button, nav);

        function expanded() {
            return button.getAttribute('aria-expanded') === 'true';
        }
        function closeMenu() {
            button.setAttribute('aria-expanded', 'false');
        }
        function syncLayout() {
            const focused = document.activeElement;
            if (mobile.matches) {
                header.insertBefore(control, button);
                if (control.contains(focused)) focused.focus();
                else if (nav.contains(focused)) button.focus();
            } else {
                host.append(control);
                if (control.contains(focused)) focused.focus();
                else if (focused === button) nav.querySelector('a').focus();
            }
            closeMenu();
        }
        button.addEventListener('click', () => {
            button.setAttribute('aria-expanded', String(!expanded()));
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && expanded()) {
                closeMenu();
                button.focus();
            }
        });
        function closeOutside(event) {
            if (expanded() && !header.contains(event.target)) closeMenu();
        }
        document.addEventListener('click', closeOutside);
        document.addEventListener('focusin', closeOutside);
        mobile.addEventListener('change', syncLayout);
        syncLayout();
    }
    const navigation = document.querySelector('header > nav');
    if (navigation && window.matchMedia) setupMobileMenu(navigation.parentElement, navigation);

    // Keep references to the original text so links and open details retain their state.
    const changes = [];
    function register(original, write) {
        const key = original.trim().replace(/\s+/g,' ');
        if (!key) return;
        const translated = english(key);
        if (key !== translated) {
            const value = original.replace(original.trim(), () => translated);
            changes.push(lang => write(lang === 'en' ? value : original));
        }
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        if (parent.closest('script,style,noscript,.library:not(.weekly),.site-language')) continue;
        // KaTeX replaces the original text node on load.
        if (node.data.includes('$') && parent.matches('p') && parent.childNodes.length === 1) {
            register(node.data, value => {
                parent.textContent = value;
                window.renderMathInElement?.(parent, {delimiters:[{left:'$',right:'$',display:false}]});
            });
        } else {
            register(node.data, value => node.data = value);
        }
    }
    register(document.title, value => document.title = value);
    for (const attr of ['aria-label','alt','title']) {
        document.querySelectorAll('[' + attr + ']').forEach(el =>
            register(el.getAttribute(attr), value => el.setAttribute(attr,value)));
    }

    function apply(lang) {
        document.documentElement.lang = lang;
        changes.forEach(change => change(lang));
        for (const button of control.children) button.setAttribute('aria-pressed', button.lang === lang);
        document.dispatchEvent(new CustomEvent('cpho-language', {detail:lang}));
    }
    const key = 'cpho-language';
    let initial = 'ro';
    try {
        if ((localStorage.getItem(key) || localStorage.getItem('handouts-language')) === 'en') initial = 'en';
    } catch {}
    for (const button of control.children) {
        button.onclick = () => {
            try { localStorage.setItem(key,button.lang); } catch {}
            apply(button.lang);
        };
    }
    window.addEventListener('storage', event => {
        if (event.key === key) apply(event.newValue === 'en' ? 'en' : 'ro');
    });
    apply(initial);
})();
