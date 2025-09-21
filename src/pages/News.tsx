import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { NewsPage } from "../components/pages/news/NewsPage"

export const News = () => {
  return (
    <div className='max-w-[1440px] mx-auto'>
      <HeaderController />
      <NewsPage />
      <FooterController/>
    </div>
  )
}