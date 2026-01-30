import Loco from "../assets/Pics/Loco.jpg";
import styles from "../styles/Locations.module.css"
function Locations(){
    return(
        <>
       <div>
        <h1 className={styles.Head2}>Locations</h1>
        <div>
    <img className={styles.Back}src={Loco} alt="Tea Shop Background" />
    </div>
    
    
    <div className={styles.box1}>
    <h1>Downtown</h1>
        <p>384 West 4th St</p>
        <p>Suite 108</p>
        <p>Portland,Maine</p>
    </div>



    <div className={styles.box2}>
        <h1>East Bayside</h1>
        <p>3433 Phisherman's Avenue</p>
        <p>(Northwest Corner)</p>
        <p>Portland,Maine</p>
    </div>
 
   
    <div className={styles.box3}>
        <h1>Oakdale</h1>
        <p>515 Crescent Avenue</p>
        <p>Second Floor</p>
        <p>Portland,Maine</p>
    </div>
    </div>

        </>
    )
}
export default Locations