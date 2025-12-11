'use server';

import { revalidatePath } from 'next/cache';
import { collection, Timestamp } from 'firebase/firestore';
import { z } from 'zod';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { initializeFirebase } from '@/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const KostSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  type: z.enum(['SEWA_BARU', 'OPER_KREDIT', 'CARI_PENGGANTI']),
  price: z.coerce.number().positive('Price must be a positive number'),
  period: z.string().min(1, 'Period is required'),
  area: z.string().min(3, 'Area is required'),
  address: z.string().min(10, 'Address must be at least 10 characters'),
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
  userId: string,
  prevState: State,
  formData: FormData
): Promise<State> {
  if (!userId) {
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

  const { firestore } = initializeFirebase();
  const defaultImage = PlaceHolderImages.find(img => img.id === 'default-listing');

  try {
    const docData = {
      ...validatedFields.data,
      userId,
      createdAt: Timestamp.now(),
      imageUrl: defaultImage?.imageUrl || '',
    };
    // Use non-blocking write
    addDocumentNonBlocking(collection(firestore, 'kosts'), docData);
  } catch (e) {
    console.error('Error adding document: ', e);
    return {
      message: 'Database Error: Failed to create listing.',
    };
  }

  revalidatePath('/');
  return { message: 'Listing created successfully!' };
}
