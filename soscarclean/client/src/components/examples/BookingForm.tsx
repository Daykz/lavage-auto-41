import BookingForm from '../BookingForm'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"

const queryClient = new QueryClient()

export default function BookingFormExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="p-8 bg-background min-h-screen">
        <BookingForm />
        <Toaster />
      </div>
    </QueryClientProvider>
  )
}