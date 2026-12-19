import { useClose } from '@/hooks/useClose';
import { popIn } from '@/styles/animations';
import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { HiEllipsisVertical as MenuDotsIcon } from 'react-icons/hi2';
import styled from 'styled-components';

interface Position {
  /** Distance from the right edge of the viewport */
  x: number;
  /** Exactly one of `top` / `bottom` is set, depending on the open direction */
  top?: string;
  bottom?: string;
}

/** Row ids are numbers (database ids) or strings */
type MenuId = string | number;

interface MenusContextValue {
  openId: MenuId;
  close: () => void;
  open: (id: MenuId) => void;
  position: Position | null;
  setPosition: (position: Position) => void;
}

const MenusContext = createContext<MenusContextValue | null>(null);

function useMenus() {
  const context = useContext(MenusContext);
  if (!context) throw new Error('Menus components must be used inside <Menus>');
  return context;
}

export default function Menus({ children }: { children: React.ReactNode }) {
  const [openId, setOpenId] = useState<MenuId>('');
  const [position, setPosition] = useState<Position | null>(null);

  const close = () => setOpenId('');
  const open = setOpenId;

  return (
    <MenusContext.Provider
      value={{ openId, close, open, position, setPosition }}
    >
      {children}
    </MenusContext.Provider>
  );
}

function Toggle({ id }: { id: MenuId }) {
  const { openId, close, open, setPosition } = useMenus();

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();
    // Open upwards when there is no room below (last rows, mobile tab bar)
    const openUp = window.innerHeight - rect.bottom < 240;

    setPosition({
      x: window.innerWidth - rect.right,
      top: openUp ? undefined : `${rect.bottom + 8}px`,
      bottom: openUp ? `${window.innerHeight - rect.top + 8}px` : undefined,
    });

    // Clicking the open menu's toggle closes it
    if (openId !== id) open(id);
    else close();
  }

  return (
    <StyledToggle
      onClick={handleClick}
      aria-label="Open actions menu"
      aria-expanded={openId === id}
    >
      <MenuDotsIcon />
    </StyledToggle>
  );
}

function List({ id, children }: { id: MenuId; children: React.ReactNode }) {
  const { openId, position, close } = useMenus();
  const ref = useClose<HTMLUListElement>(close, false);

  if (openId !== id) return null;

  return createPortal(
    <StyledList $position={position} ref={ref}>
      {children}
    </StyledList>,
    document.body,
  );
}

interface MenuButtonProps {
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

function Button({ disabled, icon, onClick, children }: MenuButtonProps) {
  const { close } = useMenus();

  function handleClick() {
    onClick?.();
    close();
  }

  return (
    <li>
      <StyledButton onClick={handleClick} disabled={disabled}>
        {icon}
        <span>{children}</span>
      </StyledButton>
    </li>
  );
}

const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul<{ $position: Position | null }>`
  position: fixed;

  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);

  right: ${(props) => props.$position?.x}px;
  top: ${(props) => props.$position?.top ?? 'auto'};
  bottom: ${(props) => props.$position?.bottom ?? 'auto'};
  min-width: 18rem;
  animation: ${popIn} 0.15s ease-out;
`;

const StyledButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  @media (max-width: 576px) {
    padding: 1rem 1.6rem;
    font-size: 1.3rem;
    min-height: 4.4rem;
  }
`;

Menus.Menu = Menu;
Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;
