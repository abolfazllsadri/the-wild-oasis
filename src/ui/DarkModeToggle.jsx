import {
  HiOutlineSun as SunIcon,
  HiOutlineMoon as MoonIcon,
} from 'react-icons/hi';
import { useDarkMode } from '../context/DarkModeContext';
import ButtonIcon from './ButtonIcon';

function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <ButtonIcon onClick={toggleDarkMode}>
      {isDarkMode ? <SunIcon /> : <MoonIcon />}
    </ButtonIcon>
  );
}

export default DarkModeToggle;
