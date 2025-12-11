import type { Kost } from './types';

// Note: `image_id` is used here to map to placeholder images, but the `Kost` type uses `imageUrl`.
// The mapping happens in the `Home` component.
export const KOST_DATA: ({ image_id: string } & Omit<Kost, 'imageUrl'>)[] = [
  {
    "id": "static-1",
    "title": "Butuh Cepat! Oper Kredit Kost Putri Suhat (Sisa 4 Bulan)",
    "type": "OPER_KREDIT",
    "price": 2000000,
    "period": "Total 4 Bulan",
    "area": "Lowokwaru (Suhat)",
    "address": "Jl. Soekarno Hatta Indah No. 12",
    "facilities": ["KM Dalam", "WiFi", "Parkir Motor"],
    "userId": "dummy-user-1",
    "image_id": "kost-suhat"
  },
  {
    "id": "static-2",
    "title": "Kost Putra Sigura-gura Belakang UIN",
    "type": "SEWA_BARU",
    "price": 750000,
    "period": "Per Bulan",
    "area": "Sumbersari",
    "address": "Jl. Sigura-gura Gg. 3",
    "facilities": ["Kasur Busa", "KM Luar", "Dapur"],
    "userId": "dummy-user-2",
    "image_id": "kost-sigura"
  },
  {
    "id": "static-3",
    "title": "Oper Sewa Paviliun Tlogomas (Dekat UMM)",
    "type": "CARI_PENGGANTI",
    "price": 8500000,
    "period": "Sisa 8 Bulan",
    "area": "Tlogomas",
    "address": "Jl. Raya Tlogomas No.24",
    "facilities": ["2 Kamar Tidur", "Dapur", "Listrik Token"],
    "userId": "dummy-user-3",
    "image_id": "paviliun-umm"
  },
  {
    "id": "static-4",
    "title": "Kost Eksklusif Dieng Atas (View Bagus)",
    "type": "SEWA_BARU",
    "price": 1800000,
    "period": "Per Bulan",
    "area": "Sukun (Dieng)",
    "address": "Jl. Puncak Dieng No. 1",
    "facilities": ["AC", "KM Dalam", "Water Heater", "Dapur Bersama"],
    "userId": "dummy-user-1",
    "image_id": "kost-dieng"
  },
  {
    "id": "static-5",
    "title": "Cari Pengganti Kost Bulanan Putri Dinoyo",
    "type": "CARI_PENGGANTI",
    "price": 600000,
    "period": "Sisa 2 Bulan",
    "area": "Dinoyo",
    "address": "Jl. MT Haryono Gg. 10",
    "facilities": ["Kasur", "Lemari"],
    "userId": "dummy-user-2",
    "image_id": "default-listing"
  },
  {
    "id": "static-6",
    "title": "Over Kontrak Rumah Minimalis Sawojajar",
    "type": "OPER_KREDIT",
    "price": 15000000,
    "period": "Sisa 11 Bulan",
    "area": "Sawojajar",
    "address": "Jl. Danau Ranau Gg. 1",
    "facilities": ["3 Kamar Tidur", "Garasi", "Dapur Luas"],
    "userId": "dummy-user-3",
    "image_id": "house-exterior"
  },
  {
    "id": "static-7",
    "title": "Kost Putri Bulanan Blimbing, Bersih & Tenang",
    "type": "SEWA_BARU",
    "price": 900000,
    "period": "Per Bulan",
    "area": "Blimbing",
    "address": "Jl. LA Sucipto Gg. 2A",
    "facilities": ["KM Dalam", "Dapur Bersama", "WiFi"],
    "userId": "dummy-user-1",
    "image_id": "modern-apartment"
  },
  {
    "id": "static-8",
    "title": "Oper Kredit Kost Eksklusif Putra Klojen",
    "type": "OPER_KREDIT",
    "price": 4500000,
    "period": "Sisa 6 Bulan",
    "area": "Klojen",
    "address": "Jl. Kawi Atas No. 30",
    "facilities": ["AC", "KM Dalam", "Springbed", "Parkir Mobil"],
    "userId": "dummy-user-2",
    "image_id": "kost-dieng"
  },
  {
    "id": "static-9",
    "title": "Dicari Pengganti Kost Cowok Dekat Polinema",
    "type": "CARI_PENGGANTI",
    "price": 1000000,
    "period": "Sisa 2 bulan",
    "area": "Lowokwaru",
    "address": "Jl. Kalpataru No. 11",
    "facilities": ["Kasur", "Meja", "Lemari"],
    "userId": "dummy-user-3",
    "image_id": "kost-sigura"
  },
  {
    "id": "static-10",
    "title": "Kost Baru & Murah di Kedungkandang",
    "type": "SEWA_BARU",
    "price": 550000,
    "period": "Per Bulan",
    "area": "Kedungkandang",
    "address": "Jl. Mayjen Sungkono Gg. 5",
    "facilities": ["KM Luar", "Parkir Motor"],
    "userId": "dummy-user-1",
    "image_id": "default-listing"
  }
];
