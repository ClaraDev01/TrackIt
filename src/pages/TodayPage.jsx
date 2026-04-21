import { useState, useEffect } from 'react'
import styled from 'styled-components'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import { getTodayHabits, checkHabit, uncheckHabit } from '../services/api'
import { useUser } from '../contexts/UserContext'
import { useToday } from '../contexts/TodayContext'
import Header from '../components/Header'
import Footer from '../components/Footer'

dayjs.locale('pt-br')

export default function TodayPage() {
  const { user } = useUser()
  const { setTodayHabits, todayHabits, percentage } = useToday()

  function loadHabits() {
    getTodayHabits(user.token)
      .then(res => setTodayHabits(res.data))
      .catch(() => alert('Erro ao carregar hábitos de hoje'))
  }

  useEffect(() => {
    loadHabits()
  }, [])

  function handleToggle(habit) {
    const action = habit.done
      ? uncheckHabit(habit.id, user.token)
      : checkHabit(habit.id, user.token)

    action
      .then(() => loadHabits())
      .catch(() => alert('Erro ao atualizar hábito'))
  }

  const today = dayjs().format('dddd, DD/MM')

  return (
    <>
      <Header />
      <Container>
        <Title>{today.charAt(0).toUpperCase() + today.slice(1)}</Title>
        <Subtitle done={percentage > 0}>
          {percentage === 0
            ? 'Nenhum hábito concluído ainda'
            : `${percentage}% dos hábitos concluídos`}
        </Subtitle>

        {todayHabits.map(habit => (
          <HabitCard key={habit.id}>
            <HabitInfo>
              <HabitName>{habit.name}</HabitName>
              <Sequence>
                Sequência atual: <strong>{habit.currentSequence} dias</strong>
              </Sequence>
              <Sequence>
                Seu recorde: <strong style={{ color: habit.currentSequence > 0 && habit.currentSequence >= habit.highestSequence ? '#8fc549' : '#666' }}>
                  {habit.highestSequence} dias
                </strong>
              </Sequence>
            </HabitInfo>
            <CheckButton done={habit.done} onClick={() => handleToggle(habit)}>
              ✓
            </CheckButton>
          </HabitCard>
        ))}
      </Container>
      <Footer />
    </>
  )
}

const Container = styled.div`
  padding: 98px 17px 110px;
  min-height: 100vh;
`

const Title = styled.h2`
  font-size: 22.976px;
  color: #126ba5;
  margin-bottom: 4px;
`

const Subtitle = styled.p`
  font-size: 17.976px;
  color: ${props => props.done ? '#8fc549' : '#bababa'};
  margin-bottom: 20px;
`

const HabitCard = styled.div`
  background: #fff;
  border-radius: 5px;
  padding: 15px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const HabitInfo = styled.div`
  flex: 1;
`

const HabitName = styled.p`
  font-size: 19.976px;
  color: #666;
  margin-bottom: 6px;
`

const Sequence = styled.p`
  font-size: 12.976px;
  color: #666;
`

const CheckButton = styled.button`
  width: 69px;
  height: 69px;
  border-radius: 5px;
  border: none;
  background: ${props => props.done ? '#8fc549' : '#ebebeb'};
  color: #fff;
  font-size: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`