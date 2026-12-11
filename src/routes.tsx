import { useContext } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { AppContext } from "./components/AppContext"
import Conta from "./pages/Conta"
import ContaInfo from "./pages/ContaInfo"
import Home from "./pages/Home"

const MainRoutes = () => {
    const { isLoggedIn } = useContext(AppContext)

    return(
        <Routes>
            <Route path='/' element={isLoggedIn ? <Navigate to='/infoconta' replace /> : <Home />} />
            <Route path='/conta/:id' element={isLoggedIn ? <Conta /> : <Navigate to='/' replace />} />
            <Route path='/infoconta' element={isLoggedIn ? <ContaInfo /> : <Navigate to='/' replace />} />
            <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
    )
}

export default MainRoutes
