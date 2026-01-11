"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { useTheme } from "next-themes"

type SettingsContextType = {
    animationIntensity: "low" | "high"
    setAnimationIntensity: (intensity: "low" | "high") => void
    showParticles: boolean
    setShowParticles: (show: boolean) => void
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
    const [animationIntensity, setAnimationIntensity] = useState<"low" | "high">("high")
    const [showParticles, setShowParticles] = useState(true)

    return (
        <SettingsContext.Provider
            value={{
                animationIntensity,
                setAnimationIntensity,
                showParticles,
                setShowParticles,
            }}
        >
            {children}
        </SettingsContext.Provider>
    )
}

export function useSettings() {
    const context = useContext(SettingsContext)
    if (context === undefined) {
        throw new Error("useSettings must be used within a SettingsProvider")
    }
    return context
}
