"use client"
import { motion, AnimatePresence } from "motion/react"
import IconDefault from "../icons/IconDefault"



interface Props{
    status: boolean
    onClick: () => void
    css: string
}

export default function ButtonMenu({ 
    status, 
    css, 
    onClick, 
}: Props) {
   
  return (
    <button 
        className={`cursor-pointer relative h-8 w-8 flex items-center justify-center ${css}`} 
        onClick={onClick}>
        <AnimatePresence mode="wait" initial={false}>
            {status ? (
            <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.2 }} >
                <IconDefault type={'close'} css="text-3xl" />
            </motion.div>
            ) : (
            <motion.div
                key="menu"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}>
                <IconDefault type="menu" css="text-2xl" />
            </motion.div>
            )}
        </AnimatePresence>
    </button>
  )
}
