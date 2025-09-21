
import { DonateSection } from '../components/common/donate-section/DonateSection'
import { EventSection } from '../components/common/event-section/EventSection'
import { FooterController } from '../components/common/footer/FooterController'
import { HeaderController } from '../components/common/header/HeaderController'
import { SupportersMarquee } from '../components/common/marquee-section/MarqueeSection'

import { NewsSection } from '../components/common/news-section/NewsSection'

import { HomePage } from '../components/pages/home/HomePage'

export const Home = () => {

  return (
    <div className='w-full min-h-screen dark:bg-gray-800 dark:text-white'>
      <div className='mx-auto'>
        <HeaderController />
        <HomePage />
        <SupportersMarquee />
        <DonateSection />
      <NewsSection/>
      <EventSection />
       <FooterController/>
      </div>
    </div>
  )
}
