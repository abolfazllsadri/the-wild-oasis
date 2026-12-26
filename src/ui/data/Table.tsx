import Empty from '@/ui/primitives/Empty';
import { Skeleton } from '@/ui/primitives/Skeleton';
import { createContext, useContext } from 'react';
import styled, { css } from 'styled-components';

export interface MobileLayout {
  /** grid-template-columns for the card */
  columns: string;
  /** grid-template-areas, one string per line */
  areas: string[];
  /** Grid area name of the i-th cell */
  slots: string[];

  /**
   * The table turns into cards when the space the table itself gets (not the
   * screen) is narrower than this, in px. It depends on how many columns the
   * table has, so each table sets its own. Default: 768.
   */
  breakpoint?: number;
}

/** Container width, in px, below which a table shows cards instead of columns */
const cardsBelow = (mobile?: MobileLayout) => mobile?.breakpoint ?? 768;

interface TableContextValue {
  /** grid-template-columns shared by the header and every row */
  columns: string;
  mobile?: MobileLayout;
}

const TableContext = createContext<TableContextValue | null>(null);

function useTable() {
  const context = useContext(TableContext);
  if (!context) throw new Error('Table parts must be used inside <Table>');
  return context;
}

interface TableProps extends TableContextValue {
  /** Dims the table while the next page loads */
  busy?: boolean;
  children: React.ReactNode;
}

/**
 * `mobile` (optional) switches the table to cards on phones:
 * `{ columns, areas, slots }` where `slots[i]` names the grid area of the
 * i-th cell and `areas` is the CSS grid-template-areas, one string per line.
 */
export default function Table({
  columns,
  mobile,
  busy = false,
  children,
}: TableProps) {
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

function Header({ children }: { children: React.ReactNode }) {
  const { columns, mobile } = useTable();

  return (
    <StyledHeader role="row" $columns={columns} $mobile={mobile} as="header">
      {children}
    </StyledHeader>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  const { columns, mobile } = useTable();

  return (
    <StyledRow role="row" $columns={columns} $mobile={mobile}>
      {children}
    </StyledRow>
  );
}

interface BodyProps<T> {
  data?: T[] | null;
  render: (item: T, index: number) => React.ReactNode;
}

function Body<T>({ data, render }: BodyProps<T>) {
  if (!data?.length) return <Empty resourceName="data" />;

  return <StyledBody>{data.map(render)}</StyledBody>;
}

const BAR_WIDTHS = ['60%', '85%', '70%', '50%'];

interface SkeletonRowsProps {
  rows?: number;
  /** Height of a real row, e.g. "6.8rem", so the layout doesn't shift */
  rowHeight: string;
  /** Height on small screens, when it differs */
  compactRowHeight?: string;

  /** First column holds a thumbnail (e.g. a cabin photo): draw a picture-sized block */
  thumbnail?: boolean;
}

function SkeletonRows({
  rows = 6,
  rowHeight,
  compactRowHeight,
  thumbnail = false,
}: SkeletonRowsProps) {
  const { columns, mobile } = useTable();
  const columnCount = columns.trim().split(/\s+/).length;

  return (
    <StyledBody aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, row) => (
        <SkeletonRow
          key={row}
          $mobile={mobile}
          $columns={columns}
          style={
            {
              '--row-h': rowHeight,
              '--row-h-sm': compactRowHeight ?? rowHeight,
            } as React.CSSProperties
          }
        >
          {Array.from({ length: columnCount }, (_, col) => (
            <Skeleton
              key={col}
              $w={
                col === columnCount - 1
                  ? '2.4rem'
                  : thumbnail && col === 0
                    ? '100%'
                    : BAR_WIDTHS[(row + col) % 4]
              }
              $h={
                col === columnCount - 1
                  ? '2.4rem'
                  : thumbnail && col === 0
                    ? '4.8rem'
                    : '1.6rem'
              }
            />
          ))}
        </SkeletonRow>
      ))}
    </StyledBody>
  );
}

const StyledTable = styled.div<{ $cards: boolean }>`
  /* Tables without a card layout scroll sideways instead of squashing columns;
   tables with one switch to cards (see cardsBelow) so they never scroll */
  min-width: ${(props) => (props.$cards ? '0' : '68rem')};
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: clip;

  transition: opacity 0.2s;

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

const CommonRow = styled.div<{ $columns: string; $mobile?: MobileLayout }>`
  display: grid;
  grid-template-columns: ${(props) => props.$columns};
  column-gap: 2.4rem;
  align-items: center;
  transition: none;

  /* Keeps the row actions reachable while the table is scrolled */
  ${(props) =>
    !props.$mobile &&
    css`
      @media (max-width: 1000px) {
        & > :last-child {
          position: sticky;
          right: 0.8rem;
          background-color: inherit;
          border-radius: var(--border-radius-sm);
        }
      }
    `}

  /* Card layout: each row becomes a small grid with named areas */
  ${(props) =>
    props.$mobile &&
    css`
      @container (max-width: ${cardsBelow(props.$mobile)}px) {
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
  ${(props) =>
    props.$mobile &&
    css`
      @container (max-width: ${cardsBelow(props.$mobile)}px) {
        display: none;
      }
    `}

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

  ${(props) =>
    props.$mobile &&
    css`
      @container (max-width: ${cardsBelow(props.$mobile)}px) {
        padding: 1.4rem 1.6rem;
      }
    `}

  @media (max-width: 576px) {
    padding: 1rem 1.6rem;
    column-gap: 1.2rem;
  }
`;

const SkeletonRow = styled(StyledRow)`
  min-height: var(--row-h);

  ${(props) =>
    props.$mobile &&
    css`
      @container (max-width: ${cardsBelow(props.$mobile)}px) {
        min-height: var(--row-h-sm);
      }
    `}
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

Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Footer = Footer;
Table.Skeleton = SkeletonRows;
