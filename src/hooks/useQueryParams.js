import { useSearchParams } from 'react-router-dom';

export function useQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setParam = (name = '', value = '') => {
    searchParams.set(name, value);
    setSearchParams(searchParams);
  };

  const deleteParam = (name = '', value = '') => {
    searchParams.delete(name, value);
  };

  const getParam = (name = '') => searchParams.get(name);

  const getAllParams = (name = '') => searchParams.getAll(name);

  return { setParam, getParam, deleteParam, getAllParams };
}
