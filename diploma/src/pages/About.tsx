
import { HeaderController } from '../components/common/header/HeaderController'
import { FooterController } from '../components/common/footer/FooterController'
import { AboutPage } from '../components/pages/about/AboutPage'
import { NewsSection } from '../components/common/news-section/NewsSection'
import { EventSection } from '../components/common/event-section/EventSection'

export const About = () => {
  return (
    <div className=' mx-auto dark:bg-gray-800 dark:text-white'>
      <HeaderController />
      <AboutPage />
      <NewsSection />
      <EventSection />
      <FooterController />
    </div>
  )
}
