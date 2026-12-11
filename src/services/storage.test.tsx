import { changeLocalStorage, clearLocalStorage, getAllLocalStorage, getStoredUser, StoredUser } from "./storage"

const user: StoredUser = {
    email: 'nath@dio.bank',
    name: 'Nathaly Souza',
    balance: 2000,
    id: '1'
}

describe('storage', () => {
    beforeEach(() => localStorage.clear())

    it('Deve retornar o objeto no localStorage com a chave diobank', () => {
        localStorage.setItem('diobank', JSON.stringify(user))
        expect(getAllLocalStorage()).toBe(JSON.stringify(user))
    })

    it('Deve recuperar os dados do usuário armazenados', () => {
        changeLocalStorage(user)
        expect(getStoredUser()).toEqual(user)
    })

    it('Deve remover os dados do usuário ao sair', () => {
        changeLocalStorage(user)
        clearLocalStorage()
        expect(getStoredUser()).toBeNull()
    })

    it('Deve retornar null quando os dados armazenados não forem JSON válido', () => {
        localStorage.setItem('diobank', '{invalid')
        expect(getStoredUser()).toBeNull()
    })
})