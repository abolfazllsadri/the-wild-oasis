import Empty from '@/ui/Empty';
import { Skeleton } from '@/ui/skeleton';
import { createContext, useContext } from 'react';
import styled from 'styled-components';

const StyledTable = styled.div`
  min-width: 68rem;
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: clip;

  transition: opacity 0.2s;

  &[aria-busy='true'] {
    opacity: 0.55;
    pointer-events: none;
  }
`;

const TableWrapper = styled.div`
  width: 100%;
  min-width: 0;
  overflow-x: auto;
  container-type: inline-size;
  -webkit-overflow-scrolling: touch;
`;

const CommonRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.$columns};
  column-gap: 2.4rem;
  align-items: center;
  transition: none;

  /* Keeps the row actions reachable while the table is scrolled */
  @media (max-width: 1000px) {
    & > :last-child {
      position: sticky;
      right: 0.8rem;
      background-color: inherit;
      border-radius: var(--border-radius-sm);
    }
  }
`;

const StyledHeader = styled(CommonRow)`
  padding: 1.6rem 2.4rem;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);

  @media (max-width: 576px) {
    padding: 1.2rem 1.6rem;
    font-size: 1.2rem;
  }
`;

const StyledRow = styled(CommonRow)`
  padding: 1.2rem 2.4rem;
  background-color: var(--color-grey-0);

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  @media (max-width: 576px) {
    padding: 1rem 1.6rem;
    column-gap: 1.2rem;
  }
`;

const SkeletonRow = styled(StyledRow)`
  min-height: var(--row-h);

  @media (max-width: 768px) {
    min-height: var(--row-h-sm);
  }
`;

const StyledBody = styled.section`
  margin: 0.4rem 0;
`;

const Footer = styled.footer`
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  padding: 1.2rem;
  /* Pagination stays in view when the table is scrolled sideways */
  position: sticky;
  left: 0;
  width: calc(100cqw - 2px);

  /* This will hide the footer when it contains no child elements. Possible thanks to the parent selector :has 🎉 */
  &:not(:has(*)) {
    display: none;
  }
`;

const TableContext = createContext();

function Table({ columns, busy = false, children }) {
  return (
    <TableContext.Provider value={{ columns }}>
      <TableWrapper>
        <StyledTable role="table" aria-busy={busy}>
          {children}
        </StyledTable>
      </TableWrapper>
    </TableContext.Provider>
  );
}

function Header({ children }) {
  const { columns } = useContext(TableContext);

  return (
    <StyledHeader role="row" $columns={columns} as="header">
      {children}
    </StyledHeader>
  );
}

function Row({ children }) {
  const { columns } = useContext(TableContext);

  return (
    <StyledRow role="row" $columns={columns}>
      {children}
    </StyledRow>
  );
}

function Body({ data, render }) {
  if (!data?.length) return <Empty resourceName="data" />;

  return <StyledBody>{data?.map(render)}</StyledBody>;
}

const BAR_WIDTHS = ['60%', '85%', '70%', '50%'];

function SkeletonRows({
  rows = 6,
  rowHeight = '6.6rem',
  compactRowHeight = '',
}) {
  const { columns } = useContext(TableContext);
  const columnCount = columns.trim().split(/\s+/).length;

  return (
    <StyledBody aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, row) => (
        <SkeletonRow
          key={row}
          $columns={columns}
          style={{
            '--row-h': rowHeight,
            '--row-h-sm': compactRowHeight ?? rowHeight,
          }}
        >
          {Array.from({ length: columnCount }, (_, col) => (
            <Skeleton
              key={col}
              $w={
                col === columnCount - 1 ? '2.4rem' : BAR_WIDTHS[(row + col) % 4]
              }
              $h={col === columnCount - 1 ? '2.4rem' : '1.6rem'}
            />
          ))}
        </SkeletonRow>
      ))}
    </StyledBody>
  );
}

Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Footer = Footer;
Table.Skeleton = SkeletonRows;

export default Table;
