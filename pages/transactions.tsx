import TransactionHistory from '@/components/TransactionHistory'

const TransactionsPage = () => {
    return (
        <>
            <h1 className="text-black text-2xl font-semibold mb-6">Mis Transacciones</h1>

            <div className="mb-6 flex space-x-20 border-b border-gray-200 text-gray-500 text-sm font-semibold">
                <button className="text-green-600 border-b-2 border-green-600 pb-2 cursor-pointer">Movimientos</button>
                <button className="pb-2 cursor-pointer hover:text-gray-700">Estado</button>
                <button className="pb-2 cursor-pointer hover:text-gray-700">Detalle</button>
                <button className="pb-2 cursor-pointer hover:text-gray-700">Fondo no disponible</button>
            </div>

            <TransactionHistory />
        </>
    )
}

export default TransactionsPage