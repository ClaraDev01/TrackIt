import { useNavigate, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { useToday } from '../contexts/TodayContext'
import TodayIcon from '@mui/icons-material/WbSunny'
import HabitsIcon from '@mui/icons-material/FormatListBulleted'

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()
  const { percentage, totalCount } = useToday()

  return (
    <FooterContainer>
      <NavButton
        active={location.pathname === '/habitos'}
        onClick={() => navigate('/habitos')}
      >
        <HabitsIcon />
        <span>Hábitos</span>
      </NavButton>

      <NavButton
        active={location.pathname === '/hoje'}
        onClick={() => navigate('/hoje')}
      >
        <TodayIcon />
        <span>Hoje</span>
      </NavButton>
    </FooterContainer>
  )
}

const FooterContainer = styled.footer`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-around;
  z-index: 100;
  box-shadow: 0px -4px 4px rgba(0, 0, 0, 0.1);
`

const NavButton = styled.button`
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  color: ${props => props.active ? '#52b6ff' : '#b3b3b3'};
  font-family: 'Lexend Deca', sans-serif;
  font-size: 12px;

  svg {
    font-size: 26px;
  }
`