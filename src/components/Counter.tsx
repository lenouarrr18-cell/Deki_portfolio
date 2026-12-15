import { animate, useInView, useMotionValue, useTransform, motion } from 'motion/react'
import { useEffect, useRef } from 'react'

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const v = useMotionValue(0)
  const text = useTransform(v, (n) => `${Math.round(n)}${suffix}`)
  useEffect(() => {
    if (inView) animate(v, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1] })
  }, [inView, to, v])
  return <motion.span ref={ref}>{text}</motion.span>
}
