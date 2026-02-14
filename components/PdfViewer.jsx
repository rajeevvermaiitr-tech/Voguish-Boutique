// "use client";
// import { Document, Page, pdfjs } from "react-pdf";
// import { useState } from "react";

// // ✅ Use the worker from public folder (local)
// pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

// export default function PdfViewer({ file }) {
//   const [numPages, setNumPages] = useState(null);

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   // ✅ Early return if no file
//   if (!file) return <p>No file provided</p>;

//   return (
//     <div
//       style={{
//         backgroundColor: "lightgoldenrodyellow",
//         minHeight: "100vh",
//         color: "maroon",
//         fontFamily: "'Roboto', sans-serif",
//       }}
//       className="flex flex-col items-center p-4"
//     >
//       <Document
//         file={`/${file}`}
//         onLoadSuccess={onDocumentLoadSuccess}
//         onLoadError={(err) => console.error("PDF load error:", err)}
//       >
//         {Array.from(new Array(numPages), (_, index) => (
//           <Page key={`page_${index + 1}`} pageNumber={index + 1} />
//         ))}
//       </Document>
//      </div>
//   );
// }
// "use client";
// import { Document, Page, pdfjs } from "react-pdf";
// import { useState } from "react";

// // ✅ Use worker from public folder (place pdf.worker.min.mjs in /public)
// pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

// export default function PdfViewer({ file }) {
//   const [numPages, setNumPages] = useState(null);

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   if (!file) return <p>No file provided</p>;

//   return (
//     <div
//       style={{
//         backgroundColor: "#fdfdf5",
//         minHeight: "100vh",
//         color: "#2b2b2b",
//         fontFamily: "'Roboto', sans-serif",
//       }}
//       className="flex flex-col items-center"
//     >
//       {/* ✅ Header */}
//       <header className="w-full bg-maroon text-white py-3 text-center text-xl font-bold shadow-md">

//       </header>

//       {/* ✅ Body */}
//       <main className="flex-1 w-full max-w-4xl px-4 pl-150 py-4 flex flex-col items-center gap-6">

//         <Document
//           file={`/${file}`}
//           onLoadSuccess={onDocumentLoadSuccess}
//           onLoadError={(err) => console.error("PDF load error:", err)}
//         >
//           {Array.from(new Array(numPages), (_, index) => (
//             <div key={`page_wrapper_${index}`} className="mb-6 shadow-md border rounded-lg overflow-hidden">
//               <Page
//                 pageNumber={index + 1}
//                 renderTextLayer={false}   // ✅ Hide selectable text overlay for cleaner look
//                 renderAnnotationLayer={false} // ✅ Hide annotations (like links)
//               />
//               {/* ✅ Page footer inside body */}
//               <div className="text-center py-2 text-sm text-gray-600 bg-gray-100">
//                 Page {index + 1} of {numPages}
//               </div>
//             </div>
//           ))}
//         </Document>
//       </main>

//       {/* ✅ Footer */}
//       <footer className="w-full bg-gray-800 text-gray-200 py-4 text-center text-sm">
//         © {new Date().getFullYear()} My PDF Viewer
//       </footer>
//     </div>
//   );
// }
// "use client";
// import { pdfjs } from "react-pdf";
// import { useState, useEffect } from "react";

// pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

// export default function PdfToComponents({ file }) {
//   const [pages, setPages] = useState([]);

//   useEffect(() => {
//     const loadPdf = async () => {
//       try {
//         const loadingTask = pdfjs.getDocument(`/${file}`);
//         const pdf = await loadingTask.promise;

//         const extractedPages = [];

//         const isMobile = window.innerWidth < 768; // Tailwind's md breakpoint

//         for (let i = 1; i <= pdf.numPages; i++) {
//           const page = await pdf.getPage(i);

//           const viewport = page.getViewport({ scale: isMobile ? 1.08 : 2.5 });

//           const canvas = document.createElement("canvas");
//           const context = canvas.getContext("2d");
//           canvas.width = viewport.width;
//           canvas.height = viewport.height;

//           await page.render({ canvasContext: context, viewport }).promise;

//           const imageData = canvas.toDataURL("image/png");

//           extractedPages.push({
//             text: (await page.getTextContent()).items.map((item) => item.str),
//             image: imageData,
//           });
//         }

//         setPages(extractedPages);
//       } catch (error) {
//         console.error("Error loading PDF:", error);
//       }
//     };

//     loadPdf();
//   }, [file]);

//   return (
//     <div className="space-y-6">
//       {pages.map((page, idx) => (
//         <div
//           key={idx}
//           className="border rounded-lg shadow p-3 flex flex-col items-center ml-4 md:ml-0"
//         >
//           {/* ✅ Page Image */}
//           {page.image && (
//             <img
//               src={page.image}
//               alt={`Page ${idx + 1}`}
//               className="border rounded mb-3 max-w-full h-auto"
//             />
//           )}

//           {/* ✅ Page Text (Optional, remove if not needed) */}
          
//         </div>
//       ))}
//     </div>
//   );
// }

// "use client";
// import { pdfjs } from "react-pdf";
// import { useState, useEffect } from "react";
// import Image from "next/image";
// import final from "C:/Users/hp/Desktop/NextShop-main/public/logo.png"
// pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

// export default function PdfToComponents({ file }) {
//   const [pages, setPages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [timer, setTimer] = useState(0);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let timerInterval;

//     const loadPdf = async () => {
//       try {
//         setLoading(true);
//         setError("");
//         setPages([]);
//         setTimer(0);

//         // Start timer
//         timerInterval = setInterval(() => {
//           setTimer((prev) => prev + 1);
//         }, 1000);

//         const loadingTask = pdfjs.getDocument(`/${file}`);
//         const pdf = await loadingTask.promise;

//         const extractedPages = [];
//         const isMobile = window.innerWidth < 768; // Tailwind's md breakpoint

//         for (let i = 1; i <= pdf.numPages; i++) {
//           const page = await pdf.getPage(i);
//           // const viewport = page.getViewport({ scale: isMobile ? 1.08 : 2.5 });
//           const viewport = page.getViewport({ scale: 0.75 });

//           const canvas = document.createElement("canvas");
//           const context = canvas.getContext("2d");
//           canvas.width = viewport.width;
//           canvas.height = viewport.height;

//           await page.render({ canvasContext: context, viewport }).promise;

//           const imageData = canvas.toDataURL("image/png");

//           extractedPages.push({
//             text: (await page.getTextContent()).items.map((item) => item.str),
//             image: imageData,
//           });
//         }

//         setPages(extractedPages);
//       } catch (err) {
//         console.error("Error loading PDF:", err);
//         setError("⚠️ Unable to load the PDF file. Please check the file path.");
//       } finally {
//         setLoading(false);
//         clearInterval(timerInterval);
//       }
//     };

//     loadPdf();

//     return () => clearInterval(timerInterval);
//   }, [file]);

  // // 🌀 Show spinner + timer while loading
  // if (loading) {
  //   return (
  //     <div className="flex flex-col items-center justify-center min-h-screen text-gray-700">
  //       <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 mb-4"></div>
  //       <p className="text-lg font-medium">Loading PDF... {timer}s</p>
  //     </div>
  //   );
  // }


  // 🌀 Show custom image while loading  by RAJEEV
//   if (loading) {
//     return (
//       <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">
//         {/* 👇 Replace spinner with your own image */}
        
//           <Image
//                      src={final}
//                      width={250}
//                      height={300}
//                      alt="logo"
//                      className="w-48 h-auto rounded-md"
//           // src="C:/Users/hp/Desktop/NextShop-main/public/logo.png" // or /loader.png, adjust path as per your /public folder
//           // alt="Loading..."
//           className="w-20 h-20 mb-4 animate-pulse"
//         />
  
//         <p className="text-lg font-medium text-gray-700 text-center">
//            Loading PDF, please wait...
//         </p>
//       </div>
//     );
//   }


//   // ⚠️ Show error message if loading fails
//   if (error) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 text-red-700 p-6 rounded-xl shadow-md">
//         <p className="text-xl font-semibold mb-3">{error}</p>
//         <button
//           onClick={() => window.location.reload()}
//           className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   // ✅ Show rendered pages
//   return (
//     <div className="space-y-6">
//       {pages.map((page, idx) => (
//         <div
//           key={idx}
//           className="border rounded-lg shadow p-3 flex flex-col items-center ml-4 md:ml-0"
//         >
//           {page.image && (
//             <img
//               src={page.image}
//               alt={`Page ${idx + 1}`}
//               className="border rounded mb-3 max-w-full h-auto"
//             />
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }
