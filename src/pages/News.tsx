import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { NewsPage } from "../components/pages/news/NewsPage"

export const News = () => {
  return (
    <div className='dark:bg-gray-800 mx-auto'>
      <HeaderController />
      <NewsPage />
      <FooterController/>
    </div>
  )
}