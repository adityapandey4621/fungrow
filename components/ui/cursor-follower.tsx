"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect } from "react"
import { useSettings } from "@/contexts/settings-context"
import { cn } from "@/lib/utils"

export function CursorFollower() {
    const { animationIntensity } = useSettings()

    // Use springs for smooth movement
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const springConfig = { damping: 25, stiffness: 300 }

    // Main dot follows instantly/closely
    const cursorX = useSpring(mouseX, springConfig)
    const cursorY = useSpring(mouseY, springConfig)

    // Trailing larger circle
    const trailX = useSpring(mouseX, { damping: 30, stiffness: 200 })
    const trailY = useSpring(mouseY, { damping: 30, stiffness: 200 })

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }

        window.addEventListener("mousemove", moveCursor)
        return () => {
            window.removeEventListener("mousemove", moveCursor)
        }
    }, [mouseX, mouseY])

    if (animationIntensity === "low") return null

    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
            {/* Main Cursor Dot */}
            <motion.div
                className="absolute h-3 w-3 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />
            {/* Trailing Ring */}
            <motion.div
                className="absolute h-8 w-8 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-sm"
                style={{
                    x: trailX,
                    y: trailY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />
        </div>
    )
}
