import { HiOutlineUser as UserIcon } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

import Logout from '@/features/authentication/Logout';
import ButtonIcon from '../primitives/ButtonIcon';
import DarkModeToggle from './DarkModeToggle';

const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.4rem;

  @media (max-width: 576px) {
    gap: 0.2rem;
  }
`;

export default function HeaderMenu() {
  const navigate = useNavigate();

  return (
    <StyledHeaderMenu>
      <li>
        <ButtonIcon
          title="Account settings"
          aria-label="Account settings"
          onClick={() => navigate('/account')}
        >
          <UserIcon />
        </ButtonIcon>
      </li>

      <li>
        <DarkModeToggle />
      </li>

      <li>
        <Logout />
      </li>
    </StyledHeaderMenu>
  );
}
