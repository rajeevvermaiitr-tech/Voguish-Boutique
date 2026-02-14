import React from "react";
import {
  // HeroBanner,
  // EventsBanner,
  // Newsletter,
  // FeaturesBanner,
   Product,
} from "../components";
// import { Navigation, A11y } from "swiper";
// import { Swiper, SwiperSlide } from "swiper/react";
import featured1 from "../src/assets/Featured1.png";
// import featured2 from "../src/assets/Featured2.png";
// import featured3 from "../src/assets/Featured3.png";
// import featured4 from "../src/assets/Featured4.png";
// import { Navbar } from "../components";







// import { Footermain } from "../components/Footer";
import Link from "next/link";
import Image from "next/image";
import Shop from "../src/assets/Shop.png"
// Import Swiper styles
// import "swiper/css";
import "swiper/css/navigation";
import { useRouter } from "next/router";
const Home = ({ products }) => {
  const router = useRouter();
  // ✅ Function to open PDF
  const openPDF = (e) => {
    e.preventDefault();
    // window.open("/sample.pdf", "_blank"); // change path if needed
   // window.open("/bill.pdf", "_blank");
     router.push("/test1"); 
  };
 
  // const openPDF1 = (e) => {
  //   e.preventDefault();
  //   router.push("/pdf-viewer?file=Blouse2.pdf");
  // };

  // const openPDF2 = (e) => {
  //   e.preventDefault();
  //   router.push("/pdf-viewer?file=Lengha.pdf");
  // };
  return (
    <>

   

  {/* <Navbar /> */}
  {/* <HeroBanner /> */}

   

        {/* <div className="products-outer-container **flex flex-col items-center**"> */}

  
    {/* The Image (Logo) */}
    <div className="header-left-side flex flex-col **items-center** space-y-16 mt-16"> 
  
<div className="flex justify-center">
  <div className="bg-[#6aa7d8] p-4 rounded-[2rem]">
    <div className="border-[8px] border-[#f3f1cd] rounded-[1.5rem] p-2">
      <Image
        src={Shop}
        width={350}
        height={250}
        alt="logo"
        className="rounded-md"
      />
    </div>
  </div>
</div>


<div className="subtitle **text-center**"> 

<p>     </p>
<br></br>  
<br></br> 
<p>ADDRESS</p>
<br></br>  

<p> Gali No. 5, Ram Nagar, Opp. Dr. Bhatia Clinic</p>
  <p>Roorkee – 247667 (Uttarakhand)</p>
  <p>Phone & Whatsapp: 9557084711, 9760065595 </p>
  <p>Facebook : </p>
  <p>Instagram : Voguish feshion hub</p>

<br></br>  
<br></br>  
<br></br>  
<p>THANKS FOR VISIT</p>
  
</div>
</div>

    
    </>
  );
};



export default Home;

