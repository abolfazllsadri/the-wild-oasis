import { useQueryParams } from '@/hooks/useQueryParams';
import styled, { css } from 'styled-components';

const StyledFilter = styled.div`
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-sm);
  padding: 0.4rem;
  display: flex;
  gap: 0.4rem;

  @media (max-width: 576px) {
    flex-wrap: wrap;
    width: 100%;
  }
`;

const FilterButton = styled.button<{ $active?: boolean }>`
  background-color: var(--color-grey-0);
  border: none;

  ${(props) =>
    props.$active &&
    css`
      background-color: var(--color-brand-600);
      color: var(--color-brand-50);
    `}

  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;
  /* To give the same height as select */
  padding: 0.44rem 0.8rem;
  transition: all 0.3s;

  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }

  @media (max-width: 576px) {
    flex: 1;
    font-size: 1.2rem;
    padding: 0.6rem 0.4rem;
    min-height: 3.6rem;
  }
`;

interface FilterProps {
  /** URL query param that stores the selected value */
  filterField: string;
  /** The first option is the default when the param is missing */
  options: { value: string; label: string }[];
}

export default function Filter({ filterField, options }: FilterProps) {
  const { getParam, setParam } = useQueryParams();
  const currentFilter = getParam(filterField) || options[0]?.value;

  function handleClick(value: string) {
    setParam(filterField, value);
    if (getParam('page')) setParam('page', 1);
  }

  return (
    <StyledFilter>
      {options.map((option) => (
        <FilterButton
          key={option.value}
          onClick={() => handleClick(option.value)}
          $active={option.value === currentFilter}
          disabled={option.value === currentFilter}
        >
          {option.label}
        </FilterButton>
      ))}
    </StyledFilter>
  );
}
