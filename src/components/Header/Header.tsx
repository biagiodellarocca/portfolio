import { Link } from 'react-router-dom'
import styles from './Header.module.scss'
// Icons
import iconCV from '../../assets/icons/cv.svg'
import iconEmail from '../../assets/icons/email.svg'
import iconLinkedin from '../../assets/icons/linkedin.svg'
// CV
import documentCV from '../../assets/documents/cv.pdf'


function Header() {
   return (
      <header className={styles.header}>
         <div className={styles.headerMain}>
            <div className={styles.logo}><strong>bdr</strong>&nbsp;works</div>
            <ul className={styles.links}>
               <li>
                  <a href={documentCV} title='CV' target='_blank' rel="noopener noreferrer">
                     <img src={iconCV} alt="CV" />
                  </a>
               </li>
               <li>
                  <a href="mailto:biagio.dellarocca@gmail.com" title='Email' target='_blank' rel="noopener noreferrer">
                     <img src={iconEmail} alt="Email" />
                  </a>
               </li>
               <li>
                  <a href="https://linkedin.com/in/biagiodellarocca" title='LinkedIn' target='_blank' rel="noopener noreferrer">
                     <img src={iconLinkedin} alt="LinkedIn" />
                  </a>
               </li>
            </ul>
         </div>
         <div className={styles.headerBack}>
            <Link to="/" title="Back">
               <span>Back</span>
            </Link>
         </div>
      </header>
   )
}

export default Header