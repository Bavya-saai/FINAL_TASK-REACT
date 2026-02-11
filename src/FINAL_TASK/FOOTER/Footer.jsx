import React from "react";
import { FaYoutube, FaInstagram, FaTwitter } from "react-icons/fa";
import "./Footer.css";

export default function Footer({ onErrorClick }) {
  return (
    <div className="footer" id="contact">
      <h2>CONTACT US</h2>
      <h3>EMAIL: readaura@gmail.com</h3>
      <h3>PHONE: 1234567890</h3>

      <div className="follow">
        <div>
          <h3>FOLLOW US ON</h3>
        </div>
        <div>
          <FaYoutube className="social-icon youtube" onClick={onErrorClick}/>
          <FaInstagram className="social-icon instagram" onClick={onErrorClick}/>
          <FaTwitter className="social-icon twit" onClick={onErrorClick}/>
        </div>

        
      </div>

    </div>
    
  );
}









// import React from 'react'
// import { FaHome, FaBook, FaPhone } from "react-icons/fa";

// import './Footer.css'
// export default function Footer() {
//   return (
//     <>
//     <div className='footer'>
//         <h3>CONTACT US</h3>
//         <p>EMAIL:readaura@gmail.com</p>
//         <p>PHONE:1234567890</p>
//         <div className='follow'>
//             <h3>FOLLOW US ON</h3>
//             <FontAwesomeIcon icon={byPrefixAndName.fab['youtube']} />
//             <FontAwesomeIcon icon={byPrefixAndName.fab['instagram']} />
//             <FontAwesomeIcon icon={byPrefixAndName.fas['cart-arrow-down']} />
//         </div>
      
//     </div>
//     </>
//   )
// }
