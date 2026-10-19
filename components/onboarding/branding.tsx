"use client"

import { useBuilderStore } from "@/lib/builder-store"
import { useOnboardingStore } from "@/lib/onboarding-store"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Palette, Paintbrush } from "lucide-react"

const THEME_PRESETS = [
  { name: "Ocean Blue", primary: "#3b82f6", secondary: "#0ea5e9", accent: "#06b6d4" },
  { name: "Sunset", primary: "#f97316", secondary: "#ec4899", accent: "#f43f5e" },
  { name: "Forest", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "Purple Dream", primary: "#a855f7", secondary: "#d946ef", accent: "#ec4899" },
  { name: "Rose", primary: "#fb7185", secondary: "#ec4899", accent: "#f472b6" },
  { name: "Amber", primary: "#f59e0b", secondary: "#d97706", accent: "#fbbf24" },
] as const

export function BrandingStep() {
  const { data, setField } = useOnboardingStore()
  const { config, updateTheme } = useBuilderStore()

  const selectPreset = (theme: (typeof THEME_PRESETS)[number]) => {
    setField("themeColor", theme.primary)
    updateTheme({
      primary: theme.primary,
      secondary: theme.secondary,
      accent: theme.accent,
    })
  }

  const handleThemeColorChange = (value: string) => {
    setField("themeColor", value)
    updateTheme({
      ...config.theme,
      primary: value,
    })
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
            <Palette className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Brand Colors</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            What theme color do you like? This will be used across your store.
          </p>

          {/* Preset themes */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Choose a preset
            </p>
            <div className="grid md:grid-cols-3 gap-3">
              {THEME_PRESETS.map((theme, index) => {
                const isSelected = data.themeColor === theme.primary
                return (
                  <motion.div
                    key={theme.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      type="button"
                      onClick={() => selectPreset(theme)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? "ring-2 ring-primary ring-offset-1 bg-primary/10 border-primary shadow-sm shadow-primary/20"
                          : "border-border hover:border-border/50 hover:bg-accent/50"
                      }`}
                    >
                      <div className="flex gap-1.5 mb-2">
                        <div
                          className="w-6 h-6 rounded-md border border-white/50"
                          style={{ backgroundColor: theme.primary }}
                        />
                        <div
                          className="w-6 h-6 rounded-md border border-white/50"
                          style={{ backgroundColor: theme.secondary }}
                        />
                        <div
                          className="w-6 h-6 rounded-md border border-white/50"
                          style={{ backgroundColor: theme.accent }}
                        />
                      </div>
                      <p className="text-xs font-medium text-center leading-tight">
                        {theme.name}
                      </p>
                    </button>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Custom color */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Custom color
              </p>
              <p className="text-xs text-muted-foreground">
                Primary: {data.themeColor}
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="color"
                value={data.themeColor}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleThemeColorChange(e.target.value)
                }
                className="w-12 h-10 rounded cursor-pointer border-0 bg-transparent"
              />
              <Input
                type="text"
                value={data.themeColor}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleThemeColorChange(e.target.value)
                }
                className="flex-1 px-3 py-2 text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Pick your brand's primary color
            </p>
          </div>

          {/* Preview */}
          <div className="mt-6 flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
            <Paintbrush className="w-4 h-4 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-xs font-medium text-foreground">Live preview</p>
              <div
                className="h-2 w-full rounded-full mt-1"
                style={{ backgroundColor: data.themeColor }}
              />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
