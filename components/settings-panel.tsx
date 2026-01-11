"use client"

import { Settings2, Moon, Sun, Monitor, Zap, Snowflake } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useSettings } from "@/contexts/settings-context"
import { motion } from "framer-motion"

export function SettingsPanel() {
    const { theme, setTheme } = useTheme()
    const { animationIntensity, setAnimationIntensity, showParticles, setShowParticles } = useSettings()

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <Popover>
                <PopoverTrigger asChild>
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Button size="icon" className="h-12 w-12 rounded-full shadow-xl bg-primary text-primary-foreground">
                            <Settings2 className="h-6 w-6" />
                            <span className="sr-only">Open settings</span>
                        </Button>
                    </motion.div>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-0 mr-6 mb-2 overflow-hidden border-border/50 bg-background/95 backdrop-blur-xl" align="end">
                    <div className="p-4 bg-muted/30 border-b border-border/50">
                        <h4 className="font-semibold leading-none flex items-center gap-2">
                            <Settings2 className="w-4 h-4" />
                            Display Settings
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">Customize your viewing experience</p>
                    </div>

                    <div className="grid gap-6 p-4">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                                    <Label htmlFor="theme-mode" className="font-medium">Dark Mode</Label>
                                </div>
                                <Switch
                                    id="theme-mode"
                                    checked={theme === "dark"}
                                    onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4" />
                                    <Label htmlFor="animation-mode" className="font-medium">High Intensity Animations</Label>
                                </div>
                                <Switch
                                    id="animation-mode"
                                    checked={animationIntensity === "high"}
                                    onCheckedChange={(checked) => setAnimationIntensity(checked ? "high" : "low")}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Snowflake className="w-4 h-4" />
                                    <Label htmlFor="particles-mode" className="font-medium">Floating Particles</Label>
                                </div>
                                <Switch
                                    id="particles-mode"
                                    checked={showParticles}
                                    onCheckedChange={setShowParticles}
                                />
                            </div>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    )
}
