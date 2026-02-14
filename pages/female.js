import React from "react";
import { AllProducts } from "../components";

// Static data instead of backend API
const allFemaleProducts = [
  // {
  //   _id: "1",
  //   title: "Female Product 1",
  //   imageUrl: "https://res.cloudinary.com/dt47txw2e/image/upload/v1768842149/Gemini_Generated_Image_xs8rcixs8rcixs8r_somcyr.png",
  //   price: 1999,
  // },
  {
      _id: "2",
      title: "Female Product 1",
   imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842150/Gemini_Generated_Image_yrt3rbyrt3rbyrt3_rt4nrh.png",
   
      },
   {
    _id: "3",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842149/Gemini_Generated_Image_xs8rcixs8rcixs8r_somcyr.png",
   price: 1999,
    },
   {
    _id: "4",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842150/Gemini_Generated_Image_yang0yyang0yyang_gcn8ub.png",
   price: 1999,
    },
   {
    _id: "5",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842143/Gemini_Generated_Image_xps2tzxps2tzxps2_sdeq4o.png",
   price: 1999,
    },
   {
    _id: "6",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842143/Gemini_Generated_Image_wrdcb0wrdcb0wrdc_kx02gt.png",
   price: 1999,
    },
   {
    _id: "7",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842143/Gemini_Generated_Image_wirxwhwirxwhwirx_ilwkwg.png",
   price: 1999,
    },
   {
    _id: "8",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842142/Gemini_Generated_Image_w2qy8pw2qy8pw2qy_vjjsca.png",
   price: 1999,
  },
  {
    _id: "9",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842130/Gemini_Generated_Image_rgw3rsrgw3rsrgw3_yvittn.png",
     price: 1999,
  }, 
  {
    _id: "10",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842129/Gemini_Generated_Image_rayuiurayuiurayu_tujnke.png",
   price: 1999,
  },
   {
    _id: "11",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842120/Gemini_Generated_Image_ofih4uofih4uofih_g44bpu.png",
   price: 1999,
    },
   {
    _id: "12",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842115/Gemini_Generated_Image_n8a9tpn8a9tpn8a9_sinuog.png",
   price: 1999,
    },
   {
    _id: "13",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842114/Gemini_Generated_Image_m20v7mm20v7mm20v_o67xh8.png",
   price: 1999,
    },
   {
    _id: "14",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842108/Gemini_Generated_Image_lffc8glffc8glffc_zd8pdl.png",
   price: 1999,
    },
   {
    _id: "15",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842107/Gemini_Generated_Image_lbc9jwlbc9jwlbc9_p4hjss.png",
   price: 1999,
    },
   {
    _id: "16",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842107/Gemini_Generated_Image_lawuf8lawuf8lawu_zktxok.png",
   price: 1999,
    },
   {
    _id: "17",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842102/Gemini_Generated_Image_kkuec7kkuec7kkue_ipiggm.png",
   price: 1999,
    },
   {
    _id: "18",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842096/Gemini_Generated_Image_h04as1h04as1h04a_unxhpt.png",
   price: 1999,
    },
   {
    _id: "19",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842096/Gemini_Generated_Image_haz3wjhaz3wjhaz3_xxd0p7.png",
   price: 1999,
    },
   {
    _id: "20",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842091/Gemini_Generated_Image_gmskefgmskefgmsk_ehf9kp.png",
   price: 1999,
    },
   {
    _id: "21",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842090/Gemini_Generated_Image_g1eqfmg1eqfmg1eq_jtztqc.png",
   price: 1999,
    },
   {
    _id: "22",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842072/Gemini_Generated_Image_apmqpdapmqpdapmq_kyr4fe.png",
   price: 1999,
    },
   {
    _id: "23",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842068/Gemini_Generated_Image_a47zqba47zqba47z_e50yoq.png",
   price: 1999,
    },
   {
    _id: "24",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842057/Gemini_Generated_Image_7e8rj87e8rj87e8r_mtqgz4.png",
   price: 1999,
    },
   {
    _id: "25",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842058/Gemini_Generated_Image_7nn8ln7nn8ln7nn8_t4k0sl.png",
   price: 1999,
    },
   {
    _id: "26",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842057/Gemini_Generated_Image_4vvjx84vvjx84vvj_pmtzvr.png",
   price: 1999,
    },
   {
    _id: "27",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842055/Gemini_Generated_Image_4letpu4letpu4let_fvnudw.png",
   price: 1999,
    },
   {
    _id: "28",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842053/Gemini_Generated_Image_2pmk0b2pmk0b2pmk_gr11dz.png",
   price: 1999,
    },
   {
    _id: "29",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842046/7689b9bd7b62acef3fe35262dd25f8ea_z0gvq4.jpg",
   price: 1999,
    },
   {
    _id: "30",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842045/759dae7b9e9dfabe027197fdef7e31e5_jkyvyf.jpg",
   price: 1999,
  },
   {
    _id: "31",
    title: "Female Product 1", 
    imageUrl:"https://res.cloudinary.com/dt47txw2e/image/upload/v1768842045/48c9ac28-c790-4d2d-ae93-4ee267cf8498_agooax.jpg",
   price: 1999,
  },

];

const Female = () => {
  return (
    <div className="Allproducts-container">
      {allFemaleProducts.map((prod) => (
        <AllProducts key={prod._id} allproducts={prod} />
      ))}
    </div>
  );
};

export default Female;
