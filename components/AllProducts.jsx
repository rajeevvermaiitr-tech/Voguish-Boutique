import React from "react";
import Link from "next/link";


const Allproducts = ({
  allproducts: { imageUrl, name, slug, tags, price,  _id },
}) => {
  const finalPrice = price * 10;

  return (
    <div>
      <Link href={`/product/${slug}`}>
        <div className="Allproduct-card">
          <img
            src={imageUrl}
            alt={name}
            width={250}
            height={270}
          />

          <p className="Allproduct-name">{name}</p>
          <p className="Allproduct-tags">{tags}</p>
          <p className="Allproduct-price">Item # {_id}</p>
        </div>
      </Link>
    </div>
  );
};

export default Allproducts;


