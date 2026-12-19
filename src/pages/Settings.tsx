import UpdateSettingsForm from '@/features/settings/UpdateSettingsForm';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Settings() {
  return (
    <>
      <PageTitle title="Settings" />

      <Row>
        <Heading as="h1">Update hotel settings</Heading>
        <UpdateSettingsForm />
      </Row>
    </>
  );
}
