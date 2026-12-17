import supabase from '@/services/supabase';
import type { Settings } from '@/types';

export async function getSettings() {
  const { data, error } = await supabase.from('settings').select('*').single();

  if (error) {
    console.error(error);
    throw new Error('Settings could not be loaded');
  }

  return data;
}

// We expect a newSetting object that looks like {setting: newValue}
export async function updateSetting(
  newSetting: Partial<Omit<Settings, 'id' | 'created_at'>>,
) {
  const { data, error } = await supabase
    .from('settings')
    .update(newSetting)
    .eq('id', 1)
    .single();

  if (error) {
    console.error(error);
    throw new Error('Settings could not be updated');
  }

  return data;
}
