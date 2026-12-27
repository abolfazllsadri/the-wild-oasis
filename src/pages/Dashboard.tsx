import DashboardFilter from '@/features/dashboard/DashboardFilter';
import DashboardLayout from '@/features/dashboard/DashboardLayout';
import PageHeader from '@/ui/layout/PageHeader';

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Dashboard">
        <DashboardFilter />
      </PageHeader>

      <DashboardLayout />
    </>
  );
}
