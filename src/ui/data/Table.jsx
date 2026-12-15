import Empty from '@/ui/primitives/Empty';
import { Skeleton } from '@/ui/primitives/Skeleton';
import { createContext, useContext } from 'react';
import styled, { css } from 'styled-components';

const StyledTable = styled.div`
  min-width: 68rem;
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: clip;

  transition: opacity 0.2s;

  /* Tables with a mobile layout turn into cards, so nothing scrolls */
  @media (max-width: 768px) {
    min-width: ${(props) => (props.$cards ? '0' : '68rem')};
  }

  &[aria-busy='true'] {
    opacity: 0.55;
    pointer-events: none;
    user-select: none;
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

  /* Card layout: each row becomes a small grid with named areas */
  ${(props) =>
    props.$mobile &&
    css`
      @media (max-width: 768px) {
        grid-template-columns: ${props.$mobile.columns};
        grid-template-areas: ${props.$mobile.areas
          .map((area) => `"${area}"`)
          .join(' ')};
        row-gap: 0.8rem;
        column-gap: 1.2rem;

        ${props.$mobile.slots
          .map(
            (slot, i) =>
              `& > :nth-child(${i + 1}) { grid-area: ${slot}; min-width: 0; }`,
          )
          .join('\n')}

        & > :last-child {
          position: static;
          background-color: transparent;
          justify-self: end;
        }
      }
    `}
`;

const StyledHeader = styled(CommonRow)`
  padding: 1.6rem 2.4rem;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-grey-500);

  /* Cards carry their own labels, so the column titles are not needed */
  @media (max-width: 768px) {
    display: ${(props) => (props.$mobile ? 'none' : 'grid')};
  }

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

  @media (max-width: 768px) {
    ${(props) => props.$mobile && 'padding: 1.4rem 1.6rem;'}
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

/**
 * `mobile` (optional) switches the table to cards on phones:
 * `{ columns, areas, slots }` where `slots[i]` names the grid area of the
 * i-th cell and `areas` is the CSS grid-template-areas, one string per line.
 */
export default function Table({ columns, mobile, busy = false, children }) {
  return (
    <TableContext.Provider value={{ columns, mobile }}>
      <TableWrapper>
        <StyledTable role="table" aria-busy={busy} $cards={Boolean(mobile)}>
          {children}
        </StyledTable>
      </TableWrapper>
    </TableContext.Provider>
  );
}

function Header({ children }) {
  const { columns, mobile } = useContext(TableContext);

  return (
    <StyledHeader role="row" $columns={columns} $mobile={mobile} as="header">
      {children}
    </StyledHeader>
  );
}

function Row({ children }) {
  const { columns, mobile } = useContext(TableContext);

  return (
    <StyledRow role="row" $columns={columns} $mobile={mobile}>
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
  const { columns, mobile } = useContext(TableContext);
  const columnCount = columns.trim().split(/\s+/).length;

  return (
    <StyledBody aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, row) => (
        <SkeletonRow
          key={row}
          $mobile={mobile}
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
