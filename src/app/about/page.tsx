import AboutSectionFive from "@/components/About/AboutSectionFive";
import AboutSectionFour from "@/components/About/AboutSectionFour";
import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionSix from "@/components/About/AboutSectionSix";
import AboutSectionSeven from "@/components/About/AboutSectionSeven";
import AboutSectionThree from "@/components/About/AboutSectionThree";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import AboutSectionTwoss from "@/components/About/AboutSectionTwoss";
import AboutSectionTwos from "@/components/About/AboutSectionTwos";
import Breadcrumb from "@/components/Common/Breadcrumb";
import  useRef from "next";
import { Metadata } from "next";
import AboutSectionEight from "@/components/About/AboutSectionEight";
import AboutSectionNine from "@/components/About/AboutSectionNine";
import AboutSectionTwelve from "@/components/About/AboutSectionTwelve";
import AboutSectionTen from "@/components/About/AboutSectionTen";
import AboutSectionEleven from "@/components/About/AboutSectionEleven";
import AboutSectionThirtyn from "@/components/About/AboutSectionThirtyn";
import AboutSectionFourten from "@/components/About/AboutSectionFourten";
import AboutSectionFiften  from "@/components/About/AboutSectionFiften";
import AboutSection30 from "@/components/About/AboutSection30";
export const metadata: Metadata = {
 title: "ስለ እኛ | የኢትዮጵያ ኦርቶዶክስ ተዋህዶ ቲክቶከሮች ኮላጅ",
description: "ይህ የስለ እኛ ገፅ የኢትዮጵያ ኦርቶዶክስ ተዋህዶ ቲክቶከሮችን በተለያዩ መንገዶች እምነት፣ ባህል እና መንፈሳዊነትን በዘመናዊ መልኩ የሚያሳይ ፈጠራማ ኮላጅ ነው።"
  // other metadata


};

const AboutPage = () => {
  return (
    <>
    
     <br></br>
     <br></br>
      <Breadcrumb
        pageName="ትምህርቶች"
        description=""
      />

    
      <AboutSectionOne />

      <AboutSectionTwo  />
             <AboutSectionTwoss  />
       <AboutSectionTwos  />
      <AboutSectionThree    />
      <AboutSectionFour />
      <AboutSectionFive />
       <AboutSectionSix />
       <AboutSectionSeven />
       <AboutSectionEight />
     < AboutSectionTwelve />
         < AboutSectionTen />
      <AboutSectionNine />

     < AboutSectionEleven />
       < AboutSectionFourten/>
       < AboutSectionThirtyn/>
       <AboutSectionFiften/>
       <AboutSection30/>
       
        
    </>
  );
};

export default AboutPage;
