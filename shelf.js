(() => {
    const shelf = document.querySelector('.book-track');
    const [previous, next] = document.querySelectorAll('.shelf-arrow');
    const books = [...shelf.children];
    let touching = false;
    let period, step;

    // Copies on either side keep the real links in a single keyboard tab sequence.
    function copy(book) {
        const clone = book.cloneNode(true);
        clone.tabIndex = -1;
        clone.setAttribute('aria-hidden', 'true');
        return clone;
    }
    shelf.prepend(...books.map(copy));
    shelf.append(...books.map(copy));
    shelf.classList.add('looping');
    for (const img of shelf.querySelectorAll('img')) {
        function fallback() {
            if (img.dataset.isbn) {
                const isbn = img.dataset.isbn;
                delete img.dataset.isbn;
                img.src = 'https://covers.openlibrary.org/b/isbn/' + isbn + '-L.jpg?default=false';
                return;
            }
            const text = document.createElement('span');
            text.className = 'cover-text';
            text.textContent = img.parentElement.getAttribute('aria-label').split(' — ')[0];
            img.replaceWith(text);
        }
        img.onerror = fallback;
        if (img.complete && !img.naturalWidth) fallback();
    }

    function measure() {
        const progress = period ? shelf.scrollLeft / period : 1;
        period = books[0].offsetLeft - shelf.firstElementChild.offsetLeft;
        step = period / books.length;
        shelf.scrollLeft = period * progress;
    }
    measure();
    window.addEventListener('resize', measure);

    function wrap() {
        if (touching || shelf.matches(':focus-within')) return;
        const x = shelf.scrollLeft;
        if (x < period * 0.5) shelf.scrollLeft = x + period;
        else if (x > period * 1.5) shelf.scrollLeft = x - period;
    }
    shelf.addEventListener('scroll', wrap);
    shelf.addEventListener('focusout', () => requestAnimationFrame(wrap));
    shelf.addEventListener('touchstart', () => touching = true, {passive:true});
    for (const event of ['touchend','touchcancel']) {
        shelf.addEventListener(event, () => { touching = false; wrap(); });
    }
    function move(direction) {
        shelf.scrollLeft += direction * step;
        wrap();
    }
    previous.onclick = () => move(-1);
    next.onclick = () => move(1);
    previous.hidden = next.hidden = false;
})();
