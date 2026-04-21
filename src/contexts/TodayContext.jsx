import { createContext, useContext, useState } from 'react'

export const TodayContext = createContext(null)

export function TodayProvider({ children }) {
  const [todayHabits, setTodayHabits] = useState([])

  const completedCount = todayHabits.filter(h => h.done).length
  const totalCount = todayHabits.length
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <TodayContext.Provider value={{ todayHabits, setTodayHabits, completedCount, totalCount, percentage }}>
      {children}
    </TodayContext.Provider>
  )
}

export function useToday() {
  return useContext(TodayContext)
}