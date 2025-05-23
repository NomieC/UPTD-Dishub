import HeaderA from './Header/HeaderA'
import HeaderB from './Header/HeaderB'
import HeaderC from './Header/HeaderC'
import React from 'react'

export default function HeaderSection({ variant, content }) {
  switch (variant) {
    case 'variant_a':
      return <HeaderA content={content} />
    case 'variant_b':
      return <HeaderB content={content} />
    case 'variant_c':
      return <HeaderC content={content} />
    default:
      return null
  }
}