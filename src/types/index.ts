export interface User {
    full_name: string
    profile_photo: string
    products: Product[]
}

export interface Product {
    type: 'Account'
    id: string
}

export interface Account {
    id: string
    alias: string
    account_number: number
    balance: number
    currency: string
}

export interface Transaction {
    transaction_number: string
    description: string
    bank_description: string
    transaction_type: 'Credit' | 'Debit'
    amount: {
        currency: string
        value: number
    }
    origin: string
    destination: string
    transaction_date: string
}

export interface TransactionsResponse {
    page: number
    size: number
    next: number
    total_count: number
    items: Transaction[]
}

export interface TransferRequest {
    amount: {
        currency: string
        value: number
    }
    origin: string
    destination: string
    description?: string
}

export interface TransferResponse {
    transaction_number: string
    description: string
    bank_description: string
    transaction_type: 'Credit' | 'Debit'
    amount: {
        currency: string
        value: number
    }
    origin: string
    destination: string
    transaction_date: string
}

export interface DateRange {
    startDate: string
    endDate: string
}