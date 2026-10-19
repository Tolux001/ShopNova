"use client"

import { useOnboardingStore } from "@/lib/onboarding-store"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ShoppingBag, Store } from "lucide-react"

const ORDER_RANGES = [
  { value: "1-10", label: "1 - 10 orders" },
  { value: "11-50", label: "11 - 50 orders" },
  { value: "51-100", label: "51 - 100 orders" },
  { value: "100+", label: "100+ orders" },
] as const

const STORE_COUNTS = [
  { value: "0", label: "Online only" },
  { value: "1-3", label: "1 - 3 stores" },
  { value: "4-10", label: "4 - 10 stores" },
  { value: "10+", label: "10+ stores" },
] as const

export function BusinessVolumeStep() {
  const { data, setField } = useOnboardingStore()

  const handleOrderSelect = (value: string) => setField("weeklyOrders", value)
  const handleStoreSelect = (value: string) => setField("physicalStores", value)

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
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Business Volume</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Help us understand your store's scale so we can recommend the right
            setup.
          </p>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                Weekly orders
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {ORDER_RANGES.map((range) => (
                  <button
                    key={range.value}
                    type="button"
                    onClick={() => handleOrderSelect(range.value)}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      data.weeklyOrders === range.value
                        ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/25"
                        : "bg-background text-muted-foreground border-border hover:border-border/50 hover:bg-accent/50"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Approximate number of orders per week
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Store className="w-4 h-4 text-muted-foreground" />
                Physical stores
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {STORE_COUNTS.map((store) => (
                  <button
                    key={store.value}
                    type="button"
                    onClick={() => handleStoreSelect(store.value)}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      data.physicalStores === store.value
                        ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/25"
                        : "bg-background text-muted-foreground border-border hover:border-border/50 hover:bg-accent/50"
                    }`}
                  >
                    {store.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                How many brick-and-mortar locations you operate
              </p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
