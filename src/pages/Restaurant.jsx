import Heading from '../ui/Heading';
import Row from '../ui/Row';
import CreateRestaurantBillForm from '../features/restaurant/CreateRestaurantBillForm';

function Restaurant() {
  return (
    <Row>
      <Heading as="h1">Restaurant charges</Heading>
      <CreateRestaurantBillForm />
    </Row>
  );
}

export default Restaurant;
