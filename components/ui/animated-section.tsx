"use client"

import { motion, HTMLMotionProps } from "framer-motion"
import { useSettings } from "@/contexts/settings-context"
import { cn } from "@/lib/utils"

type AnimatedSectionProps = React.ComponentProps<typeof motion.div> & {
    children: React.ReactNode
    delay?: number
}

export function AnimatedSection({ children, className, delay = 0, ...props }: AnimatedSectionProps) {
    const { animationIntensity } = useSettings()

    if (animationIntensity === "low") {
        return (
            <div className={cn("py-10", className)} {...props}>
                {children}
            </div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: delay * 0.1, ease: "easeOut" }}
            className={cn(className)}
            {...props}
        >
            {children}
        </motion.div>
    )
}
