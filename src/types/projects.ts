type ProjectMediaType = 'image' | 'video'
type ProjectMediaRatio = 'square' | 'vertical' | 'horizontal' 

export type ProjectProps = {
   title: string;
   description: string;
   url: string;
   tools: string[];
   media: {
      type: ProjectMediaType;
      src: string;
      ratio: ProjectMediaRatio
   }
}
