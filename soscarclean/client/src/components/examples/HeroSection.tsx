import HeroSection from '../HeroSection'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const queryClient = new QueryClient()

export default function HeroSectionExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen">
        <HeroSection />
      </div>
    </QueryClientProvider>
  )
}