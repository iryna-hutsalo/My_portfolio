// Імпортуємо картинки (Vite сам зробить правильні посилання)
import miniMePreview from '@/assets/image/projects/mimi-me-ill.png';
import miniMeFull from '@/assets/image/projects/mini_me_project.jpg'; // припустив назву другого файлу
import project2Preview from '@/assets/image/projects/poster_international_ill.png';
import project2Full from '@/assets/image/projects/poster_international_project.png';
import project3Preview from '@/assets/image/projects/logo-bar-ill.png'; // Зміни назву на свою реальну
import project3Full1 from '@/assets/image/projects/logo-bar-1.jpg';
import project3Full2 from '@/assets/image/projects/logo-bar-2.png';
import project4Preview from '@/assets/image/projects/lion-heart-ill.png';
import project4Full from '@/assets/image/projects/lion-heart-website.png';
import project5Preview from '@/assets/image/projects/recipe-ill.png';
import project5Full from '@/assets/image/projects/recipe-project.png';
import project6Preview from '@/assets/image/projects/logo-middag-ill.png';
import project6Full from '@/assets/image/projects/logo-middag.jpg';
import project7Preview from '@/assets/image/projects/poster-magazine-ill.png';
import project7Full from '@/assets/image/projects/poster-magazine.jpg';
import project8Preview from '@/assets/image/projects/poster-infographic-ill.png';
import project8Full from '@/assets/image/projects/poster-infographic-project.jpg';

export const projects = [
  {
    id: 1,
    title: "Mini me",
    date: "September 2025",
    description: "This project was completed as part of a curriculum. My primary goal was to create a detailed vector self-portrait based on a real photograph, using Adobe Illustrator exclusively. As a beginner, I faced numerous technical challenges. To overcome them, I invested a significant number of hours in self-study, practice, and experimentation with the tools. During the process, I achieved a solid level of detail, particularly in the facial features. The final result demonstrates my first steps in mastering vector graphics and the technique of converting raster images into vector art",
    software: ["Illustrator"],
    image: miniMePreview, 
    fullImage: miniMeFull  
  },
    {
    id: 2,
    title: 'Poster "International Day"',
    date: "October 2025",
    description: "This poster was designed for a competition for the academy's 'International Day,' a celebration of 30+ countries and their cuisines. My concept, 'Gastronomic Journey,' uses a central compass where icons of world-famous dishes replace traditional directions. I created a custom background by layering textures to imitate a vintage map, using a blue palette to evoke global exploration. By centering the compass, I established a strong visual anchor that ensures both thematic impact and clear information hierarchy. This project showcases complex graphics with visual storytelling to communicate a multi-layered event message",
    software: ["Photoshop", "Illustrator"],
    image: project2Preview,
    fullImage: project2Full
  },
    {
    id: 3, 
    title: "Logo for Friday bar",
    date: "November 2025",
    description: "This branding project for The Basement bar was developed to meet a specific brief: creating a festive identity for a basement bar while avoiding dark, gloomy associations. To fulfill the 'Bright and Friendly' requirement, I bypassed literal 'basement' imagery and instead proposed the name inVibes, paired with a warm amber and teal palette to evoke an inviting atmosphere. Following the 'International and Simple' criteria, I integrated the letter 'V' into a minimalist glass silhouette with rising bubbles, creating a recognizable symbol that works across all languages. The final design is clean and scalable, ensuring high readability for physical signage and social media icons as requested, effectively capturing the youthful and lively spirit of the target audience",
    software: ["Illustrator"],
    image: project3Preview, 
    fullImage: [project3Full1, project3Full2] 
  },
  {
    id: 4,
    title: "Website for the show",
    date: "December 2025",
    description: "This group project was developed as part of an examination for the Multimedia Design program, focused on a digital marketing campaign for Skarntyden Theatre's production of The Brothers Lionheart. My primary role was the technical development of the promotional website, where I was responsible for coding 2 out of the 3 key pages, including their fully responsive mobile versions.A critical aspect of my work was the high-fidelity translation of the design into code. I ensured strict adherence to the established visual identity, precisely implementing the typography, grid layouts, and specific styling to maintain brand consistency across all devices.",
    software: ["Figma", "VS Code"],
    category: "Front-end development",
    websiteLink: "https://iryna-hutsalo.github.io/Website-for-show/",
    image: project4Preview,
    fullImage: project4Full
  },
  {
    id: 5,
    title: 'Website "Recipe"',
    date: "September-December 2025",
    description: "This project was a core part of my Front-end Development training, focused on building a recipe website through a hands-on learning approach. Following the guided portion of the course, I independently developed an additional custom page to apply my skills. This required me to translate a design concept into clean, functional code while ensuring consistent styling across the site. This project served as a practical foundation for my coding journey, demonstrating my ability to build layouts from scratch and commitment to mastering web development standards",
    software: ["Figma", "VS Code"],
    category: "Front-end development",
    websiteLink: "https://iryna-hutsalo.github.io/Recipe-website/",
    image: project5Preview,
    fullImage: project5Full
  },
  {
    id: 6,
    title: "Logo for Middag på Ukraisk",
    date: "November 2025",
    description: "This project was a proactive rebranding initiative for Middag på Ukraisk, a food production company in Denmark. After noticing their outdated visual identity, I offered to create a new logo that would better align with their current values. A key requirement from the company was to preserve a deeply personal concept: 'With Ukraine in the heart.' I integrated symbols of home and warmth with elements representing the art of cooking to create a sense of belonging and tradition. The resulting logo is a clean, versatile identity that honors the brand's roots. Today, this design is fully integrated into Midday's social media and merchandise'",
    software: ["Illustrator"],
    image: project6Preview,
    fullImage: project6Full
  },
   {
    id: 7,
    title: 'Poster for magazine',
    date: "November 2025",
    description: "This project was part of a group assignment to create a promotional brochure for the Esbjerg Center district. One of the key tasks was to design a poster to promote the publication, which I executed by mirroring the brochure's visual identity. I used a high-contrast monochrome style and bold typography to create a modern, urban aesthetic. To maintain consistency and make the message stand out, I used a vibrant red accent for the main headline, 'The City in Your Hands.' The final poster focuses on a clean layout and strong visual rhythm, perfectly aligning with the overall style of the brochure",
    software: ["Photoshop", "Illustrator"],
    image: project7Preview,
    fullImage: project7Full
  },
  {
    id: 8,
    title: "Infographic poster",
    date: "March 2026",
    description: "This project focused on designing an infographic poster for National Plant a Flower Day. The core objective was to research and analyze environmental data to create a layout suitable for building awareness and showcasing critical facts. I transformed complex statistics into an informative storytelling format, using bold visual accents to capture the audience's attention. By balancing data visualization with a clear, nature-inspired design, the poster effectively communicates the urgent need for environmental restoration and encourages public action through a compelling presentation of information",
    software: ["Illustrator"],
    image: project8Preview,
    fullImage: project8Full
  }
];