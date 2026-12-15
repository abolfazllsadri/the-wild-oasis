import {
  HiOutlineCalendarDays as BookingsIcon,
  HiOutlineHomeModern as CabinsIcon,
  HiOutlineIdentification as GuestsIcon,
  HiOutlineHome as HomeIcon,
  HiOutlineCog6Tooth as SettingsIcon,
  HiOutlineUsers as UsersIcon,
} from 'react-icons/hi2';
import { IoRestaurantOutline as RestaurantIcon } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { usePermissions } from '@/features/authentication/useRole';

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  @media (max-width: 768px) {
    gap: 0;
    flex-direction: row;

    & li {
      flex: 1;
      min-width: 0;
    }
  }
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }

  @media (max-width: 1000px) {
    &:link,
    &:visited {
      padding: 0.8rem 1.6rem;
      font-size: 1.4rem;
    }
  }

  @media (max-width: 768px) {
    &:link,
    &:visited {
      gap: 0.4rem;
      padding: 0.6rem 0;
      min-height: 4.8rem;
      font-size: 1rem;
      flex-direction: column;
    }

    & span {
      line-height: 1;
    }

    & svg {
      width: 2.2rem;
      height: 2.2rem;
    }
  }

  /* Seven tabs on a narrow phone: slightly smaller labels so they don't touch */
  @media (max-width: 420px) {
    &:link,
    &:visited {
      font-size: 0.9rem;
    }
  }
`;

export default function MainNav() {
  const { can } = usePermissions();

  return (
    <nav>
      <NavList>
        <li>
          <StyledNavLink to="/dashboard">
            <HomeIcon />
            <span>Home</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/bookings">
            <BookingsIcon />
            <span>Bookings</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/cabins">
            <CabinsIcon />
            <span>Cabins</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/guests">
            <GuestsIcon />
            <span>Guests</span>
          </StyledNavLink>
        </li>

        {can('manageUsers') && (
          <li>
            <StyledNavLink to="/users">
              <UsersIcon />
              <span>Users</span>
            </StyledNavLink>
          </li>
        )}

        {can('write') && (
          <li>
            <StyledNavLink to="/restaurant">
              <RestaurantIcon />
              <span>Restaurant</span>
            </StyledNavLink>
          </li>
        )}

        <li>
          <StyledNavLink to="/settings">
            <SettingsIcon />
            <span>Settings</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  );
}
