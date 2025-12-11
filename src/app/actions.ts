'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, Timestamp } from 'firebase/firestore';
import { z } from 'zod';

import { db } from '@/lib/firebase/config';
import type { Kost } from '@/lib/types';

const KostSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  type: z.enum(['SEWA_BARU', 'OPER_KREDIT', 'CARI_PENGGANTI']),
  price: z.coerce.number().positive('Price must be a positive number'),
  period: z.string().min(1, 'Period is required'),
  area: z.string().min(3, 'Area is required'),
  address: z.string().min(10, 'Address must be at least 10 characters'),
  image_id: z.string().default('default-listing'),
});

export type State = {
  errors?: {
    title?: string[];
    type?: string[];
    price?: string[];
    period?: string[];
    area?: string[];
    address?: string[];
  };
  message?: string | null;
};

export async function addKostListing(
  authorId: string,
  prevState: State,
  formData: FormData
): Promise<State> {
  if (!authorId) {
    return { message: 'Authentication error: User not found.' };
  }

  const validatedFields = KostSchema.safeParse({
    title: formData.get('title'),
    type: formData.get('type'),
    price: formData.get('price'),
    period: formData.get('period'),
    area: formData.get('area'),
    address: formData.get('address'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to create listing. Please check the fields.',
    };
  }

  try {
    const docData = {
        ...validatedFields.data,
        authorId,
        createdAt: Timestamp.now(),
    };
    await addDoc(collection(db, 'listings'), docData);
  } catch (e) {
    console.error('Error adding document: ', e);
    return {
      message: 'Database Error: Failed to create listing.',
    };
  }

  revalidatePath('/');
  return { message: 'Listing created successfully!' };
}

export async function getKostListings(): Promise<Kost[]> {
    try {
        const querySnapshot = await getDocs(collection(db, "listings"));
        const listings: Kost[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            listings.push({
                id: doc.id,
                title: data.title,
                type: data.type,
                price: data.price,
                period: data.period,
                area: data.area,
                address: data.address,
                image_id: data.image_id || 'default-listing',
                authorId: data.authorId
            });
        });
        return listings;
    } catch (error) {
        console.error("Error fetching listings: ", error);
        return [];
    }
}
