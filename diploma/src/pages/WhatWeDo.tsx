import { DonateSection } from "../components/common/donate-section/DonateSection"
import { EventSection } from "../components/common/event-section/EventSection"
import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { NewsSection } from "../components/common/news-section/NewsSection"
import { WhatWeDoPage } from "../components/pages/what-we-do/WhatWeDoPage"

export const WhatWeDo = () => {
  return (
    <div className='dark:bg-gray-800 mx-auto'>
      <HeaderController />
      <WhatWeDoPage />
      <DonateSection />
      <NewsSection />
      <EventSection />
      <FooterController />
    </div>
  )
}