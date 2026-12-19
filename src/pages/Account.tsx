import UpdatePasswordForm from '@/features/authentication/UpdatePasswordForm';
import UpdateUserDataForm from '@/features/authentication/UpdateUserDataForm';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Account() {
  return (
    <>
      <PageTitle title="Account" />

      <Heading as="h1">Update your account</Heading>

      <Row>
        <Heading as="h3">Update user data</Heading>
        <UpdateUserDataForm />
      </Row>

      <Row>
        <Heading as="h3">Update password</Heading>
        <UpdatePasswordForm />
      </Row>
    </>
  );
}
