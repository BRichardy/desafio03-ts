import { login } from "./login"

describe('login', () => {

    const mockEmail = 'nath@dio.bank'
    const mockPassword = '123456'

    it('Deve autenticar caso o email e a senha sejam válidos', async() => {
        const response = await login(mockEmail, mockPassword)
        expect(response).toBeTruthy()
    })

    it('Deve exibir um erro caso o email seja inválido', async() => {
        const response = await login('email@invalido.com', mockPassword)
        expect(response).toBeFalsy()
    })

    it('Deve rejeitar uma senha inválida', async() => {
        const response = await login(mockEmail, 'senha-invalida')
        expect(response).toBeFalsy()
    })
})