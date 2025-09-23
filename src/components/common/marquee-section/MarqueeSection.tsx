import logo1 from "../../../assets/svg/logo1.svg"
import logo2 from "../../../assets/svg/logo2.svg"
import logo3 from "../../../assets/svg/logo3.svg"
import logo4 from "../../../assets/svg/logo4.svg"
import logo5 from "../../../assets/svg/logo5.svg"
import logo6 from "../../../assets/svg/logo6.svg"

const logos = [logo1, logo2, logo3, logo4, logo5, logo6]

export const SupportersMarquee = () => {
  return (
    <section className="relative bg-white dark:bg-gray-800 px-[6.2%] py-[10vh]">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: 200%;
          animation: marquee 20s linear infinite;
        }
      `}</style>
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center mb-6">
          <p className="uppercase tracking-widest text-sm font-semibold text-gray-700 dark:text-white">Our Supporters</p>
          <span className="ml-4 flex-1 h-px bg-gray-200 dark:bg-white" />
        </div>
        <div className="overflow-hidden relative w-full">
          <div className="marquee-track">
            {logos.map((src, i) => (
              <img key={`first-${i}`} src={src} alt="" className="mx-12 h-10 w-auto object-contain flex-shrink-0" />
            ))}
            {logos.map((src, i) => (
              <img key={`second-${i}`} src={src} alt="" className="mx-12 h-10 w-auto object-contain flex-shrink-0" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
