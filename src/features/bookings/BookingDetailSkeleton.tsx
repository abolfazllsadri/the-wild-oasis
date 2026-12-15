import Row from '@/ui/primitives/Row';
import { Skeleton } from '@/ui/primitives/Skeleton';
import styled from 'styled-components';

const DataBox = styled(Skeleton)`
  @media (max-width: 576px) {
    height: 56rem;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
`;

export default function BookingDetailSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading booking"
      style={{ display: 'contents' }}
    >
      <Row $type="horizontal">
        <Skeleton $w="26rem" $h="3.6rem" />
        <Skeleton $w="8rem" $h="2.4rem" />
      </Row>

      <DataBox $h="41rem" />

      <Buttons>
        <Skeleton $w="14rem" $h="4.7rem" />
        <Skeleton $w="9rem" $h="4.7rem" />
      </Buttons>
    </div>
  );
}
