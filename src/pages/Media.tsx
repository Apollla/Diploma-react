import { EventSection } from "../components/common/event-section/EventSection"
import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { NewsSection } from "../components/common/news-section/NewsSection"
import { MediaPage } from "../components/pages/media/MediaPage"

export const Media = () =>{
  return (
    <div className="dark:bg-gray-800 dark:text-white">
      <HeaderController />
      <MediaPage />
      <NewsSection />
      <EventSection />
      <FooterController />
    </div>
  )
}