// Inti algoritma dipakai bersama oleh browser, tes, dan eksperimen Node.js.
function createHanoi() {
  function checkSize(n) {
    if (!Number.isInteger(n) || n < 1 || n > 20) throw RangeError('Jumlah paket harus 1–20.');
  }

  // Setiap rak berupa stack. Elemen terakhir adalah paket teratas.
  function solve(n, mode, onMove) {
    checkSize(n);
    const racks = [[], [], []];
    for (let i = n; i >= 1; i--) racks[0].push(i);
    const total = 2 ** n - 1;
    let count = 0;

    function move(from, to) {
      const src = racks[from], dst = racks[to];
      const item = src.pop();
      if (item === undefined || (dst.length && dst[dst.length - 1] < item))
        throw Error('Langkah tidak sah');
      dst.push(item);
      count++;
      if (onMove) onMove(from, to, item);
    }

    function recursive(k, from, spare, to) {
      if (k === 0) return;
      recursive(k - 1, from, to, spare);
      move(from, to);
      recursive(k - 1, spare, from, to);
    }

    // Di antara dua rak yang dipilih, hanya satu arah yang sah.
    function legal(a, b) {
      const x = racks[a], y = racks[b];
      if (!x.length || (y.length && x[x.length - 1] > y[y.length - 1])) move(b, a);
      else move(a, b);
    }

    if (mode === 'iteratif') {
      const x = n % 2 ? 2 : 1;
      const y = n % 2 ? 1 : 2;
      for (let i = 0; i < total; i++) {
        if (i % 3 === 0) legal(0, x);
        else if (i % 3 === 1) legal(0, y);
        else legal(x, y);
      }
    } else if (mode === 'rekursif') {
      recursive(n, 0, 1, 2);
    } else throw TypeError('Metode tidak dikenal');
    if (count !== total || racks[2].length !== n) throw Error('Susunan akhir tidak sesuai');
    return {count, racks};
  }

  // Satu sampel = rata-rata waktu per penyelesaian dalam satu batch.
  // Gunakan batch yang sama untuk kedua metode. Urutannya dibalik tiap putaran.
  function measure(n) {
    checkSize(n);
    const moves = 2 ** n - 1;
    const batch = Math.max(1, Math.ceil(262144 / moves));
    const samples = {iteratif: [], rekursif: []};
    const order = ['iteratif', 'rekursif'];
    function run(mode, repetitions) {
      let checksum = 0;
      const start = performance.now();
      for (let j = 0; j < repetitions; j++) checksum += solve(n, mode).count;
      const elapsed = performance.now() - start;
      if (checksum !== moves * repetitions) throw Error('Jumlah langkah tidak tepat');
      return elapsed / repetitions;
    }
    for (const mode of order) run(mode, Math.ceil(batch / 4));
    for (let round = 0; round < 9; round++) {
      for (const mode of order) samples[mode].push(run(mode, batch));
      order.reverse();
    }
    const median = list => [...list].sort((a,b) => a-b)[4];
    return {n, moves, batch, iteratif:median(samples.iteratif),
      rekursif:median(samples.rekursif), samples};
  }
  return {solve, measure};
}
const Hanoi = createHanoi();
if (typeof module !== 'undefined') module.exports = Hanoi;
