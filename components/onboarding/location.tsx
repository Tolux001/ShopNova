"use client"

import { useOnboardingStore } from "@/lib/onboarding-store"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { MapPin, Globe } from "lucide-react"

export function LocationStep() {
  const { data, setField } = useOnboardingStore()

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
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Business Location</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Where is your business situated? This helps us localize your store
            experience.
          </p>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Globe className="w-4 h-4 text-muted-foreground" />
                Business location
              </div>
              <Input
                placeholder="e.g. New York, NY, USA"
                value={data.location}
                onChange={(e) => setField("location", e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                City, state/province, and country
              </p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
