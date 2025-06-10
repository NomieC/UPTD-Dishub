//Hero imports
import HeroDefault from './Hero/Default'
import HeaderA from './Hero/HeaderA'
import HeaderB from './Hero/HeaderB'
import HeaderC from './Hero/HeaderC'

//Feature imports
import FeatureDefault from './Hero/Default'
import FeatureA from './Feature/FeatureA'
import FeatureB from './Feature/FeatureB'
import FeatureC from './Feature/FeatureC'

//Content imports
import ContentDefault from './Hero/Default'
import ContentA from './Content/ContentA'
import ContentB from './Content/ContentB'
import ContentC from './Content/ContentC'

export default function SectionRouter({ type, variant, content }) {
  if (type === 'Hero') {
    switch (variant) {
      case 'default Hero': return <HeroDefault content={content} />
      case 'Background Image': return <HeaderA content={content} />
      case 'Slider Background Image': return <HeaderB content={content} />
      case 'Blank': return <HeaderC content={content} />
      default: return null
    }
  }

  if (type === 'feature') {
    switch (variant) {
      case 'default Feature': return <FeatureDefault content={content} />
      case 'a': return <FeatureA content={content} />
      case 'b': return <FeatureB content={content} />
      case 'c': return <FeatureC content={content} />
      default: return null
    }
  }

  if (type === 'content') {
    switch (variant) {
      case 'default Content': return <ContentDefault content={content} />
      case 'Grid Content': return <ContentA content={content} />
      case 'b': return <ContentB content={content} />
      case 'c': return <ContentC content={content} />
      default: return null
    }
  }

  return null
}