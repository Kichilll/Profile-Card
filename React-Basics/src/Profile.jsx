import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";
import Ai from "./assets/Ai Dp.jpg";

function Para() {
  return (
    <div className="Paraa">
      <p>
    I am  focused and determined individual 
    who is constantly striving to improve yourself.
     I balance technical growth with creativity in an impressive way. </p>
    </div>
  );
}

function Profile() {
  return (
   
    <div className="box">
       
      <img className="profile-card-image" src={Ai} alt="My Profile Picture" />
        <div>
            <h1>Maxwell Agyiri Mensah </h1>
         </div>
         <div>
            <h3>
                Web Developer & Designer
            </h3>
         </div>
      <Para />
      <div className="social-icons">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <FaGithub size={50} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <FaLinkedin size={50} />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <FaTwitter size={50} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <FaInstagram size={50} />
        </a>
        <a href="https://Facebook.com" target="black" rel="noreferrer">
        <FaFacebook size={50}  />
        </a>
      </div>
      <div className="tabs">
      <button>About</button>
  <button>Experience</button>
  <button>Contact</button>
      </div>
    </div>
  );
}
export default Profile;
