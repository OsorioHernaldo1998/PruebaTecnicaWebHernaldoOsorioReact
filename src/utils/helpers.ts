export const formatCurrency = (amount: number, currency = 'NIO') =>
    new Intl.NumberFormat('es-NI', { style: 'currency', currency }).format(amount)

export const formatDate = (dateString: string) =>
    new Intl.DateTimeFormat('es-NI', { year: 'numeric', month: 'short', day: 'numeric' }).format(
        new Date(dateString),
    )

export const getTodayDate = () => new Date().toISOString().split('T')[0]

export const getDateNDaysAgo = (days: number) => {
    const d = new Date()
    d.setDate(d.getDate() - days)
    return d.toISOString().split('T')[0]
}

export const validateTransfer = (
    amount: number,
    fromBalance: number,
    toAccountId: string,
    fromAccountId: string,
): { valid: boolean; error?: string } => {
    if (amount <= 0) return { valid: false, error: 'El monto debe ser mayor a 0' }
    if (amount > fromBalance) return { valid: false, error: 'Saldo insuficiente para la transferencia' }
    if (toAccountId === fromAccountId) return { valid: false, error: 'No puedes transferir a la misma cuenta' }
    return { valid: true }
}