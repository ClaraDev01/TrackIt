import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { ThreeDots } from 'react-loader-spinner'
import { signUp } from '../services/api'
import logo from '../assets/logo.png'

export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [image, setImage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    signUp({ email, password, name, image })
      .then(() => navigate('/'))
      .catch(err => {
        alert('Erro ao cadastrar: ' + (err.response?.data?.message || 'tente novamente'))
        setLoading(false)
      })
  }

  return (
    <Container>
      <Logo src={logo} alt="TrackIt" />
      <Form onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={loading}
          required
        />
        <Input
          type="password"
          placeholder="senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={loading}
          required
        />
        <Input
          type="text"
          placeholder="nome"
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={loading}
          required
        />
        <Input
          type="url"
          placeholder="foto"
          value={image}
          onChange={e => setImage(e.target.value)}
          disabled={loading}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading
            ? <ThreeDots color="#fff" height={13} width={51} />
            : 'Cadastrar'}
        </Button>
      </Form>
      <StyledLink to="/">Já tem uma conta? Faça login!</StyledLink>
    </Container>
  )
}

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 36px;
  background: #fff;
`

const Logo = styled.img`
  width: 180px;
  margin-bottom: 32px;
`

const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const Input = styled.input`
  width: 100%;
  height: 45px;
  border: 1px solid #d5d5d5;
  border-radius: 5px;
  padding: 0 11px;
  font-size: 19.976px;
  color: #666;
  outline: none;

  &::placeholder {
    color: #dbdbdb;
  }

  &:disabled {
    background: #f2f2f2;
    opacity: 0.7;
  }
`

const Button = styled.button`
  width: 100%;
  height: 45px;
  background: #52b6ff;
  border: none;
  border-radius: 5px;
  font-size: 20.976px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

const StyledLink = styled(Link)`
  font-size: 13.976px;
  color: #52b6ff;
  margin-top: 24px;
  text-decoration: underline;
`