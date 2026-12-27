import CreateRestaurantBillForm from '@/features/restaurant/CreateRestaurantBillForm';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Restaurant() {
  return (
    <Row>
      <Heading as="h1">Restaurant charges</Heading>
      <CreateRestaurantBillForm />
    </Row>
  );
}
