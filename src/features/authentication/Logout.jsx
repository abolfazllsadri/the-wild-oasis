import { useLogout } from '@/features/authentication/useLogout';
import ButtonIcon from '@/ui/ButtonIcon';
import SpinnerMini from '@/ui/SpinnerMini';
import { HiArrowRightOnRectangle as LogoutIcon } from 'react-icons/hi2';

export default function Logout() {
  const { logout, isLoading } = useLogout();

  return (
    <ButtonIcon
      onClick={logout}
      disabled={isLoading}
      title="Log out"
      aria-label="Log out"
    >
      {!isLoading ? <LogoutIcon /> : <SpinnerMini />}
    </ButtonIcon>
  );
}
