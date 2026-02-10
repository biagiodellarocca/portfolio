import { Link } from 'react-router-dom'
import styles from './Home.module.scss'
// Icons
import iconWordpress from '../../assets/icons/wordpress.svg'
import iconReact from '../../assets/icons/react.svg'

function Home() {
   return (
      <>
         <h1><strong>bdr</strong>&nbsp;works</h1>
         <div className={styles.links}>
            <Link to="/legacy-projects" className={styles.link}>
               <img src={iconWordpress} alt="Wordpress" />
               <h2>Legacy Projects</h2>
            </Link>
            <Link to="/new-projects" className={styles.link}>
               <img src={iconReact} alt="React" />
               <h2>New Projects</h2>
            </Link>
         </div>
      </>
   )
}

export default Home