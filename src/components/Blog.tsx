import { ComingSoon } from './ui/ComingSoon';
import SEO from './SEO';

interface BlogProps {
  isPreview?: boolean;
}

export default function Blog({ isPreview = false }: BlogProps) {
  return (
    <>
      <SEO 
        title={isPreview ? 'Home' : 'Blog'} 
        description="Read articles and insights on Data Science, Machine Learning, and AI by Hasnain Zia." 
        keywords="Blog, Data Science, AI, Hasnain Zia, Machine Learning, Articles"
        canonical={isPreview ? "https://hasnainzia.com" : "https://hasnainzia.com/blog"}
      />
      <ComingSoon 
        title="The Logbook" 
        subtitle="Documenting my journey, tutorials, and thoughts on AI and Data Science." 
      />
    </>
  );
}
