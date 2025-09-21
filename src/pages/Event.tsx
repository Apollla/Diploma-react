import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { EventPage } from "../components/pages/events/EventPage"


export const Event = () => {
  return(
    <div className='max-w-[1440px] mx-auto'>
    <HeaderController />
    <EventPage />
    <FooterController />
    </div>
  )
}