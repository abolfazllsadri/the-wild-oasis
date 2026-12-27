import { useEffect, useState } from 'react';
import { HiMagnifyingGlass as SearchIcon } from 'react-icons/hi2';
import styled from 'styled-components';

import { useQueryParams } from '@/hooks/useQueryParams';

const Wrapper = styled.label`
  position: relative;
  display: block;
  min-width: 26rem;

  & svg {
    position: absolute;
    left: 1.2rem;
    top: 50%;
    transform: translateY(-50%);
    width: 1.8rem;
    height: 1.8rem;
    color: var(--color-grey-400);
    pointer-events: none;
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

const Field = styled.input`
  width: 100%;
  font-size: 1.4rem;
  padding: 0.8rem 1.2rem 0.8rem 3.6rem;
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);

  @media (max-width: 576px) {
    min-height: 4rem;
  }
`;

interface Props {
  placeholder: string;
  /** Wait this long after the last keystroke before searching. */
  delay?: number;
}

/** Search box that keeps its text in the URL (`?search=`) and resets paging. */
export default function SearchInput({ placeholder, delay = 350 }: Props) {
  const { getParam, setParam } = useQueryParams();

  const urlValue = getParam('search') ?? '';
  const [value, setValue] = useState(urlValue);

  // Follow the URL when it changes elsewhere (back button, shared link)
  const [seenUrlValue, setSeenUrlValue] = useState(urlValue);

  if (urlValue !== seenUrlValue) {
    setSeenUrlValue(urlValue);
    setValue(urlValue);
  }

  useEffect(() => {
    if (value === urlValue) return;

    const timer = setTimeout(() => {
      setParam('search', value);
      setParam('page', '1');
    }, delay);

    return () => clearTimeout(timer);
  }, [value, urlValue, delay, setParam]);

  return (
    <Wrapper>
      <SearchIcon aria-hidden="true" />

      <Field
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => setValue(e.target.value)}
      />
    </Wrapper>
  );
}
