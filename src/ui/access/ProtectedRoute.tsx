import { useRole } from '@/features/authentication/useRole';
import { useUser } from '@/features/authentication/useUser';
import ErrorState from '@/ui/feedback/ErrorState';
import NoAccess from '@/ui/feedback/NoAccess';
import Spinner from '@/ui/primitives/Spinner';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface Props {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const navigate = useNavigate();

  // 1. Load the authenticated user
  const { isLoading, isAuthenticated } = useUser();

  const {
    role,
    isLoading: isLoadingRole,
    isError: roleFailed,
    refetch,
  } = useRole();

  // 2. If there is NO authenticated user, redirect to the /login
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate('/login');
  }, [isAuthenticated, isLoading, navigate]);

  // 3. While loading, show a spinner
  if (isLoading || (isAuthenticated && isLoadingRole))
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  // 4. A failed lookup is not the same as "no role": let them retry
  if (isAuthenticated && roleFailed)
    return (
      <FullPage>
        <ErrorState resourceName="your permissions" onRetry={refetch} />
      </FullPage>
    );

  // 5. Signed in but without a role
  if (isAuthenticated && !role) return <NoAccess />;

  // 6. Signed in with a role: render the app
  if (isAuthenticated) return children;
}
