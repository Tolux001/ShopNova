"use client"

import { useOnboardingStore } from "@/lib/onboarding-store"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { CreditCard, DollarSign } from "lucide-react"

const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh" },
  { code: "GHS", name: "Ghanaian Cedi", symbol: "₵" },
] as const

export function PaymentsStep() {
  const { data, setField } = useOnboardingStore()

  const toggleCurrency = (code: string) => {
    setField(
      "currencies",
      data.currencies.includes(code)
        ? data.currencies.filter((c) => c !== code)
        : [...data.currencies, code],
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <Card>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-1">
            <CreditCard className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Payment Currencies</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            What currencies do you receive payment in? Select all that apply.
          </p>

          <div className="grid md:grid-cols-3 gap-3">
            {CURRENCIES.map((currency) => {
              const isSelected = data.currencies.includes(currency.code)
              return (
                <button
                  key={currency.code}
                  type="button"
                  onClick={() => toggleCurrency(currency.code)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-sm transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/25"
                      : "bg-background text-muted-foreground border-border hover:border-border/50 hover:bg-accent/50"
                  }`}
                >
                  <DollarSign className="w-4 h-4 opacity-60" />
                  <span className="font-medium">{currency.code}</span>
                  <span className="text-xs opacity-70">{currency.symbol}</span>
                </button>
              )
            })}
          </div>

          {data.currencies.length > 0 && (
            <div className="mt-4 p-3 rounded-lg bg-accent/50 border border-accent/20">
              <div className="flex items-center gap-2 text-xs font-medium text-accent-foreground">
                <DollarSign className="w-3 h-3" />
                Selected:{" "}
                {data.currencies.map((c) => c).join(", ")}
              </div>
            </div>
          )}

          <p className="text-xs text-muted-foreground mt-4">
            Select at least one currency to set up your store's payment options
          </p>
        </div>
      </Card>
    </motion.div>
  )
}
