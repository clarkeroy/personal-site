'use client'

import { useState, useEffect } from 'react'

const SENTENCES = [
  'Be transformed by the renewing of your mind',
  'Make what you can',
  'In service to life',
]

// Ease-out delay: letters appear faster at first, slow down toward the end
function delayForIndex(index: number): number {
  const base = 28
  return Math.round(base * Math.pow(index + 1, 1.35))
}

export default function RotatingHeadline() {
  const [sentence, setSentence] = useState<string | null>(null)

  useEffect(() => {
    setSentence(SENTENCES[Math.floor(Math.random() * SENTENCES.length)])
  }, [])

  if (sentence === null) {
    return <h1 className="hero-headline" />
  }

  const words = sentence.split(' ')
  let charIndex = 0

  return (
    <h1 className="hero-headline">
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="hero-headline-word">
          {word.split('').map((char, i) => (
            <span
              key={i}
              className="hero-headline-letter"
              style={{ animationDelay: `${delayForIndex(charIndex++)}ms` }}
            >
              {char}
            </span>
          ))}
          {wordIndex < words.length - 1 ? (
            <span
              className="hero-headline-letter"
              style={{ animationDelay: `${delayForIndex(charIndex++)}ms` }}
            >
              {'\u00A0'}
            </span>
          ) : null}
        </span>
      ))}
    </h1>
  )
}
