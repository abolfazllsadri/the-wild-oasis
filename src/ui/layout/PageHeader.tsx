import Heading from '@/ui/primitives/Heading';
import type { ReactNode } from 'react';
import styled from 'styled-components';

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.2rem 2.4rem;
`;

const Title = styled(Heading)`
  /* The title never breaks into two lines: the controls wrap below it instead */
  white-space: nowrap;

  @media (max-width: 576px) {
    white-space: normal;
  }
`;

/**
 * Page title on the left, controls (search, filters...) on the right. When
 * they do not fit on one line, the controls move under the title.
 */
export default function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <Header>
      <Title as="h1">{title}</Title>
      {children}
    </Header>
  );
}
