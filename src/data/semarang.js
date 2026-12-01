/**
 * Semarang Tourism Destination dataset (57 places) from Kaggle / UNCLLE (2024).
 * Tuple format: [Name, Category, Price, GoogleRating, UserRatingAvg, DurationMinutes | null]
 */
export const SEMARANG_RAW = [
  ["Candi Gedong Songo", "Budaya", 10000, 4.5, 3.3043, null],
  ["Grand Maerakaca", "Taman Hiburan", 15000, 4.4, 3.303, null],
  ["Kampung Pelangi", "Taman Hiburan", 3000, 4.3, 3.0952, 30],
  ["Lawang Sewu", "Budaya", 10000, 4.6, 2.5357, null],
  ["Sam Poo Kong Temple", "Budaya", 35000, 4.5, 3.0, null],
  ["Desa Wisata Lembah Kalipancur", "Taman Hiburan", 0, 3.9, 3.35, 90],
  ["Hutan Wisata Tinjomoyo Semarang", "Cagar Alam", 3000, 4.3, 3.1538, null],
  ["Taman Kasmaran", "Taman Hiburan", 3000, 4.5, 3.36, 90],
  ["Pantai Baruna", "Bahari", 3000, 4.0, 2.8462, null],
  ["Pantai Marina", "Bahari", 3000, 4.1, 2.7879, null],
  ["Kampoeng Djadhoel Semarang", "Budaya", 10000, 4.7, 3.2, null],
  ["Indonesia Kaya Park", "Taman Hiburan", 0, 4.6, 3.2, 45],
  ["Taman Pandanaran", "Taman Hiburan", 0, 4.4, 3.0, 45],
  ["Pura Giri Natha", "Budaya", 20000, 4.7, 3.0741, null],
  ["Wisata Mangrove Tapak", "Cagar Alam", 5000, 4.3, 2.7222, 90],
  ["Pantai Cipta", "Bahari", 5000, 4.0, 3.3889, 90],
  ["Old City 3D Trick Art Museum", "Budaya", 50000, 4.4, 3.2857, null],
  ["GPIB Immanuel Semarang (Gereja Blenduk)", "Tempat Ibadah", 0, 4.6, 3.1364, null],
  ["Taman Srigunting", "Taman Hiburan", 0, 4.7, 3.4444, null],
  ["Semarang Contemporary Art Gallery", "Budaya", 10000, 4.6, 2.9474, 90],
  ["Umbul Sidomukti", "Cagar Alam", 75000, 4.6, 3.0333, null],
  ["Saloka Theme Park", "Taman Hiburan", 150000, 4.4, 2.8824, 180],
  ["Wisata Alam Wana Wisata Penggaron", "Cagar Alam", 10000, 4.1, 3.2174, 45],
  ["Masjid Kapal Semarang", "Tempat Ibadah", 0, 4.1, 3.2941, null],
  ["Taman Bunga Celosia", "Cagar Alam", 25000, 4.3, 3.0476, 90],
  ["Air Terjun Kali Pancur", "Cagar Alam", 5000, 4.1, 2.9167, null],
  ["Wisata Kampung Krisan Clapar", "Taman Hiburan", 10000, 4.1, 2.6667, null],
  ["Danau Rawa Pening", "Cagar Alam", 15000, 4.4, 3.1333, null],
  ["Pantai Maron", "Bahari", 5000, 3.4, 2.8696, null],
  ["Water Blaster Bukit Candi Golf", "Taman Hiburan", 80000, 4.2, 3.1667, 60],
  ["Waduk Jatibarang", "Cagar Alam", 2500, 4.3, 3.1053, null],
  ["Tirto Argo Siwarak", "Taman Hiburan", 20000, 4.4, 2.9032, 150],
  ["Wisata Lereng Kelir", "Cagar Alam", 7000, 4.3, 3.2903, null],
  ["Kampoeng Rawa", "Cagar Alam", 3000, 4.5, 3.0323, null],
  ["Monumen Palagan Ambarawa", "Budaya", 7500, 4.4, 3.0645, 20],
  ["Benteng Pendem", "Budaya", 5000, 4.2, 2.625, 60],
  ["Wisata Eling Bening", "Cagar Alam", 25000, 4.3, 3.1111, 90],
  ["Gua Maria Kerep Ambarawa", "Cagar Alam", 2000, 4.8, 2.9583, null],
  ["Museum Kereta Ambarawa", "Budaya", 10000, 4.5, 2.9286, 60],
  ["Hutan Pinus Kayon", "Cagar Alam", 6000, 4.4, 3.1429, null],
  ["Kota Lama Semarang", "Budaya", 0, 4.7, 2.9524, 90],
  ["Semarang Chinatown", "Budaya", 30000, 4.5, 2.9167, 30],
  ["La Kana Chapel", "Taman Hiburan", 35000, 4.5, 3.3226, null],
  ["Jembatan Biru Ambarawa", "Taman Hiburan", 0, 4.2, 3.04, 60],
  ["Goa Rong", "Cagar Alam", 5000, 4.3, 3.2222, null],
  ["Masjid Agung Ungaran", "Tempat Ibadah", 0, 4.7, 2.9375, null],
  ["Tugu Muda Semarang", "Budaya", 0, 4.7, 2.9655, null],
  ["Kampoeng Kopi Banaran", "Taman Hiburan", 200000, 4.3, 3.2857, 90],
  ["Taman Tabanas", "Taman Hiburan", 0, 4.4, 2.2917, 60],
  ["Kampung Tematik Jawi", "Budaya", 0, 4.5, 3.15, 90],
  ["Kampung Batik Gedong Semarang", "Budaya", 0, 4.4, 2.9565, 45],
  ["Air Terjun Semirang", "Cagar Alam", 9000, 4.4, 2.8261, null],
  ["Obyek Wisata Goa Kreo", "Cagar Alam", 5500, 4.3, 3.5556, 60],
  ["Watu Gunung Ungaran", "Cagar Alam", 25000, 4.4, 2.9565, null],
  ["Brown Canyon", "Cagar Alam", 0, 4.2, 2.3182, 30],
  ["Durian Gardens and Tourism Education Watu Simbar", "Cagar Alam", 5000, 4.1, 2.7857, 45],
  ["Flower Farm Setiya Aji", "Cagar Alam", 7500, 4.1, 3.0, 45],
];

export const SEMARANG_CATEGORIES = [...new Set(SEMARANG_RAW.map((row) => row[1]))];

export const DURATION_MEAN = (() => {
  const valid = SEMARANG_RAW.map((row) => row[5]).filter((val) => val != null);
  return valid.reduce((sum, val) => sum + val, 0) / valid.length;
})();

export const SEMARANG_CRITERIA = [
  { key: "Harga", label: "Harga tiket (Rp)", type: "cost", w: 3, on: true },
  { key: "Rating_User", label: "Rating user (rata-rata)", type: "benefit", w: 2, on: true },
  { key: "Rating_Google", label: "Rating Google", type: "benefit", w: 5, on: true },
  {
    key: "Durasi",
    label: "Lama kunjungan (menit)",
    type: "benefit",
    w: 0,
    on: false,
    note: "Ada nilai kosong; diisi rata-rata kolom.",
  },
];

export const DATASET_PRESETS = {
  smg: [
    [
      "Paper (0,3 / 0,2 / 0,5)",
      { Harga: [3, 1], Rating_User: [2, 1], Rating_Google: [5, 1], Durasi: [0, 0] },
    ],
    [
      "Backpacker hemat",
      { Harga: [7, 1], Rating_User: [1, 1], Rating_Google: [2, 1], Durasi: [0, 0] },
    ],
    [
      "Pemburu rating",
      { Harga: [1, 1], Rating_User: [3, 1], Rating_Google: [6, 1], Durasi: [0, 0] },
    ],
    [
      "Tanpa harga",
      { Harga: [0, 0], Rating_User: [4, 1], Rating_Google: [6, 1], Durasi: [0, 0] },
    ],
  ],
};

export const MINI_DATASET = [
  ["Wisata A", 0, 3.0, 4.5],
  ["Wisata B", 10000, 3.5, 4.6],
  ["Wisata C", 25000, 3.2, 4.8],
  ["Wisata D", 5000, 2.8, 4.2],
];

export const DEMO_INITIAL_PLACES = [
  { n: "Pantai Asri", h: 5000, r: 4.1 },
  { n: "Museum Kota", h: 30000, r: 4.7 },
  { n: "Taman Kota", h: 0, r: 4.3 },
  { n: "Candi Bukit", h: 15000, r: 4.5 },
  { n: "Wahana Air", h: 45000, r: 4.4 },
];
