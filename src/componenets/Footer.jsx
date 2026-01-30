import styles from '../styles/Footer.module.css';
function Footer(){
    return (
       <>
       <div className={styles.Head}>
       <h1>The Tea Cozy</h1>
       <p>contact@theteacozy</p>
       <p>917-555-8904</p>
       </div>

       <p className={styles.copy}>copyright The Tea Cozy 2017</p>
       </>
    );
}
export default Footer;