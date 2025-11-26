'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const hasConsent = localStorage.getItem('cookie-consent')
    if (!hasConsent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true')
    setIsVisible(false)
  }

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'false')
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {!isExpanded ? (
            <div className="bg-navy-800 border border-navy-700 rounded-lg shadow-2xl p-4 max-w-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-white">
                  Want this page to load faster next time?{' '}
                  <button
                    onClick={() => setIsExpanded(true)}
                    className="text-navy-400 hover:text-navy-300 text-[10px] underline transition-colors"
                  >
                    learn more
                  </button>
                </p>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={handleAccept}
                    className="w-8 h-8 flex items-center justify-center rounded bg-green-600 hover:bg-green-500 transition-colors"
                    aria-label="Accept"
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                  <button
                    onClick={handleDecline}
                    className="w-8 h-8 flex items-center justify-center rounded bg-red-600 hover:bg-red-500 transition-colors"
                    aria-label="Decline"
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-navy-800 border border-navy-700 rounded-lg shadow-2xl p-6 max-w-md">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white mb-2">About Cookies</h3>
                <p className="text-sm text-navy-200 mb-2">We don&apos;t track anything.</p>
                <p className="text-xs text-navy-300">
                  We only use local storage to remember your preference. No analytics, no tracking, no data collection.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAccept}
                  className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded font-medium transition-colors"
                >
                  Got it
                </button>
                <button
                  onClick={handleDecline}
                  className="flex-1 px-4 py-2 bg-navy-700 hover:bg-navy-600 text-white rounded font-medium transition-colors"
                >
                  No thanks
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
