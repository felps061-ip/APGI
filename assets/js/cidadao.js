const form = document.getElementById('citizen-form');
if (form) {
  const inputs = ['months', 'rate', 'payment', 'principal'].map(id => document.getElementById(id));
  const result = document.getElementById('citizen-result');
  const parse = value => {
    let s = value.trim().replace(/\s|R\$/gi, '');
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    return /^\d+(?:\.\d+)?$/.test(s) ? Number(s) : NaN;
  };
  const factor = (rate, months) => rate === 0 ? months : -Math.expm1(-months * Math.log1p(rate)) / rate;
  const currency = n => n.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
  form.addEventListener('reset', () => { result.textContent = 'Preencha três dos quatro campos.'; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const empty = inputs.map((x, i) => x.value.trim() === '' ? i : -1).filter(i => i >= 0);
    if (empty.length !== 1) { result.textContent = 'Preencha exatamente três campos e deixe um vazio.'; return; }
    const values = inputs.map(x => x.value.trim() ? parse(x.value) : null);
    if (values.some((v, i) => v !== null && (!Number.isFinite(v) || v < 0 || (i !== 1 && v === 0)))) { result.textContent = 'Informe valores numéricos válidos; apenas os juros podem ser zero.'; return; }
    let [n, percent, p, q] = values;
    if (n !== null && (!Number.isInteger(n) || n > 10000)) { result.textContent = 'Informe um número inteiro de meses entre 1 e 10.000.'; return; }
    let answer;
    if (empty[0] === 3) answer = 'Valor financiado: ' + currency(p * factor(percent / 100, n));
    if (empty[0] === 2) answer = 'Valor da prestação: ' + currency(q / factor(percent / 100, n));
    if (empty[0] === 0) {
      const rate = percent / 100;
      if (rate && p <= q * rate) { result.textContent = 'A prestação deve ser maior que os juros mensais para quitar o financiamento.'; return; }
      const months = rate ? -Math.log1p(-q * rate / p) / Math.log1p(rate) : q / p;
      answer = 'Prazo calculado: ' + months.toLocaleString('pt-BR', {maximumFractionDigits: 4}) + ' meses. Prazo fracionário pode exigir ajuste da última prestação.';
    }
    if (empty[0] === 1) {
      if (p * n < q) { result.textContent = 'Os valores informados exigem taxa negativa, fora desta simulação.'; return; }
      let lo = 0, hi = 1;
      while (p * factor(hi, n) > q && hi < 1e12) hi *= 2;
      for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (p * factor(mid, n) > q) lo = mid; else hi = mid; }
      answer = 'Taxa de juros mensal: ' + ((lo + hi) * 50).toLocaleString('pt-BR', {maximumFractionDigits: 6}) + '%';
    }
    result.textContent = answer;
  });
}
