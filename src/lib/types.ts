export type KostType = 'OPER_KREDIT' | 'SEWA_BARU' | 'CARI_PENGGANTI';

export type Kost = {
  id?: string;
  title: string;
  type: KostType;
  price: number;
  period: string;
  area: string;
  address?: string;
  facilities?: string[];
  imageUrl: string; // Now a direct URL, not an ID
  userId?: string;
};
