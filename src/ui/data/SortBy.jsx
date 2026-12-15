import { useQueryParams } from '@/hooks/useQueryParams';
import Select from '../form/Select';

function SortBy({ options }) {
  const { getParam, setParam } = useQueryParams();
  const sortBy = getParam('sortBy') || '';

  function handleChange(e) {
    setParam('sortBy', e.target.value);
  }

  return (
    <Select
      options={options}
      $type="white"
      value={sortBy}
      onChange={handleChange}
    />
  );
}

export default SortBy;
