import { fadeIn } from '@/styles/animations';
import { HiOutlineInbox as InboxIcon } from 'react-icons/hi2';
import styled from 'styled-components';

const StyledEmpty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  padding: 4.8rem 1.6rem;
  text-align: center;
  font-size: 1.6rem;
  font-weight: 500;
  color: var(--color-grey-500);
  animation: ${fadeIn} 0.3s ease-out;

  & svg {
    width: 4.8rem;
    height: 4.8rem;
    color: var(--color-grey-300);
  }
`;

export default function Empty({ resourceName = 'data' }) {
  return (
    <StyledEmpty>
      <InboxIcon aria-hidden="true" />
      <p>No {resourceName} could be found.</p>
    </StyledEmpty>
  );
}
