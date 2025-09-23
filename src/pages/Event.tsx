import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { EventPage } from "../components/pages/events/EventPage"


export const Event = () => {
  return(
    <div className='dark:bg-gray-800 mx-auto'>
    <HeaderController />
    <EventPage />
    <FooterController />
    </div>
  )
}