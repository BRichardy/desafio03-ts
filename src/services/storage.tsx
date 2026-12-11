import type { Account } from "../api"

export type StoredUser = Omit<Account, 'password'>

const STORAGE_KEY = 'diobank'

const isStoredUser = (value: unknown): value is StoredUser => {
    if (typeof value !== 'object' || value === null) {
        return false
    }

    const user = value as Record<string, unknown>
    return (
        typeof user.email === 'string' &&
        typeof user.name === 'string' &&
        typeof user.balance === 'number' &&
        typeof user.id === 'string'
    )
}

export const getAllLocalStorage = (): string | null  => {
    return localStorage.getItem(STORAGE_KEY)
}

export const getStoredUser = (): StoredUser | null => {
    const storedData = getAllLocalStorage()

    if (!storedData) {
        return null
    }

    try {
        const user: unknown = JSON.parse(storedData)
        return isStoredUser(user) ? user : null
    } catch {
        return null
    }
}

export const changeLocalStorage = (user: StoredUser): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const clearLocalStorage = (): void => {
    localStorage.removeItem(STORAGE_KEY)
}
