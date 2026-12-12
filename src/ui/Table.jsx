import Empty from '@/ui/Empty';
import { createContext, useContext } from 'react';
import styled from 'styled-components';

const StyledTable = styled.div`
  min-width: 68rem;
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: clip;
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

function Table({ columns, children }) {
  return (
    <TableContext.Provider value={{ columns }}>
      <TableWrapper>
        <StyledTable role="table">{children}</StyledTable>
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

Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Footer = Footer;

export default Table;
