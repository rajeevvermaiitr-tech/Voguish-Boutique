// // "use client";
// // import React from "react";
// // import Image from "next/image";
// // import { CgShoppingCart } from "react-icons/cg";
// // import Link from "next/link";

// // import featured1 from "../src/assets/Featured1.png";
// // import featured2 from "../src/assets/Featured2.png";
// // import featured3 from "../src/assets/Featured3.png";
// // import featured4 from "../src/assets/Featured4.png";
// // import featured5 from "../src/assets/saree.png";

// // import Carousel from "../components/Carousel";

// // const HeroBanner = () => {
// //   const logos = [featured1, featured2, featured3, featured4, featured5];

// //   return (
// //     <header className="header py-12">
// //       <div className="header-center">
// //         <div className="header-content text-center">
// //           {/* Title */}
// //           <h1 className="text-4xl font-bold">Step Up Your Style with</h1>
// //           <h1 className="text-4xl font-bold text-pink-600">Voguish Boutique</h1>

// //           {/* Description */}
// //           <p className="mt-4 text-lg max-w-2xl mx-auto">
// //             Since 2019, Voguish Boutique has been a distinguished name in bespoke
// //             fashion, specializing in custom-crafted dresses for ladies and girls.
// //             Guided by a commitment to precision, quality, and timeless elegance, we
// //             create attire tailored to perfection for every occasion.
// //           </p>

          

                

// //           {/* CTA Button */}
// //           <Link href="/productsd">
// //             <button className="btn mt-6 flex items-center gap-2 px-6 py-3 bg-pink-600 text-white font-medium rounded-xl shadow-md hover:bg-pink-700 transition">
// //               <CgShoppingCart size={20} /> Shop Now
// //             </button>
// //           </Link>
// //         </div>
// //       </div>
// //     </header>
// //   );
// // };

// // export default HeroBanner;


// "use client";

// import React, { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import ExhibitFormModal from "./contact";

// const ApplyToExhibitButton = () => {
//   const pathname = usePathname();
//   const [openModal, setOpenModal] = useState(false);

//   useEffect(() => {
//     if (pathname === "/test") {
//       setOpenModal(true);
//     } else {
//       setOpenModal(false);
//     }
//   }, [pathname]);

//   return (
//     <ExhibitFormModal
//       open={openModal}
//       onClose={() => setOpenModal(false)}
//     />
//   );
// };

// export default ApplyToExhibitButton;
