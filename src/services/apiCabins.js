import supabase from './supabase';

export async function getCabins() {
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

export async function createCabin(newCabin) {
  const { data, error } = await supabase.from('cabins').insert([newCabin]);

  if (error) {
    console.error(error);
    throw new Error('Cabin could not be created');
  }

  return data;
}

export async function updateCabin(id, newCabin) {
  const { data, error } = await supabase
    .from('cabins')
    .update(newCabin)
    .eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Cabin could not be updated');
  }

  return data;
}

/**
 * Uploads the new photo before touching the table, so a failed upload can
 * never delete or corrupt an existing cabin. Anything that is not a File
 * (the current URL, or undefined) skips the upload; undefined keeps the
 * stored image.
 */
export async function createEditCabin(newCabin, id) {
  const file = newCabin.image instanceof File ? newCabin.image : null;
  const bucket = supabase.storage.from('cabin-images');
  let image = newCabin.image;
  let fileName;

  // 1. Upload the image
  if (file) {
    const extension = file.name.split('.').pop().toLowerCase();
    fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;

    const { error: storageError } = await bucket.upload(fileName, file);

    if (storageError) {
      console.error(storageError);
      throw new Error('Cabin image could not be uploaded');
    }

    image = bucket.getPublicUrl(fileName).data.publicUrl;
  }

  // 2. Create or edit the cabin
  const cabin = { ...newCabin, image };
  const query = id
    ? supabase.from('cabins').update(cabin).eq('id', id)
    : supabase.from('cabins').insert([cabin]);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    // Don't leave an unused file behind
    if (fileName) await bucket.remove([fileName]);

    throw new Error(`Cabin could not be ${id ? 'updated' : 'created'}`);
  }

  return data;
}

export async function deleteCabin(id) {
  const { data, error } = await supabase.from('cabins').delete().eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Cabin could not be deleted');
  }

  return data;
}
