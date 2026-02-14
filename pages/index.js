import React from "react";
import {
  // HeroBanner,
  // EventsBanner,
  // Newsletter,
  // FeaturesBanner,
   Product,
} from "../components";
// import { Navigation, A11y } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import featured1 from "../src/assets/Featured1.png";
import featured2 from "../src/assets/Featured2.png";
import featured3 from "../src/assets/Featured3.png";
import featured4 from "../src/assets/Featured4.png";
// import { Navbar } from "../components";
import { Footermain } from "../components/Footer";
import Link from "next/link";
import Image from "next/image";
// import shop from "../src/assets/shop.png";
 import final from "../src/assets/final.png"

// Import Swiper styles
import "swiper/css";
// import "swiper/css/navigation";
import { useRouter } from "next/router";
import Sidebar from "../components/sidebar";


  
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
  {/* ------------<div className="buttons-column flex flex-col items-center md:items-start mb-8 md:mb-0 md:w-5/12"> 
   <Footermain></Footermain>
  </div> */}
  {/* 2. RIGHT SECTION: Photo Carousel (Swiper) */}
  {/* The photo column sits parallel. We give it its own width (e.g., w-6/12) */}
  {/* <div className="photo-row md:w-6/12 flex justify-center md:justify-end"> 
    <Swiper
      // For a single photo, use slidesPerView: 1 universally
      breakpoints={{ 100: { slidesPerView: 1, spaceBetween: 10 } }}
      spaceBetween={10} 
      slidesPerView={1} 
      modules={[Navigation, A11y]}
      navigation
    >
      {products?.map((product) => (
        <SwiperSlide key={product._id}> */}
          {/* The Product component should contain your photo */}
          {/* <Product product={product} /> 
        </SwiperSlide> */}
      {/* ))}
    </Swiper>
</div> */}
{/* 2. Photo Carousel (Right Side) */}
{/* This container ensures the Swiper doesn't take up full width */}
    
        {/* <div className="products-outer-container">
        <div className="subtitle">  
        <h3> About us </h3>
        <p > In a world where style speaks louder than words, Voguish Fashion Studio stands as a celebration of elegance, creativity, and confidence. Founded with the vision of redefining women’s fashion, Voguish believes that every woman deserves to feel beautiful, empowered, and authentically herself. Our studio blends timeless craftsmanship with contemporary trends to create ensembles that not only enhance your appearance but also tell your unique story.
        </p>
        <p>From exquisite ethnic wear to chic modern silhouettes, every creation at Voguish Fashion Studio is thoughtfully designed and meticulously tailored. We take pride in offering bespoke designs, premium fabrics, and hand-finished details that embody sophistication and grace. Each stitch, cut, and embellishment is chosen with care to ensure the perfect balance between comfort and couture.
</p>
<p>At Voguish, fashion is not just about clothing—it’s an experience, a reflection of individuality and confidence. Whether you’re preparing for a grand celebration, a festive gathering, or a casual outing, our expert designers and stylists are dedicated to curating looks that resonate with your personal style.
</p>
<p>Step into Voguish Fashion Studio, where tradition meets trend, and every outfit becomes a statement of timeless beauty. Welcome to a space where fashion feels personal, purposeful, and passionately designed—because true elegance begins with you.
           </p>


 <h3>About the Designer & Team</h3>
 <p> Mrs. Priyanka Verma, the creative mind behind Voguish Fashion Studio, is a highly qualified fashion designer recognized for her exceptional sense of style and innovation. A recipient of several prestigious awards in fashion and design, she has also created exclusive ensembles for models featured in top fashion shows and couture events. With her artistic vision and refined craftsmanship, Mrs. Verma leads a talented team of stylists, tailors, and artisans dedicated to perfection. Together, they bring elegance, creativity, and individuality to every creation—making Voguish Fashion Studio a name synonymous with sophistication and timeless beauty.
 </p>
          <h3>Our New Arrivals</h3>
        </div>
        <Swiper
          breakpoints={{
            300: { slidesPerView: 1, spaceBetween: 100 },
            1000: { slidesPerView: 2, spaceBetween: 0 },
            1260: { slidesPerView: 3, spaceBetween: 0 },
          }}
          modules={[Navigation, A11y]}
          spaceBetween={0}
          slidesPerView={3}
          navigation
        >
          {products?.map((product) => (
            <SwiperSlide key={product._id}>
              <Product product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
 */}

      {/* ✅ Fixed Navigation Links */}

      {/* <div className="products-outer-container ">
      <Link
  href="/AboutUs"
  onClick={openPDF}
  className="blue-btn"
  // style={{ display: "inline-block", lineHeight: "1.5", textDecoration: "none" }}
>
  About Us
</Link>
</div>

<div className="products-outer-container ">
<Link
  href="/AboutUs"
  onClick={openPDF}
  className="blue-btn"
  // style={{ display: "inline-block", lineHeight: "1.5", textDecoration: "none" }}
>
  About Us
</Link>
</div>  

        {/* <div className="subtitle"> */}

{/* <div className="subtitle **text-center**"> */}



{/* <div className="subtitle text-center mt-[-1rem]"> */}
<div className="subtitle text-center" style={{ marginTop: "-3rem" }}>
{/* <p> हमारे विशेष डिज़ाइनों की बारीकी और कलात्मकता का अवलोकन नीचे दिए गए लिंक पर करें </p> */}
<p> Explore the finesse and artistry of our exclusive designs via the links below</p>
</div>
{/* <div className="subtitle text-center mt-[-1rem]">
<p>___________________________________________________________________________________________________________</p>
<p> Priyanka Verma, Gali No. 05,  Ram Nagar Roorkee </p>
<p> Gali No. 05, Opp. Dr. Bhatia Clinic, Ram Nagar Roorkee - 247667</p>
<p>  Phone - 9557084711, 9760065595</p>
</div> */}
{/* <div
  className="
    flex flex-col gap-4 items-center
    sm:flex-row sm:gap-6 sm:justify-center
  "
>
<Link

        href="/AboutUs"
        onClick={openPDF}
        className="blue-btn"
    >
        About Us
    </Link>
  <Link href="/Party Wear" onClick={openPDF1} className="blue-btn">
    Parties Wears
  </Link>

  <Link href="/Casual Wear" onClick={openPDF2} className="blue-btn">
    Daily Wears
  </Link>

  <Link href="/Bridal " onClick={openPDF3} className="blue-btn">
    Bridals creations
  </Link>

  </div> */}


  <div
  className="
    flex flex-col gap-4 items-center
    sm:flex-row sm:gap-6 sm:justify-center
  "
>

  {/* <a
    // href="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?usp=sf_link"
    href="https://docs.google.com/forms/d/1pRxEl14gp303A-2zRyD4UoFVcLO9TLluVobYlIp7vXk/edit"
    target="_blank"
    rel="noopener noreferrer"
    className="blue-btn"
  >
    Submit Your Query
  </a> */}


</div>



{/* <div className="products-outer-container header-left-side **items-center** "> */}
{/* <div className="products-outer-container header-left-side Allproducts-container">  */}
{/* <div className="products-outer-container buttons-row header-left-side Allproducts-container">  */}
{/* <div className="flex justify-center gap-2">  */}

{/*   
  <Link href="/Party Wear" onClick={openPDF1} className="blue-btn">
      Parties 
  </Link>

    <Link href="/Casual Wear" onClick={openPDF2} className="blue-btn">
    Daily Wears
  </Link> */}
{/* 
  <Link href="/Bridal " onClick={openPDF3} className="blue-btn">
    Creations for Bridals
  </Link> */}

  {/* <a
    // href="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?usp=sf_link"
    href="https://docs.google.com/forms/d/1pRxEl14gp303A-2zRyD4UoFVcLO9TLluVobYlIp7vXk/edit"
    target="_blank"
    rel="noopener noreferrer"
    className="blue-btn"
  >
    Submit Your Query
  </a> */}

 {/* </div> */}
 
{/* <div className="subtitle text-center mt-[-1rem]"> */}
{/* <p>___________________________________________________________________________________________________________</p>
<p> Priyanka Verma, Gali No. 05,  Ram Nagar Roorkee </p> */}
{/* <p> Gali No. 05, Opp. Dr. Bhatia Clinic, Ram Nagar Roorkee - 247667</p> */}
{/* <p> Mobile & Whatsapp </p> */}
{/* <p>  Phone - 9557084711, 9760065595</p>
</div>
         */}
        
 {/* <div>
        <Swiper
          breakpoints={{
            300: { slidesPerView: 1, spaceBetween: 100 },
            1000: { slidesPerView: 2, spaceBetween: 0 },
            1260: { slidesPerView: 3, spaceBetween: 0 },
          }}
          modules={[Navigation, A11y]}
          spaceBetween={0}
          slidesPerView={3}
          navigation
        >
          {products?.map((product) => (
            <SwiperSlide key={product._id}>
              <Product product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div> */}
        
{/* </div> */}

      
    </>
  );
};

// ✅ Mock data (instead of getServerSideProps for now)
// npm run 


export const getServerSideProps = async () => {
  const products = [
    {
      // _id: "1",
      // slug: { current: "featured-1" },
      // // image property is now just a placeholder string
      // image: featured1, 
      // category: "Casual Wear",
      href: "/AboutUs",
      pdf: "About Us.pdf",
    },
    {
      // _id: "2",
      // name: "Featured Product 2",
      // slug: { current: "featured-2" },
      // price: 100,
      // image: featured2,
      // category: "Designer Blouses",
      href: "/Kids",
      pdf: "Blouse2.pdf",
    },
    // ... rest of the products (remove image property, use imagePlaceholder)
    {
      // _id: "3",
      // name: "Featured Product 3",
      // slug: { current: "featured-3" },
      // price: 70,
      // image: featured3,
      // category: "Bridal Wear",
      href: "/Bridal",
      pdf: "Lengha.pdf",
    },
    {
      // _id: "4",
      // name: "Featured Product 4",
      // slug: { current: "featured-4" },
      // price: 90,
      // image: featured4,
      // category: "Evening Gowns",
      href: "/evening",
      pdf: "Evening.pdf",
    },
  ];

  return { props: { products } };
};

// Note: export default Home; should not be inside getServerSideProps
export default Home;