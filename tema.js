(() => {
  const akar = document.documentElement;
  let simpan;
  try { simpan = localStorage.getItem('tema'); } catch {}
  akar.dataset.tema = simpan || (matchMedia('(prefers-color-scheme: light)').matches ? 'terang' : 'gelap');
  addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.id = 'tema';
    const label = () => {
      const terang = akar.dataset.tema === 'terang';
      b.textContent = terang ? '☾' : '☀';
      b.setAttribute('aria-label', terang ? 'Ganti ke mode gelap' : 'Ganti ke mode terang');
    };
    b.onclick = () => {
      akar.dataset.tema = akar.dataset.tema === 'terang' ? 'gelap' : 'terang';
      try { localStorage.setItem('tema', akar.dataset.tema); } catch {}
      label();
    };
    label();
    (document.querySelector('header') || document.body).append(b);
  });
})();
