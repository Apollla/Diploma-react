import { DonateSection } from "../components/common/donate-section/DonateSection"
import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { DonatePage } from "../components/pages/donate/DonatePage"

export const Donate = () => {
  return (
    <div className='dark:bg-gray-800 mx-auto'>
      <HeaderController />
      <DonatePage />
      <DonateSection />
      <FooterController />
    </div>
  )
}