import CreateRestaurantBillForm from '@/features/restaurant/CreateRestaurantBillForm';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Restaurant() {
  return (
    <>
      <PageTitle title="Restaurant charges" />

      <Row>
        <Heading as="h1">Restaurant charges</Heading>
        <CreateRestaurantBillForm />
      </Row>
    </>
  );
}
