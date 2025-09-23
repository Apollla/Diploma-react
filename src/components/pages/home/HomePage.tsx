import { Link } from "react-router-dom"
import JungleBg from "../../../assets/jpeg/bg-jungle.jpg"
import peopleImg from "../../../assets/jpeg/home-2section-people.jpg";
import dogImg from "../../../assets/jpeg/home-3section-dog.jpg";
import cityIcon from "../../../assets/png/tree-plantation.png";
import treeIcon from "../../../assets/png/tree-plantation.png";
import waterIcon from "../../../assets/png/tree-plantation.png";
import animalIcon from "../../../assets/png/tree-plantation.png";


export const HomePage = () => {
  
  return (
    <div className="dark:bg-gray-800">
<div className="relative w-full h-screen bg-cover bg-center max-h-[730px]" style={{ backgroundImage: `URL(${JungleBg})` }}>
  <div className="absolute inset-0" />
  <div className="relative z-10 max-w-[1440px] mx-auto h-full px-6 flex flex-col justify-center">
    <div className="max-w-[640px]">
      <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
        Save the environment <br /> today for a better <br /> tomorrow
      </h1>
      <div className="pt-8">
        <Link to="/what-we-do" className="px-7 py-3 rounded-lg bg-white text-black font-medium text-lg hover:bg-gray-200 transition">
          What we do
        </Link>
      </div>
    </div>
  </div>
  <div className="absolute bottom-0 left-0 w-full border-t border-white/40 py-4 px-6 flex justify-between text-white text-sm md:text-base">
    <p>23,800 trees planted</p>
    <p>5,840 donations collected</p>
  </div>
</div>

<div className="max-w-[1440px] mx-auto">
<section className="w-full px-[6.2%] py-[10vh]">
  <div
    className="
      flex
      flex-col
      max-[900px]:flex-col   /* при ширине <=900px столбик */
      min-[901px]:flex-row   /* при ширине >900px в строку */
      items-center
      min-[901px]:items-start
      gap-[6%]
    "
  >
    <div className="flex-1 max-w-[640px]">
      <div className="flex items-center">
        <span className="hidden min-[901px]:inline-block w-12 h-[2px] bg-gray-700 dark:bg-white/20 mr-3" />
        <span className="inline-block">
          <span className="uppercase tracking-widest text-sm font-semibold text-gray-700 dark:text-white">
            Know About Us
          </span>
          <span className="block max-[900px]:block min-[901px]:hidden h-[2px] bg-gray-700 dark:bg-white/20 mt-2 w-full" />
        </span>
      </div>

      <div className="min-[901px]:ml-[calc(3rem+0.75rem)] mt-6">
        <h2 className="font-bold text-gray-900 dark:text-white text-3xl md:text-5xl leading-tight mb-6">
          We help nature smile and
          <br className="hidden sm:inline" />
          survive everywhere
        </h2>

        <p className="text-[#1D2130] dark:text-white text-base md:text-lg leading-relaxed mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique.
        </p>
        <p className="text-[#1D2130] dark:text-white text-base md:text-lg leading-relaxed">
          Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut
          commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus
          id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
        </p>

        <button className="mt-6 bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-md text-base md:text-lg w-full max-w-[148px]">
          Learn more
        </button>
      </div>
    </div>

    <div className="flex-1 w-full mt-8 min-[901px]:mt-0 flex justify-center min-[901px]:justify-end">
      <img
        src={peopleImg}
        alt="Team walking in nature"
        className="
          w-full
          max-w-[450px]
          min-[901px]:max-w-none
          min-[901px]:h-[600px]
          h-auto
          rounded-xl
          object-cover
        "
      />
    </div>
  </div>
</section>

<section className="w-full bg-[#f4f8f4] dark:bg-gray-800 py-[10vh]">
  <div className="max-w-[1440px] mx-auto px-[6.2%]">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-[6%]">
      <div className="flex-1 max-w-[640px]">
        <div className="flex items-center">
          <span className="hidden md:inline-block w-12 h-[2px] bg-gray-700 dark:bg-white mr-3" />
          <span className="inline-block">
            <span className="uppercase tracking-widest text-sm font-semibold text-gray-700 dark:text-white">
              What We Do
            </span>
            <span className="block md:hidden h-[2px] bg-gray-700 dark:bg-white mt-2 w-full" />
          </span>
        </div>

        <div className="md:ml-[calc(3rem+0.75rem)] mt-6">
          <h2 className="font-bold text-gray-900 dark:text-white text-3xl md:text-5xl leading-tight mb-6">
            We care for earth, care for the coming birth
          </h2>

          <p className="mt-6 text-gray-600 dark:text-white text-[clamp(0.9rem,1.8vw,1rem)] leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique.
          </p>

          <div className="mt-8 border-l border-gray-300 dark:border-white/40 pl-6 space-y-8">
            <div className="flex items-start gap-4">
              <img src={cityIcon} alt="" className="w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-[clamp(1rem,2vw,1.125rem)]">
                  Build Healthy Cities
                </h3>
                <p className="mt-1 text-gray-600 dark:text-white text-[clamp(0.85rem,1.6vw,1rem)] leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <img src={treeIcon} alt="" className="w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-[clamp(1rem,2vw,1.125rem)]">
                  Tree Plantation
                </h3>
                <p className="mt-1 text-gray-600 dark:text-white text-[clamp(0.85rem,1.6vw,1rem)] leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <img src={waterIcon} alt="" className="w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-[clamp(1rem,2vw,1.125rem)]">
                  Protect Land and Water
                </h3>
                <p className="mt-1 text-gray-600 dark:text-white text-[clamp(0.85rem,1.6vw,1rem)] leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <img src={animalIcon} alt="" className="w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-[clamp(1rem,2vw,1.125rem)]">
                  Animal Safety
                </h3>
                <p className="mt-1 text-gray-600 dark:text-white text-[clamp(0.85rem,1.6vw,1rem)] leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full mt-8 md:mt-0 flex justify-center md:justify-end">
        <img
          src={dogImg}
          alt="Man with dog"
          className="w-full max-w-[420px] h-auto rounded-xl object-cover"
        />
      </div>
    </div>
  </div>
</section>
</div>
</div>
  )
}


