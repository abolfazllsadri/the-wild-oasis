import styled from 'styled-components';
import { useDarkMode } from '../context/DarkModeContext';
import { Link } from 'react-router-dom';

const StyledLogo = styled.div`
  text-align: center;
`;

const Img = styled.img`
  height: 9.6rem;
  width: auto;

  @media (max-width: 1000px) {
    height: 7.2rem;
  }

  @media (max-width: 768px) {
    height: 3.6rem;
  }
`;

function Logo() {
  const { isDarkMode } = useDarkMode();

  const src = isDarkMode ? '/logo-dark.png' : '/logo-light.png';

  return (
    <Link to="/">
      <StyledLogo>
        <Img src={src} alt="Logo" />
      </StyledLogo>
    </Link>
  );
}

export default Logo;
