import { useEffect } from 'react'
import { enhanceSiteMotion } from '../enhancements/siteMotion'
import '../styles/motion.css'

export function MotionEnhancer() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.app-shell')
    if (!root) return
    return enhanceSiteMotion(root)
  }, [])
  return null
}
