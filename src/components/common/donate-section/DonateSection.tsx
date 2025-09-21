import ContributeImage from "../../../assets/jpeg/contribute-bg.jpg"
import { useState } from "react";
import { JoinController } from "../join/components/JoinController";

export const DonateSection =() =>{
  const [open, setOpen] = useState(false);

  return(
    <div className="mb-[6.25%] mt-[6.25%] ml-[6.2%] mr-[6.2%]">
          <div
            className="relative w-full bg-cover bg-center flex items-center justify-center rounded-lg "
            style={{ backgroundImage: `url(${ContributeImage})` }}
          >
            <div className="w-full h-full absolute top-0 left-0"></div>
            <div className="relative z-10 text-center px-4 py-20 md:py-32">
              <h2 className="text-white text-2xl md:text-4xl font-bold mb-6">
                You can contribute to make <br className="hidden md:block" /> the
                environment greener!
              </h2>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                   onClick={() => setOpen(true)}
                  className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 transition"
                >
                  Join as a volunteer
                </button>
                <button className="bg-white text-black px-6 py-3 rounded-md hover:bg-gray-100 transition">
                  Donate
                </button>
              </div>
            </div>
          </div>
    
          <JoinController isOpen={open} onClose={() => setOpen(false)} />
        </div>
  )
}