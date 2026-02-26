import { useBank } from '@/context/BankContext'
import TransferForm from '@/components/TransferForm'
import { TransferRequest } from '@/types'

const TransferirPage = () => {
    const { accounts, performTransfer, } = useBank()

    // Function passed to TransferForm to process the transfer
    const handleSubmit = async (request: TransferRequest) => {
        const result = await performTransfer(request)
        return result
    }

    return (
        <div className="max-w-3xl mx-auto p-4">
            <h1 className="text-2xl font-semibold mb-6 text-black">Transferir</h1>
            <TransferForm
                accounts={accounts}
                onSubmit={handleSubmit}
            />
        </div>
    )
}

export default TransferirPage