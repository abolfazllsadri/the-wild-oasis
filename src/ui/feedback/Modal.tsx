import { useClose } from '@/hooks/useClose';
import { fadeIn, popIn } from '@/styles/animations';
import { cloneElement, createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { HiXMark as CloseIcon } from 'react-icons/hi2';
import styled from 'styled-components';

interface ModalContextValue {
  openName: string;
  close: () => void;
  open: (name: string) => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error('Modal parts must be used inside <Modal>');
  return context;
}

export default function Modal({ children }: { children: React.ReactNode }) {
  const [openName, setOpenName] = useState('');

  const close = () => setOpenName('');
  const open = setOpenName;

  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
}

interface OpenProps {
  /** The trigger element; it receives an onClick that opens the window */
  children: React.ReactElement<{ onClick?: () => void }>;
  /** Must match the `name` of a Modal.Window */
  opens: string;
}

function Open({ children, opens: opensWindowName }: OpenProps) {
  const { open } = useModal();

  return cloneElement(children, { onClick: () => open(opensWindowName) });
}

interface WindowProps {
  /** The content; it receives `onCloseModal` so it can close the window */
  children: React.ReactElement<{ onCloseModal?: () => void }>;
  name: string;
}

function Window({ children, name }: WindowProps) {
  const { openName, close } = useModal();
  const ref = useClose<HTMLDivElement>(close);

  if (name !== openName) return null;

  return createPortal(
    <Overlay>
      <StyledModal ref={ref} role="dialog" aria-modal="true">
        <Button onClick={close} aria-label="Close">
          <CloseIcon />
        </Button>

        <ModalContent>
          {cloneElement(children, { onCloseModal: close })}
        </ModalContent>
      </StyledModal>
    </Overlay>,
    document.body,
  );
}

const StyledModal = styled.div`
  position: relative;
  width: max-content;
  max-width: 100%;
  /* Never taller than the screen minus the overlay padding, so the last buttons stay reachable by scrolling */
  max-height: calc(100dvh - 3.2rem);
  overflow-y: auto;
  overscroll-behavior: contain;

  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);

  animation: ${popIn} 0.25s ease-out;

  @media (max-width: 768px) {
    width: 100%;
    max-height: calc(100vh - 1.6rem);
    max-height: calc(100dvh - 1.6rem);
    padding: 4.8rem 2.4rem 2.4rem;
  }

  @media (max-width: 576px) {
    padding: 4.8rem 1.6rem 1.6rem;
  }
`;

const ModalContent = styled.div`
  max-height: 90dvh;
  overflow-y: auto;

  padding: 3.2rem 4rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    width: 100%;
    padding: 4.8rem 2.4rem 2.4rem;
  }

  @media (max-width: 576px) {
    padding: 4.8rem 1.6rem 1.6rem;
  }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: grid;
  /* "safe" keeps the top edge reachable if the content is ever taller than the screen */
  align-items: safe center;
  justify-items: center;
  overflow-y: auto;
  /* One column that may shrink, so wide forms never overflow the screen */
  grid-template-columns: minmax(0, max-content);
  justify-content: center;
  padding: 1.6rem;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease-out;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 0.8rem;
  }
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    /* Sometimes we need both */
    /* fill: var(--color-grey-500);
    stroke: var(--color-grey-500); */
    color: var(--color-grey-500);
  }
`;

Modal.Open = Open;
Modal.Window = Window;
