import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Skeleton } from '@/ui/primitives/Skeleton';
import styled from 'styled-components';

const InputBar = styled(Skeleton)`
  @media (max-width: 576px) {
    height: 4.3rem;
  }
`;

interface Props {
  rows?: number;
  type?: 'regular' | 'modal';
}

export default function FormSkeleton({ rows = 4, type = 'regular' }: Props) {
  return (
    <Form $type={type} aria-busy="true" aria-label="Loading form">
      {Array.from({ length: rows }, (_, i) => (
        <FormRow key={i}>
          <Skeleton $w="16rem" $h="1.8rem" />
          <InputBar $h="3.9rem" />
        </FormRow>
      ))}
    </Form>
  );
}
