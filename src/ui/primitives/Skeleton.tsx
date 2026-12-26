import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  to {
    background-position: -200% 0;
  }
`;

interface SkeletonProps {
  $w?: string;
  $h?: string;
  $circle?: boolean;
}

export const Skeleton = styled.div.attrs({
  'aria-hidden': true,
})<SkeletonProps>`
  width: ${(p) => p.$w ?? '100%'};
  height: ${(p) => p.$h ?? '1.6rem'};
  flex-shrink: 0;
  border-radius: ${(p) => (p.$circle ? '50%' : 'var(--border-radius-sm)')};

  background: linear-gradient(
    90deg,
    var(--color-grey-100) 25%,
    var(--color-grey-200) 50%,
    var(--color-grey-100) 75%
  );

  background-size: 200% 100%;
  animation: ${shimmer} 1.4s linear infinite;

  /* Dark surfaces are close to grey-100, so use a brighter pair to stay visible */
  .dark-mode & {
    background: linear-gradient(
      90deg,
      var(--color-grey-200) 25%,
      var(--color-grey-300) 50%,
      var(--color-grey-200) 75%
    );
    background-size: 200% 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
