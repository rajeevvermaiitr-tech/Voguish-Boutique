// "use client";
// import React from "react";
// import Image from "next/image";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, A11y } from "swiper";

// // ✅ Import Swiper styles
// import "swiper/css";
// import "swiper/css/navigation";

// import featured1 from "../src/assets/Featured1.png";
// import featured2 from "../src/assets/Featured2.png";
// import featured3 from "../src/assets/Featured3.png";
// import featured4 from "../src/assets/Featured4.png";
// import featured5 from "../src/assets/saree.png";

// const FeaturedCarousel = () => {
//   const featuredImages = [featured1, featured2, featured3, featured4, featured5];

//   return (
//     <div className="products-outer-container py-12">
//       <div className="subtitle text-center mb-6">
//         <span className="text-sm uppercase tracking-wide">FEATURED</span>
//         {/* <h2 className="text-2xl font-bold">Check What We Have</h2> */}
//       </div>

//       <Swiper
//         breakpoints={{
//           300: {
//             slidesPerView: 1,
//             spaceBetween: 20,
//           },
//           1000: {
//             slidesPerView: 2,
//             spaceBetween: 20,
//           },
//           1260: {
//             slidesPerView: 3,
//             spaceBetween: 20,
//           },
//         }}
//         modules={[Navigation, A11y]}
//         spaceBetween={20}
//         slidesPerView={3}
//         navigation
//         className="products-container"
//       >
//         {featuredImages.map((src, i) => (
//           <SwiperSlide key={i}>
//             <div className="flex justify-center">
//               <Image
//                 src={src}
//                 width={200}
//                 height={200}
//                 alt={`featured-${i}`}
//                 className="object-contain rounded-lg shadow"
//               />
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default FeaturedCarousel;
