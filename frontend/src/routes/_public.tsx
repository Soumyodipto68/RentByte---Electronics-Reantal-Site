import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Footer } from '#/components/layout/Footer'
import { Navbar } from '#/components/layout/Navbar'

export const Route = createFileRoute('/_public')({
  component: PublicLayout,
})

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-subtle">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
