import { useQueryParams } from '@/hooks/useQueryParams';
import { Skeleton } from '@/ui/primitives/Skeleton';
import { PAGE_SIZE } from '@/utils/constants';
import {
  HiChevronRight as NextIcon,
  HiChevronLeft as PrevIcon,
} from 'react-icons/hi2';
import styled from 'styled-components';

const StyledPagination = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.2rem;
  }
`;

const Text = styled.p`
  font-size: 1.4rem;
  margin-left: 0.8rem;

  & span {
    font-weight: 600;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 0.6rem;
`;

const PaginationButton = styled.button`
  background-color: ${(props) =>
    props.$active ? ' var(--color-brand-600)' : 'var(--color-grey-50)'};
  color: ${(props) => (props.$active ? ' var(--color-brand-50)' : 'inherit')};
  border: none;
  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 1.2rem;
  transition: all 0.3s;

  &:has(span:last-child) {
    padding-left: 0.4rem;
  }

  &:has(span:first-child) {
    padding-right: 0.4rem;
  }

  & svg {
    height: 1.8rem;
    width: 1.8rem;
  }

  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }
`;

export default function Pagination({ count }) {
  const { getParam, setParam } = useQueryParams();
  const currentPage = !getParam('page') ? 1 : Number(getParam('page'));

  const pageCount = Math.ceil(count / PAGE_SIZE);

  function nextPage() {
    const next = currentPage === pageCount ? currentPage : currentPage + 1;

    setParam('page', next);
  }

  function prevPage() {
    const prev = currentPage === 1 ? currentPage : currentPage - 1;

    setParam('page', prev);
  }

  if (pageCount <= 1) return null;

  return (
    <StyledPagination>
      <Text>
        Showing <span>{(currentPage - 1) * PAGE_SIZE + 1}</span> to{' '}
        <span>
          {currentPage === pageCount ? count : currentPage * PAGE_SIZE}
        </span>{' '}
        of <span>{count}</span> results
      </Text>

      <Buttons>
        <PaginationButton onClick={prevPage} disabled={currentPage === 1}>
          <PrevIcon /> <span>Previous</span>
        </PaginationButton>

        <PaginationButton
          onClick={nextPage}
          disabled={currentPage === pageCount}
        >
          <span>Next</span>
          <NextIcon />
        </PaginationButton>
      </Buttons>
    </StyledPagination>
  );
}

export function PaginationSkeleton() {
  return (
    <StyledPagination aria-hidden="true">
      <Skeleton $w="18rem" $h="1.8rem" />
      <Skeleton $w="14rem" $h="3rem" />
    </StyledPagination>
  );
}
