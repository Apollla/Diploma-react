import whatWeDoBG from "../../../assets/jpeg/what-we-do.jpg";
import city from "../../../assets/png/build-cities.png";
import land from "../../../assets/png/protect-water.png";
import tree from "../../../assets/png/tree-plantation.png";
import water from "../../../assets/png/water-sustainability.png";
import animal from "../../../assets/png/animal-safety.png";
import bio from "../../../assets/png/biodiversity.png";



export const WhatWeDoPage = () => {

  return (
    <div>
      <section className="w-full bg-white dark:bg-gray-800">
  <div className="w-full px-[6.2%] max-w-[1440px] mx-auto py-[4%]">
    <div className="flex flex-row max-[820px]:flex-col items-center max-[820px]:items-start gap-[4.9%]">
      <div className="flex-1 max-w-[600px] w-full">
        <div className="flex items-center">
          <span className="hidden max-[820px]:hidden inline-block w-[4.9rem] h-[2px] bg-gray-700 dark:bg-white/20 mr-3" />
          <span className="inline-block">
            <span className="uppercase text-sm font-semibold tracking-wide text-gray-700 dark:text-white">
              What we do
            </span>
            <span className="block max-[820px]:block hidden h-[2px] bg-gray-700 dark:bg-white/20 mt-2 w-full" />
          </span>
        </div>

        <div className="ml-[calc(4.9rem+0.75rem)] max-[820px]:ml-0 mt-6">
          <h1 className="text-3xl max-[820px]:text-3xl text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            We are working <br className="hidden max-[820px]:hidden" /> worldwide.
          </h1>
          <p className="text-[#1D2130] dark:text-white text-base max-[820px]:text-base text-lg mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique. Duis cursus, mi quis viverra
            ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
          </p>
        </div>
      </div>

      <div className="flex-1 w-full mt-10 max-[820px]:mt-10 flex justify-end max-[820px]:justify-center">
        <img
          src={whatWeDoBG}
          alt="What we do"
          className="w-full max-w-[450px] h-auto rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  </div>
</section>

<section className="max-w-[1440px]">
<div className="bg-[#f5faf7] dark:bg-gray-800 px-[6.2%] py-[6.9%]">
  <div className="mx-auto max-w-[1440px]">
    <h2 className="text-3xl md:text-4xl font-bold text-[#111827] dark:text-white mb-12">
      What we do for the environment
    </h2>

    <div className="mx-auto max-w-[1280px] grid gap-y-12 gap-x-16 sm:grid-cols-2 lg:grid-cols-3 justify-items-start">
      <div className="flex max-w-[384px]">
        <img src={city} alt="" className="w-[28px] h-[28px] mr-5" />
        <div>
          <h3 className="font-semibold dark:text-white text-lg mb-2">Build healthy cities</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
        </div>
      </div>

      <div className="flex max-w-[384px]">
        <img src={land} alt="" className="w-[28px] h-[28px] mr-5" />
        <div>
          <h3 className="font-semibold text-lg dark:text-white mb-2">Protect land and water</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
        </div>
      </div>

      <div className="flex max-w-[384px]">
        <img src={tree} alt="" className="w-[28px] h-[28px] mr-5" />
        <div>
          <h3 className="font-semibold text-lg dark:text-white mb-2">Tree plantation</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
        </div>
      </div>

      <div className="flex max-w-[384px]">
        <img src={water} alt="" className="w-[28px] h-[28px] mr-5" />
        <div>
          <h3 className="font-semibold text-lg dark:text-white mb-2">Water sustainability</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
        </div>
      </div>

      <div className="flex max-w-[384px]">
        <img src={animal} alt="" className="w-[28px] h-[28px] mr-5" />
        <div>
          <h3 className="font-semibold text-lg dark:text-white mb-2">Animal safety</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
        </div>
      </div>

      <div className="flex max-w-[384px]">
        <img src={bio} alt="" className="w-[28px] h-[28px] mr-5" />
        <div>
          <h3 className="font-semibold text-lg dark:text-white mb-2">Biodiversity</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
        </div>
      </div>
    </div>
  </div>
  </div>
</section>
    </div>
  )
}