"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export const TypewriterEffect = ({
    words,
    className,
    cursorClassName,
}: {
    words: {
        text: string
        className?: string
    }[]
    className?: string
    cursorClassName?: string
}) => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0)
    const [currentText, setCurrentText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const word = words[currentWordIndex].text
        const typeSpeed = isDeleting ? 50 : 150

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setCurrentText(word.substring(0, currentText.length + 1))
                if (currentText.length === word.length) {
                    setTimeout(() => setIsDeleting(true), 1500)
                }
            } else {
                setCurrentText(word.substring(0, currentText.length - 1))
                if (currentText.length === 0) {
                    setIsDeleting(false)
                    setCurrentWordIndex((prev) => (prev + 1) % words.length)
                }
            }
        }, typeSpeed)

        return () => clearTimeout(timeout)
    }, [currentText, isDeleting, currentWordIndex, words])

    return (
        <div className={className}>
            <motion.div className="overflow-hidden pb-2">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                    {words.map((word, idx) => (
                        idx === currentWordIndex ? (
                            <span key={`word-${idx}`} className={word.className}>
                                {currentText}
                            </span>
                        ) : null
                    ))}
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                        className={cursorClassName}
                    >
                        |
                    </motion.span>
                </div>
            </motion.div>
        </div>
    )
}
