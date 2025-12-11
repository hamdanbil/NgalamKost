import type { Kost } from './types';

export const KOST_DATA: Kost[] = [
  {
    "id": "static-1",
    "title": "Butuh Cepat! Oper Kredit Kost Putri Suhat (Sisa 4 Bulan)",
    "type": "OPER_KREDIT",
    "price": 2000000,
    "period": "Total 4 Bulan",
    "area": "Lowokwaru (Suhat)",
    "address": "Jl. Soekarno Hatta Indah No. 12",
    "facilities": ["KM Dalam", "WiFi", "Parkir Motor"],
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
    "image_id": "kost-sigura"
  },
  {
    "id": "static-3",
    "title": "Oper Sewa Paviliun Tlogomas (Dekat UMM)",
    "type": "CARI_PENGGANTI",
    "price": 8500000,
    "period": "Sisa 8 Bulan",
    "area": "Tlogomas",
    "image_id": "paviliun-umm"
  },
  {
    "id": "static-4",
    "title": "Kost Eksklusif Dieng Atas (View Bagus)",
    "type": "SEWA_BARU",
    "price": 1800000,
    "period": "Per Bulan",
    "area": "Sukun (Dieng)",
    "image_id": "kost-dieng"
  }
];
