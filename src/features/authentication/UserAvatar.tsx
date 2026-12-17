import styled from 'styled-components';
import { useUser } from './useUser';

const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-weight: 500;
  font-size: 1.4rem;
  color: var(--color-grey-600);

  @media (max-width: 576px) {
    gap: 0.6rem;
  }
`;

const Name = styled.span`
  @media (max-width: 576px) {
    display: none;
  }
`;

const Avatar = styled.img`
  display: block;
  width: 4rem;
  width: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  outline: 2px solid var(--color-grey-100);

  @media (max-width: 576px) {
    width: 2.8rem;
  }
`;

export default function UserAvatar() {
  const { user } = useUser();

  if (!user) return null;

  const { fullName, avatar } = user.user_metadata ?? {};
  const displayName = fullName || user.email;

  return (
    <StyledUserAvatar>
      <Avatar
        src={avatar || '/default-user.jpg'}
        alt={`Avatar of ${displayName}`}
      />

      <Name>{displayName ?? 'Unknown user'}</Name>
    </StyledUserAvatar>
  );
}
