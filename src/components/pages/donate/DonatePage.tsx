import donateImg from "../../../assets/jpeg/donate.jpg";
import { useState } from "react";

const tabs = [
  { id: "overview", label: "Overview", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat." },
  { id: "impact", label: "Impact", content: "Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere." },
  { id: "benefits", label: "What You Get", content: "You will gain practical knowledge and actionable tips to help protect our planet and live more sustainably." },
];

export const DonatePage = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="max-w-[1440px] mx-auto">
   <section className="w-full bg-[#f5fbf7] dark:bg-gray-800">
  <div className="w-full px-[6.2%] pt-[5vh] pb-[9vh]">
    <div className="flex flex-row max-[820px]:flex-col items-center max-[820px]:items-start gap-[4.9%]">
      <div className="flex-1 max-w-[600px] w-full">
        <div className="flex items-center">
          <span className="hidden max-[820px]:hidden inline-block w-[4.9rem] h-[2px] bg-gray-700 dark:bg-white/20 mr-3" />
          <span className="inline-block">
            <span className="uppercase text-sm font-semibold tracking-wide text-gray-700 dark:text-white">
              Donate
            </span>
            <span className="block max-[820px]:block hidden h-[2px] bg-gray-700 dark:bg-white/20 mt-2 w-full" />
          </span>
        </div>
        <div className="ml-[calc(4.9rem+0.75rem)] max-[820px]:ml-0 mt-6">
          <h1 className="text-3xl max-[820px]:text-3xl text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            Making a donation for <br className="hidden max-[820px]:hidden" /> Nature.
          </h1>
          <p className="text-[#1D2130] dark:text-white text-base max-[820px]:text-base text-lg mb-8">
            When you donate, you’re supporting effective solutions to big
            environmental challenges—an investment in the future of our planet.
          </p>
          <button className="bg-green-500 hover:bg-green-600 dark:bg-green-700 dark:hover:bg-green-800 transition text-white px-6 py-3 rounded-md font-medium w-full max-w-[148px]">
            Donate now
          </button>
        </div>
      </div>

      <div className="flex-1 w-full mt-10 max-[820px]:mt-10 flex justify-end max-[820px]:justify-center">
        <img
          src={donateImg}
          alt="Donate"
          className="w-full max-w-[450px] h-auto rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  </div>
</section>

<section className="px-[6.2%] py-[8vh] bg-white dark:bg-gray-800">
  <div className="flex flex-col gap-8 md:flex-row md:gap-16">
    <div className="md:w-1/2">
      <h2 className="text-3xl font-bold mb-6 dark:text-white">
        How you can contribute to protect Earth
      </h2>
      <p className="text-[#1D2130] dark:text-white">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
        varius enim in eros elementum tristique. Duis cursus, mi quis
        viverra ornare, eros dolor interdum nulla, ut commodo diam libero
        vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem
        imperdiet. Nunc ut sem vitae risus tristique posuere.
      </p>
    </div>

    <div className="md:w-1/2 flex flex-col gap-4">
      <div className="flex flex-row gap-4 border-b border-gray-200 dark:border-white/20">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2 font-medium border-b-2 ${
              activeTab === tab.id
                ? "border-green-600 text-green-600 dark:border-green-400 dark:text-green-400"
                : "border-transparent text-[#1D2130] dark:text-white hover:text-green-600 dark:hover:text-green-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4 text-[#1D2130] dark:text-white">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  </div>
</section>

<section className="max-w-[1440px] mx-auto w-full px-[6.2%] bg-white dark:bg-gray-800">
  <div className="w-full h-[1px] bg-gray-200 dark:bg-white/20"></div>
  <div className="pt-[6.666%]">
    <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-8 md:gap-16">
      <h2 className="text-3xl font-bold md:w-1/3 dark:text-white">
        How we use your donation
      </h2>
      <div className="flex flex-col md:flex-row gap-8 md:gap-16 md:w-2/3">
        <p className="md:w-1/2 text-[#1D2130] dark:text-white">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique. Duis cursus, mi quis
          viverra ornare, eros dolor interdum nulla, ut commodo diam libero
          vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem
          imperdiet. Nunc ut sem vitae risus tristique posuere.
        </p>
        <p className="md:w-1/2 text-[#1D2130] dark:text-white">
          Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc
          ut sem vitae risus tristique posuere. Aenean faucibus nibh et justo
          cursus id rutrum lorem imperdiet.
        </p>
      </div>
    </div>
    <div className="pt-[6.666%]"></div>
  </div>
  <div className="w-full h-[1px] bg-gray-200 dark:bg-white/20"></div>
</section>
</div>
  );
};

