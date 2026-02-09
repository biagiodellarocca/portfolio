import styles from "./Projects.module.scss";
import { legacyProjects } from "../../data/legacy-projects";
import Card from "../Card/Card";

function Projects() {
   return (
      <div className={styles.projects}>
         {legacyProjects.map((project) => {
            return (
               <Card
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  url={project.url}
                  tools={project.tools}
                  media={project.media}
               />
            );
         })}
      </div>
   );
}

export default Projects