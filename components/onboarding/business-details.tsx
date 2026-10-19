"use client"

import { useBuilderStore } from "@/lib/builder-store"
import { useOnboardingStore } from "@/lib/onboarding-store"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Building2, Barcode } from "lucide-react"

const BUSINESS_TYPES = [
  { value: "fashion", label: "Fashion & Apparel" },
  { value: "electronics", label: "Electronics & Gadgets" },
  { value: "home", label: "Home & Living" },
  { value: "beauty", label: "Beauty & Personal Care" },
  { value: "food", label: "Food & Beverages" },
  { value: "books", label: "Books & Stationery" },
  { value: "sports", label: "Sports & Outdoors" },
  { value: "other", label: "Other" },
] as const

export function BusinessDetailsStep() {
  const { data, setField } = useOnboardingStore()
  const { config, setConfig } = useBuilderStore()

  const handleBusinessType = (value: string) => {
    setField("businessType", value)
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
            <Building2 className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Business Details</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Tell us about your business so we can set up your store correctly.
          </p>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium">Business Name</label>
              <Input
                placeholder="e.g. Nova Boutique"
                value={data.businessName}
                onChange={(e) => {
                  setField("businessName", e.target.value)
                  setConfig({ ...config, appName: e.target.value })
                }}
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                This will be your store's public name
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">
                What do you do?
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {BUSINESS_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => handleBusinessType(type.value)}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      data.businessType === type.value
                        ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/25"
                        : "bg-background text-muted-foreground border-border hover:border-border/50 hover:bg-accent/50"
                    }`}
                  >
                    <Barcode className="w-3 h-3 mr-2 opacity-50" />
                    {type.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Select what best describes your business
              </p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
