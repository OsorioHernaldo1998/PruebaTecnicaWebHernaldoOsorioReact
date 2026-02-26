import React from 'react'
import { formatCurrency } from '@/utils/helpers'
import { Account } from '@/types'
import toast from 'react-hot-toast'

interface AccountCardProps {
    account: Account & { id: string }
}

const flagMap: Record<string, string> = {
    NIO: 'https://flagcdn.com/w40/ni.png',
    USD: 'https://flagcdn.com/w40/us.png',
}

const AccountCard: React.FC<AccountCardProps> = ({ account }) => {
    const { balance, currency, id } = account

    // Function to copy account number to clipboard
    const copyAccountNumber = () => {
        navigator.clipboard.writeText(id.toString())

        toast.success('Número de cuenta copiado', {
            icon: '📋',
            style: {
                background: '#2563eb',
                color: '#ffffff',
                fontWeight: '600',
                padding: '12px 16px',
                borderRadius: '8px',
            },
        })
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6 text-gray-900 relative">
            <div className="flex justify-between items-center mb-4">
                <div className="font-semibold text-sm capitalize">{currency} Cuenta</div>
                <img
                    src={flagMap[currency] || '/flags/default.png'} // currency flag
                    alt={`${currency} flag`}
                    className="w-6 h-6 rounded-full object-cover"
                />
            </div>

            {/* btn to copy account */}
            <div className="flex items-center space-x-2 mb-4">
                <span className="text-xs font-mono bg-green-100 text-green-700 px-2 py-0.5 rounded">
                    {id}
                </span>
                <button onClick={copyAccountNumber} aria-label="Copiar número de cuenta" className="text-green-600 hover:text-green-800">
                    <svg xmlns="http://www.w3.org/2000/svg" className=" cursor-pointer h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16h8M8 12h8m-8-4h8M3 20h7v-8H3v8z" />
                    </svg>
                </button>
            </div>

            <div className="text-lg font-semibold">
                {formatCurrency(balance, currency === 'NIO' ? 'NIO' : 'USD')}
            </div>
        </div>
    )
}

export default AccountCard