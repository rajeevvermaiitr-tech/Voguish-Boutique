// "use client";
// import { motion } from "framer-motion";
// import Image from "next/image";

// // Import images from your src/assets folder
// import image1 from "../src/assets/image1.png";
// import image2 from "../src/assets/image2.png";
// import image3 from "../src/assets/image3.png";

// export default function About() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-white to-pink-50 text-gray-800 px-6 md:px-20 py-12">
//       {/* Title */}
//       <motion.h1
//         initial={{ opacity: 0, y: -40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="text-4xl md:text-5xl font-bold text-center mb-10 text-rose-700"
//       >
//         About Voguish Boutique
//       </motion.h1>

//       {/* About Section */}
//       <motion.section
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-4xl mx-auto mb-16 leading-relaxed text-justify"
        
//       >



        
//         <p>
//           In a world where style speaks louder than words, <b>Voguish Boutique</b> stands
//           as a symbol of elegance, creativity, and confidence—redefining women’s
//           fashion with a touch of timeless charm. By blending classic craftsmanship
//           with modern trends, we design ensembles that celebrate individuality and
//           empower every woman to embrace her true beauty. From luxurious ethnic wear to
//           sophisticated contemporary silhouettes, each creation reflects premium
//           quality, intricate detailing, and the perfect harmony of comfort and couture.
//           At Voguish, fashion goes beyond clothing—it’s a graceful expression of
//           personality and confidence. Ultimately, Voguish Boutique is where tradition
//           meets trend, and every outfit becomes a reflection of enduring beauty and
//           purpose.
//         </p>
//       </motion.section>

//       {/* Designer Section */}
//       <motion.section
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-4xl mx-auto mb-16 leading-relaxed text-justify"
//       >
//         <h2 className="text-3xl font-semibold text-rose-700 mb-4 text-center">
//           About the Designer & Her Team
//         </h2>
//         <p>
//           <b>Mrs. Priyanka Verma</b>, the visionary force behind Voguish Boutique, is a
//           distinguished fashion designer celebrated for her impeccable style and
//           innovative approach to design. Honored with several prestigious awards in the
//           world of fashion, she has crafted exclusive ensembles for top models gracing
//           renowned fashion shows and couture events. Guided by her artistic vision and
//           masterful craftsmanship, Mrs. Verma leads a skilled team of stylists,
//           tailors, and artisans who share her pursuit of perfection. Together, they
//           infuse every creation with elegance, creativity, and individuality—
//           establishing Voguish Boutique as a true emblem of sophistication and timeless
//           grace.
//         </p>
//       </motion.section>

//       {/* Gallery Section */}
//       <motion.section
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto"
//       >
//         <h2 className="text-3xl font-semibold text-rose-700 mb-8 text-center">
//           Our Creations & Studio Moments
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {[image1, image2, image3].map((img, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.05 }}
//               transition={{ duration: 0.3 }}
//               className="overflow-hidden rounded-2xl shadow-md"
//             >
//               <Image
//                 src={img}
//                 alt={`Voguish creation ${i + 1}`}
//                 className="w-full h-64 object-cover"
//               />
//             </motion.div>
//           ))}
//         </div>
//       </motion.section>
//     </div>
//   );
// }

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
// import shop from "../src/assets/shop.png";
import Final1 from "../src/assets/Final1.png"
import Featured1 from "../src/assets/Featured1.png"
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
     router.push("/about"); 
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

        <div className="header-left-side flex flex-col **items-center** space-y-16 mt-16"> 
        <div className="blue-btn1 text-2xl font-bold text-center">
        About Us
</div>

{/* Section 1: Headings and Text (The subtitle block) */}

<div className="subtitle1 ">
  
<p > Voguish Boutique embodies elegance and confidence, redefining women’s fashion with timeless charm. Blending classic craftsmanship and modern trends, we create outfits that celebrate individuality and empower women to express their true beauty. From luxurious ethnic wear to chic contemporary styles, each design reflects quality, detail, and the perfect balance of comfort and couture—where tradition meets trend with grace and purpose. </p>

</div>

<div className="blue-btn1 text-2xl font-bold text-center ">
About the Designer & Her Team
</div>

{/* Section 1: Headings and Text (The subtitle block) */}

<div className="subtitle1 *">
  
<p > Mrs. Priyanka Verma, the creative mind behind Voguish Boutique, is an acclaimed fashion designer known for her elegant style and innovative vision. A recipient of several top fashion awards, she has designed exclusive ensembles for leading models and couture events. With her skilled team of stylists and artisans, Mrs. Verma brings together artistry, precision, and individuality—making Voguish Boutique a true symbol of sophistication and timeless elegance.</p>

</div>

{/* Section 2: Centered Button and Image */}
{/* Use a new container to wrap the button and image, and center them both. */}



    {/* The Image (Logo) */}
    <div className="logo flex justify-center">
      
        <Image
            src={Final1}
            width={350}
            height={250}
            alt="logo"
            // className="w-48 h-auto rounded-md"
            className="w-48 h-auto rounded-md mb-[-2rem]"
        />
    </div>


    <div className="flex justify-center">
  <div className="bg-[#6aa7d8] p-4 rounded-[2rem]">
    <div className="border-[8px] border-[#f3f1cd] rounded-[1.5rem] p-2">
      <Image
        src={Featured1}
        width={350}
        height={250}
        alt="logo"
        className="rounded-md"
      />
    </div>
  </div>
</div>


{/* <div className="flex justify-center">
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
<p> Gali No. 5, Ram Nagar, Opp. Dr. Bhatia Clinic</p>
  <p>Roorkee – 247667 (Uttarakhand)</p>
  <p>Phone & Whatsapp: 9557084711, 9760065595 </p>
  <p>Facebook · Instagram:</p>

</div> */}





    {/* <div className="logo flex justify-center">
      
      <Image
          src={Featured1}
          width={350}
          height={250}
          alt="logo"
          // className="w-48 h-auto rounded-md"
          // className="w-48 h-auto rounded-md mb-[-2rem]"
          className="w-48 h-auto rounded-md mb-[-2rem] border-4 border-gray-300 shadow-lg p-3"
      />
  </div> */}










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


      
    </>
  );
};



export default Home;

