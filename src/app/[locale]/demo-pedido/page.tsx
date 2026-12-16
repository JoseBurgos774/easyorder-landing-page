'use client'

import DemoOrderForm from '@/components/demo-order/DemoOrderForm'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'

export default function DemoPedidoPage() {
  return (
    <>
      <Navbar />
      <main>
        <DemoOrderForm />
      </main>
      <Footer />
    </>
  )
}
