import React from 'react'
import { Transaction } from '@/types'
import { formatDate, formatCurrency } from '@/utils/helpers'

interface Props {
    transaction: Transaction
}

const TransactionItem: React.FC<Props> = ({ transaction }) => {
    const isCredit = transaction.transaction_type === 'Credit'
    return (
        <div className="flex justify-between bg-white px-4 py-2 rounded-md shadow-sm border border-gray-100">
            <div className="w-1/4 text-gray-700">{formatDate(transaction.transaction_date)}</div>
            <div className="w-2/4 text-gray-900">{transaction.description}</div>
            <div className={`w-1/4 text-right ${isCredit ? 'text-green-600' : 'text-red-600'}`}>
                {isCredit ? '+' : '-'}
                {formatCurrency(transaction.amount.value, transaction.amount.currency)}
            </div>
        </div>
    )
}

export default TransactionItem