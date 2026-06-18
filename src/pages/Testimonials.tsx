import { ComingSoon } from '../components/ui/ComingSoon';
import SEO from '../components/SEO';

export default function Testimonials() {
  return (
    <>
      <SEO 
        title="Testimonials" 
        description="What mentors, colleagues, and collaborators say about Hasnain Zia."
        canonical="https://hasnainzia.com/testimonials"
      />
      <ComingSoon 
        title="Testimonials" 
        subtitle="Feedback and recommendations from mentors and peers." 
      />
    </>
  );
}
