import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { IoRestaurantOutline as RestaurantIcon } from 'react-icons/io5';
import {
  HiOutlineHome as HomeIcon,
  HiOutlineCalendarDays as BookingsIcon,
  HiOutlineHomeModern as CabinsIcon,
  HiOutlineUsers as UsersIcon,
  HiOutlineCog6Tooth as SettingsIcon,
} from 'react-icons/hi2';

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  @media (max-width: 768px) {
    flex-direction: row;
    gap: 0.4rem;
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
      padding: 0.6rem 0.8rem;
      gap: 0.4rem;
      font-size: 1.2rem;
      flex-direction: column;
    }

    & span {
      font-size: 1rem;
      line-height: 1;
    }

    & svg {
      width: 2rem;
      height: 2rem;
    }
  }
`;

function MainNav() {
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
          <StyledNavLink to="/users">
            <UsersIcon />
            <span>Users</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/restaurant">
            <RestaurantIcon />
            <span>Restaurant</span>
          </StyledNavLink>
        </li>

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

export default MainNav;
