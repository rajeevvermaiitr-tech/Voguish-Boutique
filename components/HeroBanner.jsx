 import React from 'react'
import Image from 'next/image'
import {CgShoppingCart} from 'react-icons/cg'
import featured1 from '../src/assets/Featured1.png';
import featured2 from '../src/assets/Featured2.png';
import featured3 from '../src/assets/Featured3.png';
import featured4 from '../src/assets/Featured4.png';
{/*import featured5 from '../src/assets/saree.png';*/}
import Link from 'next/link';
import { SwiperSlide } from 'swiper/react'; 


const HeroBanner = () => {
  return (
  <header className='header' >
  <div className='header-center '>
    <div className='header-content '>
            <h3>STEP UP YOUR STYLE WITH </h3>
            <h3> VOGUISH BOUTIQUE </h3>
            <p > Since 2019, Voguish Boutique has been a distinguished name in bespoke fashion, specializing in custom-crafted dresses for ladies and girls. Guided by a commitment to precision, quality, and timeless elegance, we create attire tailored to perfection for every occasion.
 </p>
  {/* <div className='header-featured'>
              <Image src={featured1} width={220} height={320} alt='img' />
              <Image src={featured2} width={220} height={320} alt='img' />
              <Image src={featured3} width={220} height={320} alt='img' />
              <Image src={featured5} width={220} height={320} alt='img' />
            </div> */}

  {/* <div className='products-container'>
            {products?.map(product => (
              <SwiperSlide>
                <Product key={product._id} product={product} />
              </SwiperSlide>
            ))}
          </div>            */}
{/* <Link href='/products'>
        <button className='btn' type='button'>
          <CgShoppingCart size={20} /> Shop Now
        </button>
      </Link> */}
    </div>


        </div>

     {/*
       <div className='header-right-side'>
             <div className='header-circle'>
               <Image className='header-img' src={featured5} width={650} height={650}  alt='header image' /> 
       /      </div> 
          
         </div>
         */}
    </header>
   )
 }

 export default HeroBanner 
