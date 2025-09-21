import { FOOTER_NAVIGATION } from "../../../constants/navigations"
import LogoWhite from "../../../assets/svg/logo-white.svg"

export const FooterView = () => {
  return (
    <footer className="bg-black text-white px-4 sm:px-6 md:px-8 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-start justify-between gap-10 xl:gap-16">
        <div className="flex-shrink-0 mb-6 xl:mb-0 flex justify-center xl:justify-start">
          <img src={LogoWhite} alt="LogoWhite" className="w-24 sm:w-28 md:w-32 h-auto" />
        </div>
        <div className="flex flex-row flex-wrap justify-center flex-1 gap-12 sm:gap-16 text-center xl:text-left [@media(max-width:400px)]:flex-col">
          <div>
            <h3 className="font-semibold mb-4">Our team</h3>
            <ul className="space-y-2">
              {FOOTER_NAVIGATION.ourTeam.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gray-400 transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">More</h3>
            <ul className="space-y-2">
              {FOOTER_NAVIGATION.more.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gray-400 transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <ul className="space-y-2">
              {FOOTER_NAVIGATION.connect.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="w-full xl:w-auto flex flex-col items-center xl:items-start">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center xl:text-left">Subscribe to get latest updates</h3>
          <form className="w-full max-w-md flex flex-col sm:flex-row items-center">
            <input type="email" placeholder="Your e-mail" className="flex-1 w-full px-4 py-3 mb-3 sm:mb-0 bg-transparent border border-white rounded-md sm:rounded-l-md sm:rounded-r-none placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-white" />
            <button type="submit" className="w-full sm:w-auto bg-white text-black px-6 py-3 rounded-md sm:rounded-l-none sm:rounded-r-md font-medium hover:bg-gray-200 transition">Subscribe</button>
          </form>
        </div>
      </div>
    </footer>
  )
}



