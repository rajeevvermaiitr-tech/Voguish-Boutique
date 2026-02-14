// import React from "react";

// const ExhibitFormModal = ({ open, onClose }) => {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-white px-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative">
        
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl"
//         >
//           ✕
//         </button>

//         <h3 className="text-2xl font-bold mb-6 text-gray-900">
//           Exhibit Application – RESSummit 2026
//         </h3>

//         <form
//           action="mailto:regis2026.cappres@gmail.com"
//           method="POST"
//           encType="text/plain"
//           className="space-y-4"
//         >
//           <input
//             name="Organization"
//             required
//             placeholder="Organization Name"
//             className="w-full rounded-lg border px-4 py-3"
//           />

//           <input
//             name="Contact Person"
//             required
//             placeholder="Contact Person"
//             className="w-full rounded-lg border px-4 py-3"
//           />

//           <input
//             name="Email"
//             type="email"
//             required
//             placeholder="Email Address"
//             className="w-full rounded-lg border px-4 py-3"
//           />

//           <input
//             name="Phone"
//             type="tel"
//             placeholder="Phone Number"
//             className="w-full rounded-lg border px-4 py-3"
//           />

//           <textarea
//             name="Exhibit Description"
//             rows={4}
//             placeholder="Brief description of solution / innovation"
//             className="w-full rounded-lg border px-4 py-3"
//           />

//           <button
//             type="submit"
//             className="w-full bg-teal-600 text-white font-semibold py-3 rounded-lg hover:opacity-90"
//           >
//             Submit Application
//           </button>
//         </form>

//         <div className="mt-6 text-sm text-gray-600">
//           <p>📞 Tel: 0120 232 8284</p>
//           <p>📱 Mob: +91-1234567890</p>
//           <p>✉ Email: regis2026.cappres@gmail.com</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExhibitFormModal;
