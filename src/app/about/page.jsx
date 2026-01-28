import FeatureAbout from '@/components/about/FeatureAbout';
import ContactPage from '@/components/contact/Contact';
import Footer from '@/components/footer/Footer';
import Abouts from '@/components/home/About';




const About = () => {
  return (
    <div className='wrapper'>
      <Abouts />
      <FeatureAbout />
      <ContactPage />
      <Footer />
    </div>
  )
}

export default About;