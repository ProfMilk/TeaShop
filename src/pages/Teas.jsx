import TOTM1 from "../assets/Pics/TOTM1.jpg";
import TOTM2 from "../assets/Pics/TOTM2.jpg";
import TOTM3 from "../assets/Pics/TOTM3.jpg";
import TOTM4 from "../assets/Pics/TOTM4.jpg";
import TOTM5 from "../assets/Pics/TOTM5.jpg";
import styles from "../styles/Teas.module.css";


function Teas(){
    return (
        <>
        <div className={styles.gridCon}>
      <div><img className={styles.imgTeas1} src={TOTM1} alt="Y" /></div>
      <div><img className={styles.imgTeas2} src={TOTM2} alt="Y" /></div>
      <div><img className={styles.imgTeas3}src={TOTM3} alt="Y" /></div>
      <div><img className={styles.imgTeas4}src={TOTM4} alt="Y" /></div>
      <div><img className={styles.imgTeas5}src={TOTM5} alt="Y" /></div>
      </div>
        </>
          
        
      );
    }
    export default Teas;
