import { useQueryParams } from '@/hooks/useQueryParams';
import Select from '@/ui/form/Select';

interface SortByProps {
  /** `value` is a "field-direction" string, e.g. "startDate-desc" */
  options: { value: string; label: string }[];
}

export default function SortBy({ options }: SortByProps) {
  const { getParam, setParam } = useQueryParams();
  const sortBy = getParam('sortBy') || '';

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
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
