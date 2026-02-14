// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';

// const Product = ({ product }) => {
//   return (
//     <div className="product-card">
//       <Link href={`/product/${product.slug.current}`}>
//         <Image 
//           src={product.image} 
//           alt={product.name} 
//           width={300} 
//           height={300} 
//           className="product-image"
//         />
//         <h3>{product.name}</h3>
//         <p>${product.price} {product.href}</p>
//       </Link>
//     </div>
//   );
// };

// export default Product;

// import React from "react";
// import Image from "next/image";
// import { useRouter } from "next/router";

// const Product = ({ product }) => {
//   const router = useRouter();

//   // ✅ Open the corresponding PDF file
//   const openPDF = (e) => {
//     e.preventDefault();
//     router.push(`/pdf-viewer?file=${product.pdf}`);
//   };

//   return (
//     <div className="product-card" style={{ textAlign: "center" }}>
//       <Image
//         src={product.image}
//         alt={product.name}
//         width={300}
//         height={300}
//         className="product-image"
//       />
      {/* <h3>{product.name}</h3>
      <p>₹{product.price}</p> */}

      {/* ✅ View More Button */}
      {/* <button
        onClick={openPDF}
        style={{
          marginTop: "10px",
          padding: "8px 16px",
          borderRadius: "6px",
          backgroundColor: "#222",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        View More
      </button> */}





// <button
//   onClick={openPDF}
//   style={{
//     marginTop: "10px",
//     padding: "10px 26px",
//     borderRadius: "50px",
//     background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
//     color: "#fff",
//     border: "2px solid transparent",
//     cursor: "pointer",
//     fontWeight: "600",
//     position: "relative",
//     overflow: "hidden",
//     letterSpacing: "1px",
//     transition: "all 0.3s ease",
//   }}
//   onMouseOver={(e) => {
//     e.target.style.border = "2px solid #00FFFF";
//     e.target.style.background = "linear-gradient(90deg, #00FFFF, #FF4E50)";
//   }}
//   onMouseOut={(e) => {
//     e.target.style.border = "2px solid transparent";
//     e.target.style.background = "linear-gradient(90deg, #0f2027, #203a43, #2c5364)";
//   }}
// >
//   View More
//   <span
//     style={{
//       position: "absolute",
//       right: "6px",
//       top: "50%",
//       transform: "translateY(-50%)",
//       width: "22px",
//       height: "22px",
//       borderRadius: "50%",
//       background: "linear-gradient(135deg, #00FFFF, #FF4E50)",
//       boxShadow: "0 0 10px rgba(0, 255, 255, 0.6)",
//       transition: "all 0.3s ease",
//     }}
//   ></span>
// </button>

//     </div>
//   );
// };

// export default Product;
