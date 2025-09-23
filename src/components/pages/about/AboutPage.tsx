
import { useEffect, useState } from "react";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import award1 from "../../../assets/png/ngo-award.png";
import award2 from "../../../assets/png/global-award.png";
import award3 from "../../../assets/png/foresto-award.png";
import award4 from "../../../assets/png/earth-saver-award.png";
import groupImg from "../../../assets/jpeg/about-how-we-raise.jpg";
import teamImg from "../../../assets/jpeg/about-video.jpg";
import { SupportersMarquee } from "../../common/marquee-section/MarqueeSection";

type TeamMember = {
  id: number;
  avatar: string;
  name: string;
  occupation: string;
  fb: string;
  tw: string;
  in: string;
};

const API_URL = "https://684db35d65ed08713916e61d.mockapi.io/team";

export const AboutPage = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setTeam(data);
      } catch (error) {
        console.error("Error fetching team:", error);
      } finally{
        setLoading(false);
      }
    };
    fetchTeam()
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div>
     <div className="relative">
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-0 left-0 w-full h-1/2 bg-white dark:bg-gray-800" />
    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#e9f7ec] dark:bg-gray-700" />
  </div>

  <section className="w-full px-[6.2%] max-w-[1440px] mx-auto">
    <div className="w-full max-w-[1184px] flex flex-col md:flex-row items-start gap-8 py-[6%]">
      <div className="flex-1">
        <div className="flex flex-col">
          <div className="flex items-center">
            <span className="hidden md:inline-block w-12 h-[2px] bg-gray-700 dark:bg-gray-300 mr-3" />
            <span className="inline-block">
              <span className="uppercase tracking-widest text-sm font-semibold text-gray-700 dark:text-gray-300">
                Know About Us
              </span>
              <span className="block md:hidden h-[2px] bg-gray-700 dark:bg-gray-300 mt-2 w-full" />
            </span>
          </div>
          <h2 className="mt-6 md:ml-[3.75rem] font-extrabold text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-gray-900 dark:text-white">
            We are a nonprofit team
            working worldwide
          </h2>
        </div>
      </div>

      <div className="flex-1 text-gray-700 dark:text-gray-300 md:pt-6">
        <p className="font-semibold">
          Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet.
          Nunc ut sem vitae risus tristique posuere.
        </p>
        <p className="mt-4 text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Suspendisse varius enim elementum tristique.
        </p>
      </div>
    </div>
  </section>

  <div className="mx-auto max-w-[1280px] mt-12">
    <img
      src={teamImg}
      alt="Team"
      className="w-full h-auto rounded-xl object-cover"
    />
  </div>

  <section className="w-full px-[6%] max-w-[1440px] mx-auto">
    <div className="mx-auto max-w-[1088px] grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 pb-[6%]">
      <div>
        <p className="uppercase tracking-wide text-sm font-medium text-gray-700 dark:text-gray-300">
          Our Mission
        </p>
        <h3 className="text-2xl font-bold mt-3 text-gray-900 dark:text-white">
          We make the world we save our own environment
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mt-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
        </p>
      </div>
      <div>
        <p className="uppercase tracking-wide text-sm font-medium text-gray-700 dark:text-gray-300">
          Our Vision
        </p>
        <h3 className="text-2xl font-bold mt-3 text-gray-900 dark:text-white">
          Plant more trees to make world air pollution free
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mt-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
        </p>
      </div>
    </div>
  </section>
</div>

<div className="mx-auto max-w-[1440px]">
<SupportersMarquee />
</div>

<section className="mx-auto max-w-[1440px] bg-white dark:bg-gray-800">
  <div className="px-[10%] py-[5vh] text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-[#111827] dark:text-white mb-12">Awards &amp; Recognitions</h2>
    <div className="mx-auto max-w-[1150px] grid grid-cols-4 gap-y-10 gap-x-[12%] [@media(max-width:1053px)]:grid-cols-2 [@media(max-width:440px)]:grid-cols-1">
      <div className="flex flex-col items-center max-w-[133px] mx-auto text-center">
        <img src={award1} alt="" className="w-[133px] max-w-[133px] mb-4" />
        <p className="font-semibold text-lg text-gray-900 dark:text-white">2021</p>
        <p className="font-medium text-gray-900 dark:text-gray-100">Best NGO Award</p>
        <p className="text-gray-600 dark:text-gray-300 text-sm">BERLIN, GERMANY</p>
      </div>
      <div className="flex flex-col items-center max-w-[133px] mx-auto text-center">
        <img src={award2} alt="" className="w-[133px] max-w-[133px] mb-4" />
        <p className="font-semibold text-lg text-gray-900 dark:text-white">2018</p>
        <p className="font-medium text-gray-900 dark:text-gray-100">Global Award</p>
        <p className="text-gray-600 dark:text-gray-300 text-sm">NEW YORK, USA</p>
      </div>
      <div className="flex flex-col items-center max-w-[133px] mx-auto text-center">
        <img src={award3} alt="" className="w-[133px] max-w-[133px] mb-4" />
        <p className="font-semibold text-lg text-gray-900 dark:text-white">2014</p>
        <p className="font-medium text-gray-900 dark:text-gray-100">Foresto Award</p>
        <p className="text-gray-600 dark:text-gray-300 text-sm">NEW DELHI, INDIA</p>
      </div>
      <div className="flex flex-col items-center max-w-[133px] mx-auto text-center">
        <img src={award4} alt="" className="w-[133px] max-w-[133px] mb-4" />
        <p className="font-semibold text-lg text-gray-900 dark:text-white">2010</p>
        <p className="font-medium text-gray-900 dark:text-gray-100">Earth Saver Award</p>
        <p className="text-gray-600 dark:text-gray-300 text-sm">VIENNA, AUSTRIA</p>
      </div>
    </div>
  </div>
</section>

<section className="mx-auto max-w-[1440px] bg-white dark:bg-gray-800">
  <div className="px-[6.9%] pb-[10vh] pt-[4vh]">
    <div className="mx-auto max-w-[1280px] bg-black rounded-lg text-white p-[4%]">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-[3.3vw]">
        <div className="w-full lg:flex-1 text-left">
          <p className="uppercase tracking-widest text-sm font-semibold mb-3">
            Our Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How we raised 34M
          </h2>
          <p className="text-gray-300 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Suspendisse varius enim in eros elementum tristique. Duis cursus,
            mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam
            libero vitae erat. Aenean faucibus nibh.
          </p>

          <div className="flex flex-wrap gap-x-10 gap-y-6 max-[460px]:flex-col max-[460px]:items-start">
            <div>
              <p className="text-2xl font-bold">34M+</p>
              <p className="text-gray-400 text-sm">Donation Received</p>
            </div>
            <div>
              <p className="text-2xl font-bold">400+</p>
              <p className="text-gray-400 text-sm">Volunteers</p>
            </div>
            <div>
              <p className="text-2xl font-bold">40K+</p>
              <p className="text-gray-400 text-sm">Trees planted</p>
            </div>
          </div>
        </div>

        <div className="mt-8 lg:mt-0 w-full lg:flex-1">
          <img
            src={groupImg}
            alt="Team"
            className="w-full h-auto max-w-[640px] lg:max-w-[640px] rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  </div>
</section>

<section className="max-w-[1440px] mx-auto">
    <div className="w-full flex justify-center px-[6.2%] pb-[10vh] pt-[4vh]">
  <div className="w-full max-w-[1280px] flex flex-col items-center">
    <h2 className="text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white">
      Meet our team
    </h2>
    <p className="text-gray-500 dark:text-gray-300 text-center max-w-[600px] mb-10">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
      varius enim in eros elementum tristique.
    </p>

    <div className="grid w-full justify-center gap-y-10 gap-x-[30px] sm:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] ">
      {team.map((member) => (
        <div
          key={member.id}
          className="relative flex flex-col items-center text-center w-full max-w-[290px] mx-auto rounded-xl overflow-hidden group bg-white dark:bg-gray-800"
        >
          <img
            src={member.avatar}
            alt={member.name}
            className="w-full h-[300px] object-cover object-center rounded-xl mb-4"
          />
          <h3 className="text-lg font-semibold relative z-20 text-gray-900 dark:text-white">
            {member.name}
          </h3>
          <p className="text-gray-500 dark:text-gray-300 text-sm mb-3 relative z-20">
            {member.occupation}
          </p>
          <div className="flex gap-4 mb-4 relative z-20">
            <a
              href={member.fb}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-200 hover:text-blue-600"
            >
              <Facebook size={18} />
            </a>
            <a
              href={member.tw}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-200 hover:text-sky-500"
            >
              <Twitter size={18} />
            </a>
            <a
              href={member.in}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-200 hover:text-blue-800"
            >
              <Linkedin size={18} />
            </a>
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-green-500/70 via-green-500/20 to-transparent blur-3xl" />
          </div>
        </div>
      ))}
    </div>
  </div>
  </div>
</section>
    </div>
  );
};

