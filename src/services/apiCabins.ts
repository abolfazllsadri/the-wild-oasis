import type { Cabin, CabinInsert } from '@/types';
import supabase from '@/services/supabase';

export type CabinInput = Omit<CabinInsert, 'image'> & {
  image?: File | string | null;
};

export async function getCabins(): Promise<Cabin[]> {
  const { data, error } = await supabase
    .from('cabins')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error(error);
    throw new Error('Cabins could not be loaded');
  }

  return data;
}

export async function createEditCabin(newCabin: CabinInput, id?: number) {
  const file = newCabin.image instanceof File ? newCabin.image : null;
  const bucket = supabase.storage.from('cabin-images');

  let image = typeof newCabin.image === 'string' ? newCabin.image : undefined;

  let fileName: string | undefined;

  if (file) {
    const extension = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';

    fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;

    const { error: storageError } = await bucket.upload(fileName, file);

    if (storageError) {
      console.error(storageError);
      throw new Error('Cabin image could not be uploaded');
    }

    image = bucket.getPublicUrl(fileName).data.publicUrl;
  }

  const cabin = { ...newCabin, image };

  const query = id
    ? supabase.from('cabins').update(cabin).eq('id', id)
    : supabase.from('cabins').insert([cabin]);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);

    if (fileName) await bucket.remove([fileName]);

    throw new Error(`Cabin could not be ${id ? 'updated' : 'created'}`);
  }

  return data;
}

export async function deleteCabin(id: number) {
  const { error } = await supabase.from('cabins').delete().eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Cabin could not be deleted');
  }
}
