import { useSearchParams } from 'react-router-dom';

/** Reads and writes single URL query params (filters, sorting, page). */
export function useQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setParam = (name: string, value: string | number) => {
    searchParams.set(name, String(value));
    setSearchParams(searchParams);
  };

  const getParam = (name: string) => searchParams.get(name);

  return { setParam, getParam };
}
