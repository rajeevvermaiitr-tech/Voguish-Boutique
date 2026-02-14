import React from "react";

import Image from "next/image";
// import shop from "../src/assets/shop.png";
 import final from "../src/assets/final.png"

// Import Swiper styles
import "swiper/css";
// import "swiper/css/navigation";
import { useRouter } from "next/router";


  
const Home = ({ products }) => {
  const router = useRouter();
  // ✅ Function to open PDF
  const openPDF = (e) => {
    e.preventDefault();
    // window.open("/sample.pdf", "_blank"); // change path if needed
   // window.open("/bill.pdf", "_blank");
     router.push("/about"); 
  };
 
  const openPDF1 = (e) => {
    e.preventDefault();
    router.push("/pdf-viewer?file=Lengha.pdf");
  };

  const openPDF2 = (e) => {
    e.preventDefault();
    router.push("/pdf-viewer?file=Casual.pdf");
  };
  const openPDF3 = (e) => {
    e.preventDefault();
    router.push("/pdf-viewer?file=Blouse.pdf");
  };
  return (
    <>

{/* <Sidebar/> */}

  {/* <Navbar /> */}
  {/* <HeroBanner /> */}

 
        <div className="products-outer-container **flex flex-col items-center**">

{/* Section 1: Headings and Text (The subtitle block) */}

<div className="subtitle **text-center**"> 
    <h2>VOGUISH BOUTIQUE </h2>
    <h4> Designer - Priyanka Verma </h4>
        <p> सुरुचिपूर्ण, पारंपरिक और बारीकी से तैयार — हमारी टीम हर टांके को नज़ाकत के एक सपने में बदल देती है।</p>
    <p> Chic, classic, and crafted — our team turns every stitch into a dream of elegance.</p>
</div>

{/* Section 2: Centered Button and Image */}
{/* Use a new container to wrap the button and image, and center them both. */}
<div className="header-left-side flex flex-col **items-center** space-y-8 mt-8"> 

    {/* The Button */}
    {/* <Link
        href="/AboutUs"
        onClick={openPDF}
        className="blue-btn"
    >
        About Us
    </Link> */}

    {/* The Image (Logo) */}
    <div className="logo flex justify-center">
      
        <Image
            src={final}
            width={250}
            height={300}
            alt="logo"
            // className="w-48 h-auto rounded-md"
            className="w-48 h-auto rounded-md mb-[-2rem]"
        />
    </div>
</div>


</div>
  


{/* <div className="subtitle text-center mt-[-1rem]"> */}
<div className="subtitle text-center" style={{ marginTop: "-3rem" }}>
{/* <p> हमारे विशेष डिज़ाइनों की बारीकी और कलात्मकता का अवलोकन नीचे दिए गए लिंक पर करें </p> */}
<p> Explore the finesse and artistry of our exclusive designs via the links below</p>
</div>

    </>
  );
};

// ✅ Mock data (instead of getServerSideProps for now)
// npm run 


export const getServerSideProps = async () => {
  const products = [
    {
      
      href: "/AboutUs",
      pdf: "About Us.pdf",
    },
    {
      href: "/Kids",
      pdf: "Blouse2.pdf",
    },
    // ... rest of the products (remove image property, use imagePlaceholder)
    {
      
      href: "/Bridal",
      pdf: "Lengha.pdf",
    },
    {
      
      href: "/evening",
      pdf: "Evening.pdf",
    },
  ];

  return { props: { products } };
};

// Note: export default Home; should not be inside getServerSideProps
export default Home;