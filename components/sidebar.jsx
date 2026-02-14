// "use client";

// import {
//   Home,
//   Package,
//   Package2,
//   ShoppingCart,
//   Users,
//   Menu,
//   X,
// } from "lucide-react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import React, { useEffect, useState } from "react";

// export default function Sidebar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();

//   // Auto-close sidebar on route change (mobile)
//   useEffect(() => {
//     setIsOpen(false);
//   }, [pathname]);

//   return (
//     <>
//       {/* Mobile Toggle Button */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 border rounded shadow-lg"
//       >
//         {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//       </button>

//       {/* Sidebar wrapper */}
//       <aside
//         className={`fixed md:static left-0 top-0 z-40 w-64 min-h-screen bg-gray-100 border-r shadow-xl transform transition-all duration-300
//         ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
//       >
//         {/* Logo */}
//         <div className="h-16 border-b flex items-center px-4 gap-2 font-semibold">
//           <Package2 className="h-6 w-6" />
//           <span>Kukreja Saree Center</span>
//         </div>

//         {/* Menu Items */}
//         <nav className="flex flex-col gap-2 p-4 text-sm font-medium">
//           <SidebarItem href="/dashboard" icon={<Home />} label="HOME" />
//           <SidebarItem href="/test" icon={<ShoppingCart />} label="Generate Invoice" />
//           <SidebarItem href="/product" icon={<Package />} label="Products" />
//           <SidebarItem href="/customermange" icon={<Users />} label="Customer Management" />
//           <SidebarItem href="/employee" icon={<Users />} label="Employee Management" />
//           <SidebarItem href="/PurchaseMangement" icon={<Users />} label="Purchase Management" />
//         </nav>
//       </aside>

//       {/* Overlay for mobile */}
//       {isOpen && (
//         <div
//           onClick={() => setIsOpen(false)}
//           className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-30"
//         />
//       )}
//     </>
//   );
// }

// // Reusable item
// function SidebarItem({ href, icon, label }) {
//   return (
//     <Link
//       href={href}
//       className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-200 transition"
//     >
//       <span className="h-4 w-4">{icon}</span>
//       {label}
//     </Link>
//   );
// }
