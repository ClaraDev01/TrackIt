import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { ThreeDots } from 'react-loader-spinner'
import { getHabits, createHabit, deleteHabit } from '../services/api'
import { useUser } from '../contexts/UserContext'
import Header from '../components/Header'
import Footer from '../components/Footer'

const DAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

export default function HabitsPage() {
  const { user } = useUser()
  const [habits, setHabits] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [habitName, setHabitName] = useState('')
  const [selectedDays, setSelectedDays] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadHabits()
  }, [])

  function loadHabits() {
    getHabits(user.token)
      .then(res => setHabits(res.data))
      .catch(() => alert('Erro ao carregar hábitos'))
  }

  function toggleDay(index) {
    if (selectedDays.includes(index)) {
      setSelectedDays(selectedDays.filter(d => d !== index))
    } else {
      setSelectedDays([...selectedDays, index])
    }
  }

  function handleSave() {
    if (!habitName.trim()) return alert('Digite o nome do hábito')
    if (selectedDays.length === 0) return alert('Selecione pelo menos um dia')
    setLoading(true)
    createHabit({ name: habitName, days: selectedDays }, user.token)
      .then(() => {
        setHabitName('')
        setSelectedDays([])
        setShowForm(false)
        loadHabits()
      })
      .catch(() => alert('Erro ao criar hábito'))
      .finally(() => setLoading(false))
  }

  function handleDelete(id) {
    if (!confirm('Deseja excluir este hábito?')) return
    deleteHabit(id, user.token)
      .then(loadHabits)
      .catch(() => alert('Erro ao excluir hábito'))
  }

  return (
    <>
      <Header />
      <Container>
        <TitleRow>
          <Title>Meus hábitos</Title>
          <AddButton onClick={() => setShowForm(!showForm)}>+</AddButton>
        </TitleRow>

        {showForm && (
          <Form>
            <Input
              type="text"
              placeholder="nome do hábito"
              value={habitName}
              onChange={e => setHabitName(e.target.value)}
              disabled={loading}
            />
            <DaysRow>
              {DAYS.map((day, index) => (
                <DayButton
                  key={index}
                  selected={selectedDays.includes(index)}
                  onClick={() => toggleDay(index)}
                  disabled={loading}
                  type="button"
                >
                  {day}
                </DayButton>
              ))}
            </DaysRow>
            <FormButtons>
              <CancelButton type="button" onClick={() => setShowForm(false)} disabled={loading}>
                Cancelar
              </CancelButton>
              <SaveButton type="button" onClick={handleSave} disabled={loading}>
                {loading
                  ? <ThreeDots color="#fff" height={13} width={51} />
                  : 'Salvar'}
              </SaveButton>
            </FormButtons>
          </Form>
        )}

        {habits.length === 0 ? (
          <EmptyText>
            Você não tem nenhum hábito cadastrado ainda. Adicione um hábito para começar a trackear!
          </EmptyText>
        ) : (
          habits.map(habit => (
            <HabitCard key={habit.id}>
              <HabitName>{habit.name}</HabitName>
              <HabitDays>
                {DAYS.map((day, index) => (
                  <HabitDay key={index} active={habit.days.includes(index)}>
                    {day}
                  </HabitDay>
                ))}
              </HabitDays>
              <DeleteButton onClick={() => handleDelete(habit.id)}>✕</DeleteButton>
            </HabitCard>
          ))
        )}
      </Container>
      <Footer />
    </>
  )
}

const Container = styled.div`
  padding: 98px 17px 110px;
  min-height: 100vh;
`

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`

const Title = styled.h2`
  font-size: 22.976px;
  color: #126ba5;
`

const AddButton = styled.button`
  width: 40px;
  height: 35px;
  background: #52b6ff;
  border: none;
  border-radius: 5px;
  color: #fff;
  font-size: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
`

const Form = styled.div`
  background: #fff;
  border-radius: 5px;
  padding: 18px;
  margin-bottom: 20px;
`

const Input = styled.input`
  width: 100%;
  height: 45px;
  border: 1px solid #d5d5d5;
  border-radius: 5px;
  padding: 0 11px;
  font-size: 19.976px;
  color: #666;
  margin-bottom: 8px;
  outline: none;

  &::placeholder {
    color: #dbdbdb;
  }

  &:disabled {
    background: #f2f2f2;
    opacity: 0.7;
  }
`

const DaysRow = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
`

const DayButton = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 5px;
  border: 1px solid ${props => props.selected ? '#cfcfcf' : '#d5d5d5'};
  background: ${props => props.selected ? '#cfcfcf' : '#fff'};
  color: ${props => props.selected ? '#fff' : '#dbdbdb'};
  font-size: 19.976px;
  font-family: 'Lexend Deca', sans-serif;
`

const FormButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`

const CancelButton = styled.button`
  background: none;
  border: none;
  color: #52b6ff;
  font-size: 15.976px;
  font-family: 'Lexend Deca', sans-serif;
`

const SaveButton = styled.button`
  width: 84px;
  height: 35px;
  background: #52b6ff;
  border: none;
  border-radius: 5px;
  color: #fff;
  font-size: 15.976px;
  font-family: 'Lexend Deca', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

const EmptyText = styled.p`
  font-size: 17.976px;
  color: #666;
  line-height: 22px;
`

const HabitCard = styled.div`
  background: #fff;
  border-radius: 5px;
  padding: 15px;
  margin-bottom: 10px;
  position: relative;
`

const HabitName = styled.p`
  font-size: 19.976px;
  color: #666;
  margin-bottom: 8px;
`

const HabitDays = styled.div`
  display: flex;
  gap: 4px;
`

const HabitDay = styled.div`
  width: 30px;
  height: 30px;
  border-radius: 5px;
  border: 1px solid ${props => props.active ? '#cfcfcf' : '#d5d5d5'};
  background: ${props => props.active ? '#cfcfcf' : '#fff'};
  color: ${props => props.active ? '#fff' : '#dbdbdb'};
  font-size: 19.976px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Lexend Deca', sans-serif;
`

const DeleteButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  color: #666;
  font-size: 15px;
`