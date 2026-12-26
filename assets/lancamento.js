/* Lista do livro dois e contagem dos botoes da loja (so depois da virada de 14/01/2027).
   A lista entra pela rota de CONTATO do Apps Script (campo message): a rota de leitoras manda
   sozinha o e-mail dos dois capitulos, que saem do site no mesmo dia. */
(function () {
    var URL_ENVIO = 'https://script.google.com/macros/s/AKfycbwKGY2ToAnlte06JjJ1kiEyxdICuYmFTXe-cBQNwkFgh0Dv2FmZ1hieQw4TJAfgrQzr/exec';
    var q = new URLSearchParams(location.search);
    var de = (q.get('origem') || q.get('utm_source') || '').slice(0, 80);
    function ev(nome, extra) {
        try { if (window.gtag) gtag('event', nome, Object.assign({ pagina: location.pathname, origem: de }, extra)); } catch (e) {}
    }
    document.addEventListener('click', function (e) {
        var a = e.target.closest('[data-loja]');
        if (a) ev('clique_amazon', { botao: a.getAttribute('data-loja') });
    });
    document.querySelectorAll('.lista-l2').forEach(function (f) {
        f.noValidate = true;
        f.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = f.querySelector('input[type="email"]'), b = f.querySelector('button');
            if (!email.value || !email.checkValidity()) { email.focus(); return; }
            var rotulo = b.innerText, onde = f.getAttribute('data-onde');
            b.disabled = true; b.innerText = f.getAttribute('data-enviando');
            var d = new FormData();
            d.append('lang', document.documentElement.lang.slice(0, 2));
            d.append('email', email.value);
            d.append('name', 'Lista do livro 2');
            d.append('subject', 'Lista do livro 2: ' + onde);
            d.append('message', 'Avisar quando o livro dois estiver pronto. Pagina: ' + onde + '. Origem: ' + (de || 'direto'));
            fetch(URL_ENVIO, { method: 'POST', body: d })
                .then(function (r) { return r.json(); })
                .then(function (r) {
                    if (r.result !== 'success') throw new Error(r.result);
                    ev('lista_livro2', { onde: onde });
                    var p = document.createElement('p');
                    p.className = 'oferta l2-ok'; p.setAttribute('role', 'status'); p.textContent = f.getAttribute('data-ok');
                    f.replaceChildren(p);
                })
                .catch(function () { b.disabled = false; b.innerText = rotulo; alert(f.getAttribute('data-erro')); });
        });
    });
})();
