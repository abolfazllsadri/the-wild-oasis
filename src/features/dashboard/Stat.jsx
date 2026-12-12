import { Skeleton } from '@/ui/skeleton';
import styled from 'styled-components';

const StyledStat = styled.div`
  /* Box */
  min-width: 0;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 1.6rem;
  display: grid;
  grid-template-columns: 6.4rem 1fr;
  grid-template-rows: auto auto;
  column-gap: 1.6rem;
  row-gap: 0.4rem;

  @media (max-width: 576px) {
    padding: 1.2rem;
    grid-template-columns: 4rem minmax(0, 1fr);
    align-items: center;
    column-gap: 1rem;
  }
`;

const ValueSkeleton = styled(Skeleton)`
  @media (max-width: 576px) {
    height: 1.6rem;
  }
`;

const Icon = styled.div`
  grid-row: 1 / -1;
  aspect-ratio: 1;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  /* Make these dynamic, based on the received prop */
  background-color: var(--color-${(props) => props.color}-100);

  & svg {
    width: 3.2rem;
    height: 3.2rem;
    color: var(--color-${(props) => props.color}-700);
  }

  @media (max-width: 576px) {
    & svg {
      width: 2.4rem;
      height: 2.4rem;
    }
  }
`;

const Title = styled.h5`
  align-self: end;
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-500);
`;

const Value = styled.p`
  font-size: 2.4rem;
  line-height: 1;
  font-weight: 500;
  white-space: nowrap;

  @media (max-width: 576px) {
    font-size: 1.6rem;
  }
`;

export default function Stat({ icon, title, value, color, isLoading }) {
  return (
    <StyledStat>
      <Icon color={color}>{icon}</Icon>
      <Title>{title}</Title>

      {isLoading ? (
        <ValueSkeleton $w="8rem" $h="2.4rem" />
      ) : (
        <Value>{value}</Value>
      )}
    </StyledStat>
  );
}
