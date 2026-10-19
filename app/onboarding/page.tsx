"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useOnboardingStore } from "@/lib/onboarding-store"
import { useBuilderStore } from "@/lib/builder-store"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"
import { BusinessDetailsStep } from "@/components/onboarding/business-details"
import { LocationStep } from "@/components/onboarding/location"
import { BusinessVolumeStep } from "@/components/onboarding/business-volume"
import { PaymentsStep } from "@/components/onboarding/payments"
import { BrandingStep } from "@/components/onboarding/branding"

const STEPS = [
  { id: "business", title: "Business Details", component: BusinessDetailsStep },
  { id: "location", title: "Location", component: LocationStep },
  { id: "volume", title: "Business Volume", component: BusinessVolumeStep },
  { id: "payments", title: "Payment Currencies", component: PaymentsStep },
  { id: "branding", title: "Brand Colors", component: BrandingStep },
]

export default function OnboardingPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const { setCompleted, data, reset } = useOnboardingStore()
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    )
  }

  if (!user) return null

  const isLastStep = currentStep === STEPS.length - 1
  const CurrentComponent = STEPS[currentStep].component

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeOnboarding()
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const completeOnboarding = async () => {
    setCompleted(true)
    router.push("/builder")
  }

  const progress = ((currentStep) / (STEPS.length - 1)) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/25">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Set up your store</h2>
                <p className="text-muted-foreground text-sm">
                  Answer a few questions about your business
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-border rounded-full h-2 mb-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-medium text-muted-foreground mb-8">
              <span>Step {currentStep + 1} of {STEPS.length}</span>
              <span>{STEPS[currentStep].title}</span>
            </div>
          </div>

          {/* Step content */}
          <Card className="p-8 md:p-12">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentComponent />
            </motion.div>
          </Card>

          {/* Navigation buttons */}
          <div className="flex gap-4 mt-10">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="gap-2 bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>
            <Button onClick={handleNext} className="ml-auto gap-2">
              {isLastStep ? "Finish Setup" : "Next"}
              {isLastStep ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* Completion notice */}
          {isLastStep && (
            <div className="mt-8 flex items-center gap-3 p-4 rounded-xl bg-primary/10 border border-primary/20">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <p className="text-sm text-primary-foreground">
                Almost done! Click Finish Setup to complete your onboarding and
                start building your store.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
