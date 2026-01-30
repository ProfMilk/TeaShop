import Logo from '../assets/Pics/Logo.png';
import  styles from '../styles/Navbar.module.css';
import { Link } from 'react-router-dom';
 function Navbar (){
    return (
       <>
       <div className={styles.Nav}>
      
         <nav>
          <ul>
    <li> <div className={styles.Logo}>
       <img className={styles.Pic} src={Logo} alt="Tea Shop Logo"  />
       </div>
       </li>
               <Link className={styles.links} to="/">Mission</Link>
               <Link className={styles.links} to="/Teas">Featured Teas</Link>
               <Link className={styles.links} to="/Locations">Locations</Link>
          </ul>
            </nav>
            </div>
       </>

    );
 }
 export default Navbar;