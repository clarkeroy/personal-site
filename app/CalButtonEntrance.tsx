'use client'

import { useEffect } from 'react'

const CAL_BUTTON_CLASS = 'cal-button-entrance'

function findAndTagCalButton() {
  const selectors = [
    '[data-cal-link]',
    '[data-cal-namespace]',
    'iframe[src*="cal.com"]',
    'button[title*="Schedule"]',
  ]
  for (const sel of selectors) {
    const el = document.querySelector(sel)
    if (el && !el.classList.contains(CAL_BUTTON_CLASS)) {
      const container = el.closest('[style*="position: fixed"]') || el.parentElement || el
      const target = container && container !== document.body ? container : el
      target.classList.add(CAL_BUTTON_CLASS)
      return true
    }
  }
  return false
}

export default function CalButtonEntrance() {
  useEffect(() => {
    if (findAndTagCalButton()) return
    const interval = setInterval(() => {
      if (findAndTagCalButton()) clearInterval(interval)
    }, 200)
    const timeout = setTimeout(() => clearInterval(interval), 10000)
    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [])

  return null
}
