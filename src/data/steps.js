export const TOPSIS_STEPS = [
  {
    title: "Matriks keputusan",
    subtitle: "Kumpulkan data",
    analogy:
      "Tulis semua pilihan tempat beserta nilainya: harga tiket, rating Google, rating dari teman. Satu baris satu tempat, satu kolom satu kriteria.",
    formula:
      "\\(X = [x_{ij}]\\), dengan \\(i = 1..m\\) alternatif dan \\(j = 1..n\\) kriteria",
  },
  {
    title: "Normalisasi",
    subtitle: "Samakan satuan",
    analogy:
      'Harga dalam rupiah, rating dalam bintang. Tidak adil membandingkan langsung, jadi setiap kolom dibagi "panjang" kolomnya sendiri sampai semuanya punya skala yang sebanding.',
    formula: "\\[ r_{ij} = \\frac{x_{ij}}{\\sqrt{\\sum_{i=1}^{m} x_{ij}^2}} \\]",
  },
  {
    title: "Pembobotan",
    subtitle: "Seberapa penting?",
    analogy:
      "Ada yang paling peduli harga, ada yang paling peduli rating. Nilai setiap kriteria dikalikan bobot kepentingannya; total bobot = 1.",
    formula: "\\[ y_{ij} = w_j \\, r_{ij}, \\qquad \\textstyle\\sum_j w_j = 1 \\]",
  },
  {
    title: "Solusi ideal",
    subtitle: "Bayangkan tempat impian dan mimpi buruk",
    analogy:
      "<b>Tempat impian</b>: harga paling murah dan rating paling tinggi dari semua pilihan. <b>Mimpi buruk</b>: harga paling mahal dan rating paling rendah. Keduanya mungkin tidak benar-benar ada.",
    formula:
      "Benefit: \\(y_j^+ = \\max_i y_{ij},\\; y_j^- = \\min_i y_{ij}\\)<br>Cost: \\(y_j^+ = \\min_i y_{ij},\\; y_j^- = \\max_i y_{ij}\\)",
  },
  {
    title: "Jarak",
    subtitle: "Ukur pakai meteran",
    analogy:
      "Ukur seberapa jauh setiap tempat dari tempat impian, dan seberapa jauh dari mimpi buruk. Jaraknya jarak garis lurus (Euclidean) di semua kriteria sekaligus.",
    formula:
      "\\[ D_i^+ = \\sqrt{\\sum_{j} (y_j^+ - y_{ij})^2} \\] \\[ D_i^- = \\sqrt{\\sum_{j} (y_{ij} - y_j^-)^2} \\]",
  },
  {
    title: "Preferensi",
    subtitle: "Hitung skor dan urutkan",
    analogy:
      "Skor = jarak dari mimpi buruk dibagi total kedua jarak. Mendekati 1 berarti hampir sama dengan tempat impian, mendekati 0 berarti hampir sama dengan mimpi buruk.",
    formula: "\\[ V_i = \\frac{D_i^-}{D_i^- + D_i^+}, \\qquad 0 \\le V_i \\le 1 \\]",
  },
];
