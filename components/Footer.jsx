"use client";

import React from "react";
import Link from "next/link";

const Footer = () => {
  

  return (
    <>
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md z-[999] py-4">
        <div className="flex flex-wrap gap-4 justify-center items-center max-w-6xl mx-auto">

          <Link href="/" className="blue-btn">
            Home
          </Link>

          <Link href="/about" className="blue-btn">
            About Us
          </Link>

          <Link href="/female" className="blue-btn">
            Creations
          </Link>

          <Link href="/test1" className="blue-btn">
           Contact
          </Link>

          {/* <button
            onClick={() =>
              window.open(
                "https://docs.google.com/forms/d/e/1FAIpQLSfOIyCAhpINKB7pDBv3-lCAj5wQT7aTcfz9l0jke1unoKtnvw/viewform?usp=dialog",
                "_blank",
                "noopener,noreferrer"
              )
            }
            className="blue-btn"
          >
            Query
          </button> */}

        </div>
      </footer>
    </>
  );
};

export default Footer;