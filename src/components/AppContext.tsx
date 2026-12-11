import { createContext, Dispatch, ReactNode, SetStateAction, useState } from "react"
import { getStoredUser, StoredUser } from "../services/storage"

interface IAppContext {
    user: StoredUser | null,
    isLoggedIn: boolean,
    setUser: Dispatch<SetStateAction<StoredUser | null>>
}
  
export const AppContext = createContext<IAppContext>({
    user: null,
    isLoggedIn: false,
    setUser: () => undefined
})
  
export const AppContextProvider = ({ children }: { children: ReactNode }) => {
    const [ user, setUser ] = useState<StoredUser | null>(getStoredUser)
    const isLoggedIn = user !== null
  
    return (
      <AppContext.Provider value={{ user, isLoggedIn, setUser }}>
        { children }
      </AppContext.Provider>
    )
}
