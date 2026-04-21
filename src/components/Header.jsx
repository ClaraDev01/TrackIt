import styled from 'styled-components'
import { useUser } from '../contexts/UserContext'

export default function Header() {
  const { user } = useUser()

  return (
    <HeaderContainer>
      <Logo>TrackIt</Logo>
      <UserAvatar src={user?.image} alt={user?.name} />
    </HeaderContainer>
  )
}

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: #126ba5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
  z-index: 100;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.15);
`

const Logo = styled.h1`
  font-family: 'Playball', cursive;
  font-size: 38.982px;
  color: #fff;
`

const UserAvatar = styled.img`
  width: 51px;
  height: 51px;
  border-radius: 50%;
  object-fit: cover;
`