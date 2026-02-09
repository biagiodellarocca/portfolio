import { useState } from 'react'
import styles from "./Card.module.scss";
import type { ProjectProps } from '../../types/projects';

type CardProps = ProjectProps

function Card({
   title,
   description,
   url,
   tools,
   media,
}: CardProps) {
   const [active, setActive] = useState(false)

   return (
      <div
         className={`${styles.card} ${active ? styles.active : ''}`}
         onClick={() => setActive(true)}
         onMouseLeave={() => setActive(false)}
         >
         <div className={[
            styles.cardWrapper,
            styles[media.ratio]
         ].filter(Boolean).join(" ")}>
            <div className={styles.cardBackground}>
               {media.type === "image" && <img src={media.src} alt={title} />}
               {media.type === 'video' && <video src={media.src} autoPlay muted loop playsInline preload="metadata"></video>}
            </div>
            <a href={url} target="_blank" className={styles.cardContent}>
               <div>
                  <h2>{title}</h2>
                  <p>{description}</p>
               </div>
               <ul className={styles.tools}>
                  {tools.map(tool => <li key={tool}><span>{tool}</span></li>)}
               </ul>
            </a>
         </div>
      </div>
   );
}

export default Card;
