import { api } from "../api"

export const login = async (email: string, password: string): Promise<boolean> => {
    const account = await api
    return email === account.email && password === account.password
}
