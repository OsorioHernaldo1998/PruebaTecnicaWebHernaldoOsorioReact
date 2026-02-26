import {
    User,
    Account,
    TransactionsResponse,
    TransferRequest,
    TransferResponse,
} from '@/types'

const API_BASE = 'http://localhost:5566'
const DEFAULT_USER_ID = '1'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const userService = {
    getUser: async (): Promise<User> => {
        await delay(300)
        const res = await fetch(`${API_BASE}/users/${DEFAULT_USER_ID}`)
        if (!res.ok) throw new Error('Error al obtener usuario')
        return res.json()
    },
}

export const accountService = {
    getAccount: async (id: string): Promise<Account> => {
        await delay(300)
        const res = await fetch(`${API_BASE}/accounts/${id}`)
        if (!res.ok) throw new Error('Error al obtener cuenta')
        return res.json()
    },

    getMultipleAccounts: async (ids: string[]): Promise<Account[]> => {
        const accounts = await Promise.all(ids.map((id) => {
            return accountService.getAccount(id)
        }))

        return accounts
    },
}

export const transactionService = {
    getTransactions: async (
        accountId: string,
        page = 1,
        size = 50,
    ): Promise<TransactionsResponse> => {
        await delay(500)
        const res = await fetch(
            `${API_BASE}/accounts/${accountId}/transactions?page=${page}&size=${size}`,
        )
        if (!res.ok) throw new Error('Error al obtener transacciones')
        return res.json()
    },
}

export const transferService = {
    transfer: async (request: TransferRequest): Promise<TransferResponse> => {
        await delay(800)
        const res = await fetch(`${API_BASE}/transactions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(request),
        })
        if (!res.ok) {
            const error = await res.json()
            throw new Error(error.title || 'Error al realizar transferencia')
        }
        return res.json()
    },
}