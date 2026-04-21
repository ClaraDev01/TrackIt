import { createContext, useContext, useState } from 'react'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const stored = localStorage.getItem('trackit_user')
  const [user, setUser] = useState(stored ? JSON.parse(stored) : null)

  function saveUser(userData) {
    localStorage.setItem('trackit_user', JSON.stringify(userData))
    setUser(userData)
  }

  function logout() {
    localStorage.removeItem('trackit_user')
    setUser(null)
  }

  return (
    <UserContext.Provider value={{ user, saveUser, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  return useContext(UserContext)
}