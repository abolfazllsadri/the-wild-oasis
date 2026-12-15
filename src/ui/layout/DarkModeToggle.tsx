import { useDarkMode } from '@/context/DarkModeContext';
import ButtonIcon from '@/ui/primitives/ButtonIcon';
import {
  HiOutlineMoon as MoonIcon,
  HiOutlineSun as SunIcon,
} from 'react-icons/hi';

export default function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const label = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <ButtonIcon title={label} aria-label={label} onClick={toggleDarkMode}>
      {isDarkMode ? <SunIcon /> : <MoonIcon />}
    </ButtonIcon>
  );
}
