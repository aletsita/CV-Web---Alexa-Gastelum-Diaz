function toggleQ(header) {
    const body = header.nextElementSibling;
    const arrow = header.querySelector('.q-arrow');
    const isOpen = body.classList.contains('open');
    document.querySelectorAll('.q-body.open').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.q-arrow.open').forEach(a => a.classList.remove('open'));
    if (!isOpen) { body.classList.add('open'); arrow.classList.add('open'); }
}

document.querySelectorAll('.lang-fill').forEach(bar => {
    setTimeout(() => { bar.style.width = bar.dataset.width; }, 500);
});

const links = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            links.forEach(l => l.classList.remove('active'));
            const id = e.target.id;
            const active = document.querySelector(`.nav-link[href="#${id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { threshold: 0.4 });

document.querySelectorAll('.cv-section[id]').forEach(s => observer.observe(s));