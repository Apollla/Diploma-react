import { FooterController } from "../components/common/footer/FooterController"
import { HeaderController } from "../components/common/header/HeaderController"
import { ErrorPage } from "../components/pages/error/ErrorPage"

export const Error = ()=>{
  return(
    <div>
    <HeaderController />
    <ErrorPage/>
    <FooterController />
    </div>
  )
}