import Back from "../assets/Pics/Back.jpg";
import styles from '../styles/Mission.module.css';
function Mission() {
  return (
    <>
    <div>
        <div className={styles.imgCont}>
    <img src={Back} alt="Tea Shop Background" />
    </div>
    <div className={styles.overlay}>
        <h1>Our Mission</h1>
        <p className={styles.text}>Handpicked,Artisanally Curated,Free Range,Sustainable,Small Batch,Fair Trade,Orginic Tea</p>
    </div>
    </div>
   
    </>
      
    
  );
}
export default Mission;