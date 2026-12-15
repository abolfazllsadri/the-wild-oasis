import { riseIn } from '@/styles/animations';
import Header from '@/ui/layout/Header';
import Sidebar from '@/ui/layout/Sidebar';
import { Skeleton } from '@/ui/primitives/Skeleton';
import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import DemoBanner from './DemoBanner';

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  grid-template-areas:
    'nav header'
    'nav main';
  height: 100dvh;

  @media (max-width: 1000px) {
    grid-template-columns: 20rem minmax(0, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'header'
      'main'
      'nav';
  }
`;

const Main = styled.main`
  grid-area: main;
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow-y: auto;
  scrollbar-gutter: stable;

  @media (max-width: 1000px) {
    padding: 2.4rem 2.4rem 4.8rem;
  }

  @media (max-width: 576px) {
    padding: 1.6rem 1.6rem 3.2rem;
  }
`;

const Page = styled.div`
  /* "backwards" leaves no transform behind after the animation */
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  animation: ${riseIn} 0.3s ease-out backwards;

  @media (max-width: 576px) {
    gap: 1.6rem;
  }
`;

const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
`;

export default function AppLayout() {
  const { pathname } = useLocation();

  return (
    <StyledAppLayout>
      <Header />
      <Sidebar />

      <Main>
        <Container>
          <DemoBanner />

          <Page key={pathname}>
            <Suspense fallback={<Skeleton $w="24rem" $h="3.6rem" />}>
              <Outlet />
            </Suspense>
          </Page>
        </Container>
      </Main>
    </StyledAppLayout>
  );
}
