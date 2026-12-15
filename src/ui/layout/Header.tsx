import UserAvatar from '@/features/authentication/UserAvatar';
import HeaderMenu from '@/ui/layout/HeaderMenu';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const StyledHeader = styled.header`
  grid-area: header;
  background-color: var(--color-grey-0);
  padding: 1.2rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);

  display: flex;
  gap: 2.4rem;
  align-items: center;
  justify-content: flex-end;

  @media (max-width: 1000px) {
    padding: 1.2rem 2.4rem;
    gap: 1.6rem;
  }

  @media (max-width: 576px) {
    gap: 0.8rem;
    padding: 0.8rem 1.6rem;
  }
`;

const MobileBrand = styled(Link)`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-right: auto;
    font-size: 1.4rem;
    font-weight: 600;
    white-space: nowrap;
    min-width: 0;
  }

  & img {
    flex-shrink: 0;
    width: 3.2rem;
    height: 3.2rem;
  }

  /* Long brand text gives way to the user controls instead of overlapping */
  & span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export default function Header() {
  return (
    <StyledHeader>
      <MobileBrand to="/">
        <img src="/favicon.svg" alt="Logo" />
        <span>The Wild Oasis</span>
      </MobileBrand>

      <UserAvatar />
      <HeaderMenu />
    </StyledHeader>
  );
}
