// Types
import type { ProjectProps } from '../types/projects'

// Images
import bgBDP from "../assets/images/bdp.png";
import bgBerlinEnergie from "../assets/images/berlinenergie.png";
import bgBlankenburg from "../assets/images/blankenburg.png";
import bgEuropaKompass from "../assets/images/europakompass.png";
import bgFFR from "../assets/images/flussfreiraum.png";
import bgFrequenz from "../assets/images/frequenz.png";
import bgFreund from "../assets/images/freund.png";
import bgGehring from "../assets/images/gehring.png";
import bgGewaesserperle from "../assets/images/gewaesserperle.png";
import bgGSO from "../assets/images/gso.png";
import bgLagodinsky from "../assets/images/lagodinsky.png";
import bgLokalWork from "../assets/images/local_work.png";
import bgNachtzugkarte from "../assets/images/nachtzugkarte.png";
import bgProrec from "../assets/images/prorec.png";
import bgViveka from "../assets/images/viveka.png";
import bgVriesema from "../assets/images/vriesema.png";
import bgZep from "../assets/images/zep.png";
// Videos
import bgWegweiserMehrweg from "../assets/videos/mehrweg.mp4";
import bgNewForum from "../assets/videos/new-forum.mp4";
import bgWertvollesWirtschaft from "../assets/videos/wertvolleswirtschaft.mp4";


type TypeLegacyProjects = ProjectProps

export const legacyProjects: TypeLegacyProjects[] = [
   {
      title: "Wertvolles Wirtschaften",
      description: "A project by Mission Wertvoll, connecting science, business, and media to drive innovation and progress for a positive future",
      url: "https://wertvolles-wirtschaften.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "video",
         src: bgWertvollesWirtschaft,
         ratio: "vertical"
      }
   },
   {
      title: "Fluss.Frei.Raum",
      description: "Initiative by WWF Germany and partners to protect and restore resilient rivers and streams in Bavaria",
      url: "https://fluss-frei-raum.org/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgFFR,
         ratio: "vertical"
      }
   },
   {
      title: "Wegweiser Mehrweg",
      description: "Initiative by WWF Germany for reusable packaging",
      url: "https://wegweiser-mehrweg.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "video",
         src: bgWegweiserMehrweg,
         ratio: "square"
      }
   },
   {
      title: "Nachtzugkarte",
      description: "A project by Büro des Präsidenten showcasing night train routes across Europe",
      url: "https://nachtzugkarte.de",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgNachtzugkarte,
         ratio: "horizontal"
      }
   },
   {
      title: "Kai Gehring",
      description: "Former Member of the German Parliament",
      url: "https://www.kai-gehring.de",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgGehring,
         ratio: "horizontal"
      }
   },
   {
      title: "GSO",
      description: "Guidance, Skills & Opportunities for Researchers",
      url: "https://gsonet.org",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgGSO,
         ratio: "square"
      }
   },
   {
      title: "Büro des Präsidenten",
      description: "Designstudio based in Berlin",
      url: "https://www.buerodespraesidenten.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgBDP,
         ratio: "horizontal"
      }
   },
   {
      title: "Mayra Vriesema",
      description: "Member of the German Parliament",
      url: "https://mayra-vriesema.de",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgVriesema,
         ratio: "horizontal"
      }
   },
   {
      title: "Daniel Freund",
      description: "Member of the European Parliament",
      url: "https://danielfreund.eu",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgFreund,
         ratio: "square"
      }
   },
   {
      title: "Jakob Blankenburg",
      description: "Member of the German Parliament",
      url: "https://jakobblankenburg.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgBlankenburg,
         ratio: "horizontal"
      }
   },
   {
      title: "Viveka",
      description: "A platform with 40 years of yoga experience, providing a clear approach to both theory and practice",
      url: "https://www.viveka.de",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgViveka,
         ratio: "vertical"
      }
   },
   {
      title: "Gewässerperle PLUS",
      description: "Initiative by WWF Germany to preserve natural rivers and protect biodiversity",
      url: "https://gewaesserperle.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgGewaesserperle,
         ratio: "vertical"
      }
   },
   {
      title: "PROREC",
      description: "Company focused on process plants and specialized machinery",
      url: "https://prorec-berlin.com/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgProrec,
         ratio: "horizontal"
      }
   },
   {
      title: "local:work",
      description: "Flexible workspace in Wandlitz for networking and entrepreneurship",
      url: "https://local-work-wandlitz.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgLokalWork,
         ratio: "square"
      }
   },
   {
      title: "Forum New Economy",
      description: "Platform founded to explore solutions for climate change, inequality, and the role of the state",
      url: "https://newforum.org",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "video",
         src: bgNewForum,
         ratio: "vertical"
      }
   },
   {
      title: "Frequenz",
      description: "Platform optimizing decentralized energy resources with machine learning",
      url: "https://www.frequenz.com/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgFrequenz,
         ratio: "vertical"
      }
   },
   {
      title: "Sergey Lagodinsky",
      description: "Member of the European Parliament",
      url: "https://lagodinsky.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgLagodinsky,
         ratio: "square"
      }
   },
   {
      title: "Berlin Energie",
      description: "Company managing electrical networks and power distribution across Berlin",
      url: "https://berlinenergie.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgBerlinEnergie,
         ratio: "square"
      }
   },
   {
      title: "Europa-Kompass",
      description: "Platform connecting to a variety of European resources, from podcasts to initiatives",
      url: "https://europakompass.eu",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgEuropaKompass,
         ratio: "horizontal"
      }
   },
   {
      title: "Zentrum für Evaluation und Politikberatung",
      description: "Center providing expert evaluation and policy advice using interdisciplinary research methods",
      url: "https://zep-partner.de/",
      tools: ["WordPress", "PHP", "HTML", "CSS", "JS", "ACF", "Bootstrap", "Vite", "npm"],
      media: {
         type: "image",
         src: bgZep,
         ratio: "square"
      }
   }
];
