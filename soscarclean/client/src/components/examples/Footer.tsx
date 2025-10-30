import Footer from '../Footer'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const queryClient = new QueryClient()

export default function FooterExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background">
        <div className="flex-1 flex items-center justify-center p-8">
          <p className="text-muted-foreground">Footer component with contact info and quick actions</p>
        </div>
        <Footer />
      </div>
    </QueryClientProvider>
  )
}