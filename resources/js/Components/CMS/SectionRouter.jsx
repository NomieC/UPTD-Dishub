import HeaderA from './Header/HeaderA'
import HeaderB from './Header/HeaderB'
import HeaderC from './Header/HeaderC'

import FeatureA from './Feature/FeatureA'
import FeatureB from './Feature/FeatureB'
import FeatureC from './Feature/FeatureC'

import ContentA from './Content/ContentA'
import ContentB from './Content/ContentB'
import ContentC from './Content/ContentC'

export default function SectionRouter({ type, variant, content }) {
  if (type === 'header') {
    switch (variant) {
      case 'a': return <HeaderA content={content} />
      case 'b': return <HeaderB content={content} />
      case 'c': return <HeaderC content={content} />
      default: return null
    }
  }

  if (type === 'feature') {
    switch (variant) {
      case 'a': return <FeatureA content={content} />
      case 'b': return <FeatureB content={content} />
      case 'c': return <FeatureC content={content} />
      default: return null
    }
  }

  if (type === 'content') {
    switch (variant) {
      case 'a': return <ContentA content={content} />
      case 'b': return <ContentB content={content} />
      case 'c': return <ContentC content={content} />
      default: return null
    }
  }

  return null
}