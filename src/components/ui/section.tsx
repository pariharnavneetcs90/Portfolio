"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionProps extends HTMLMotionProps<"section"> {
    children: React.ReactNode
    className?: string
    id?: string
    delay?: number
}

export function Section({ children, className, id, delay = 0, ...props }: SectionProps) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
            className={cn("py-16 md:py-24", className)}
            {...props}
        >
            {children}
        </motion.section>
    )
}
