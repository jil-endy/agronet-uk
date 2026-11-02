"use client";
import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/lib/context/auth-context'
import { DataProvider } from '@/lib/context/data-context'
import { CartProvider } from '@/lib/context/cart-context'
import { CommandPalette } from '@/components/shared/command-palette'
import { CompareBar } from '@/components/shared/compare-bar'
import { ImageFallback } from '@/components/shared/image-fallback'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <AuthProvider>
          <DataProvider>
            <CartProvider>
              {children}
              <CommandPalette />
              <CompareBar />
              <ImageFallback />
              <Toaster richColors position="top-right" />
            </CartProvider>
          </DataProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
