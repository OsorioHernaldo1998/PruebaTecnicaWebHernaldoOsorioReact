import React from 'react'
import { Account } from '@/types'
import AccountCard from './AcountCard'

interface AccountsListProps {
    accounts: Account[]
    onSelectAccount: (id: string) => void
    selectedAccountId: string | null
}

const AccountsList: React.FC<AccountsListProps> = ({ accounts, onSelectAccount, selectedAccountId }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {accounts.map(account => (
                <div
                    key={account.account_number.toString()}
                    onClick={() => onSelectAccount(account.account_number.toString())}
                    className={`cursor-pointer ${selectedAccountId === account.account_number.toString() ? 'ring-2 ring-green-600' : ''
                        }`}
                >
                    <AccountCard account={account} />
                </div>
            ))}
        </div>
    )
}

export default AccountsList