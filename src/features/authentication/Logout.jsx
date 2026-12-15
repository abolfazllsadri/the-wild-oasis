import { useLogout } from '@/features/authentication/useLogout';
import ButtonIcon from '@/ui/primitives/ButtonIcon';
import SpinnerMini from '@/ui/primitives/SpinnerMini';
import { HiArrowRightOnRectangle as LogoutIcon } from 'react-icons/hi2';

export default function Logout() {
  const { logout, isPending } = useLogout();

  return (
    <ButtonIcon
      onClick={logout}
      disabled={isPending}
      title="Log out"
      aria-label="Log out"
    >
      {!isPending ? <LogoutIcon /> : <SpinnerMini />}
    </ButtonIcon>
  );
}
