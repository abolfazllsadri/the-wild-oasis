import UpdateSettingsForm from '@/features/settings/UpdateSettingsForm';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Settings() {
  return (
    <Row>
      <Heading as="h1">Update hotel settings</Heading>
      <UpdateSettingsForm />
    </Row>
  );
}
