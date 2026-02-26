import type { AppProps } from 'next/app'
import { BankProvider } from '@/context/BankContext'
import Layout from '@/components/Layout'
import '@/styles/globals.css'
import { Toaster } from 'react-hot-toast'


export default function App({ Component, pageProps }: AppProps) {
    return (
        <BankProvider>
            <Layout>
                <Component {...pageProps} />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                    }}
                />
            </Layout>
        </BankProvider>
    )
}