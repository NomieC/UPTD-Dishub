import React from 'react'
import HeaderSection from '@/Components/CMS/Header'

const Main_CMS = () => {
  const headerContent = {
    variant: 'variant_a',
    content: {
      title: 'Data to enrich your online business',
      subtitle:
        'Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.',
      backgroundImage: '/images/debug.jpg',
      topText: 'Announcing our next round of funding.',
      topLink: '#',
      primaryButtonText: 'Get started',
      primaryButtonUrl: '#start',
      secondaryButtonText: 'Learn more',
      secondaryButtonUrl: '#learn',
    },
  }

  return (
    <div>
      <HeaderSection
        variant={headerContent.variant}
        content={headerContent.content}
      />
    </div>
  )
}

export default Main_CMS