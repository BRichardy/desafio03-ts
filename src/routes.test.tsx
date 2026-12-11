import { ChakraProvider } from "@chakra-ui/react"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { AppContextProvider } from "./components/AppContext"
import MainRoutes from "./routes"
import { changeLocalStorage, StoredUser } from "./services/storage"

const user: StoredUser = {
    email: 'nath@dio.bank',
    name: 'Nathaly Souza',
    balance: 2000,
    id: '1'
}

const renderAt = (path: string) => render(
    <ChakraProvider>
        <AppContextProvider>
            <MemoryRouter initialEntries={[path]}>
                <MainRoutes />
            </MemoryRouter>
        </AppContextProvider>
    </ChakraProvider>
)

describe('rotas da aplicação', () => {
    beforeEach(() => localStorage.clear())

    it('mantém a usuária não autenticada na tela de login ao acessar informações da conta', () => {
        renderAt('/infoconta')
        expect(screen.getByRole('heading', { name: 'Faça o login' })).toBeInTheDocument()
    })

    it('exibe nome e email da usuária autenticada', () => {
        changeLocalStorage(user)
        renderAt('/infoconta')
        expect(screen.getByText('Nome: Nathaly Souza')).toBeInTheDocument()
        expect(screen.getByText('Email: nath@dio.bank')).toBeInTheDocument()
    })
})
