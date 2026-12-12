import styled from 'styled-components';
import Logo from './Logo';
import MainNav from './MainNav';

const StyledSidebar = styled.aside`
  grid-area: nav;
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);

  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  overflow-y: auto;

  @media (max-width: 1000px) {
    padding: 2.4rem 1.6rem;
    gap: 2.4rem;
  }

  /* Phones: the sidebar becomes a bottom tab bar */
  @media (max-width: 768px) {
    padding: 0.4rem;
    border-right: none;
    border-top: 1px solid var(--color-grey-100);
  }
`;

const LogoSlot = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

export default function Sidebar() {
  return (
    <StyledSidebar>
      <LogoSlot>
        <Logo />
      </LogoSlot>

      <MainNav />
    </StyledSidebar>
  );
}
