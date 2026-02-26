import { useBank } from '@/context/BankContext'
import CardTarjet from '@/components/ui/cardTarjet'
import TransactionHistory from '@/components/TransactionHistory'
import Link from 'next/link'
import AccountCard from '@/components/AcountCard'

const DashboardPage = () => {
    const { accounts, transactions, isLoading, error, userName, selectedAccountId } = useBank()

    const selectedAccount = accounts.find(acc => acc.id === selectedAccountId) || null

    return (
        <div className="max-w-7xl mx-auto">
            <section className="mb-8">
                <h2 className="text-black text-lg font-semibold mb-4">Mis tarjetas</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {accounts.map((_, idx) => (
                        <CardTarjet
                            key={idx}
                            numero={['5325  ****  **** 9033', '5789  ****  **** 2847', '4809  ****  **** 2234'][idx % 3]}
                            nombre={userName}
                            fechaExpiracion={['06/22', '04/24', '09/24'][idx % 3]}
                            colorClass={['bg-green-700', 'bg-blue-900', 'bg-gray-800'][idx % 3]}
                        />
                    ))}
                </div>
            </section>

            <section className="mb-8">
                <h2 className="text-black text-lg font-semibold mb-4">Cuentas</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {accounts.map(account => (
                        <AccountCard key={account.id} account={account} />
                    ))}
                </div>
            </section>

            <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-black text-lg font-semibold">Transacciones recientes</h2>
                    <Link href="/mis-transacciones" className="text-green-600 hover:underline">
                        Ver todas
                    </Link>
                </div>

                {isLoading && <p>Cargando transacciones...</p>}
                {error && <p className="text-red-600">{error}</p>}
                {!isLoading && !error && transactions.length === 0 && <p>No hay transacciones</p>}

                {transactions && selectedAccount && (
                    <TransactionHistory />
                )}
            </section>
        </div>
    )
}

export default DashboardPage