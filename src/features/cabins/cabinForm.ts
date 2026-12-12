import type { CabinInput } from '@/services/apiCabins';
import type { Cabin } from '@/types';

export interface CabinFormValues {
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image?: FileList;
}

export function toFormValues(cabin?: Cabin): CabinFormValues {
  return {
    name: cabin?.name ?? '',
    maxCapacity: cabin?.maxCapacity ?? 1,
    regularPrice: cabin?.regularPrice ?? 0,
    discount: cabin?.discount ?? 0,
    description: cabin?.description ?? '',
  };
}

export function toCabinInput(data: CabinFormValues): CabinInput {
  const { image, ...rest } = data;
  const file = image?.[0];

  return {
    ...rest,
    name: rest.name.trim(),
    description: rest.description.trim(),
    ...(file && { image: file }),
  };
}
