import {
  FaCar,
  FaTruck,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaRecycle,
  FaClock,
  FaShieldAlt,
  FaFileInvoice,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaStar,
} from 'react-icons/fa';
import { FiClock, FiMapPin, FiArrowRight, FiTruck, FiDollarSign } from 'react-icons/fi';
import { GiCarWheel, GiCash, GiTowTruck, GiRecycle } from 'react-icons/gi';

export const navItems = [
  { label: 'Home', to: 'hero' },
  { label: 'How It Works', to: 'how-it-works' },
  { label: 'Services', to: 'services' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'FAQ', to: 'faq' },
  { label: 'Contact', to: 'contact' },
];

export const heroTrustItems = [
  'Instant Cash',
  'Free Towing',
  'Same Day Pickup',
  'Licensed Buyers',
  'Eco Friendly',
];

export const heroFeatureCards = [
  { label: 'Best Cash Offers', icon: GiCash },
  { label: 'Canada Wide Service', icon: FiMapPin },
  { label: 'Free Paperwork', icon: FaFileInvoice },
];

export const stats = [
  { value: 50000, suffix: '+', label: 'Cars Purchased', icon: FaCar },
  { value: 100, suffix: '%', label: 'Free Towing', icon: GiTowTruck },
  { value: 15, suffix: ' Min', label: 'Quick Quote', icon: FiClock },
  { value: 24, suffix: '/7', label: 'Support', icon: FaClock },
  { value: 5, suffix: '★', label: 'Customer Rating', icon: FaStar },
];

export const howItWorksSteps = [
  {
    title: 'Request Quote',
    description: 'Tell us your vehicle year, make, model, and condition through the fast quote form or by phone.',
    icon: FiArrowRight,
  },
  {
    title: 'Receive Offer',
    description: 'Our licensed buyers review your details and send a fair, no-obligation cash offer quickly.',
    icon: FaMoneyBillWave,
  },
  {
    title: 'Schedule Pickup',
    description: 'We arrange free towing at a time that works for you, often with same-day or next-day pickup.',
    icon: FaTruck,
  },
  {
    title: 'Get Paid',
    description: 'Hand over the keys and paperwork, then walk away with instant payment and zero hidden fees.',
    icon: FiDollarSign,
  },
];

export const whyChooseItems = [
  { title: 'Instant Cash', description: 'Receive a competitive offer without waiting days for a response.', icon: FaMoneyBillWave },
  { title: 'Best Prices', description: 'We maximize value for scrap, junk, accident, and salvage vehicles.', icon: FiDollarSign },
  { title: 'Licensed Buyers', description: 'Work with a team that follows compliant, transparent buying practices.', icon: FaShieldAlt },
  { title: 'Fast Pickup', description: 'Free towing available across Canada with quick scheduling.', icon: GiTowTruck },
  { title: 'No Hidden Charges', description: 'Quotes stay clean and simple, with no surprise deductions later.', icon: FaCheckCircle },
  { title: 'Free Paperwork', description: 'We help handle transfer details so your sale is easy end to end.', icon: FaFileInvoice },
  { title: 'Free Towing', description: 'Your pickup is covered, whether the vehicle runs or not.', icon: FiTruck },
  { title: 'Eco Friendly Recycling', description: 'Vehicles are recycled responsibly with reusable parts sorted properly.', icon: FaRecycle },
];

export const services = [
  {
    title: 'Scrap Cars',
    description: 'Turn old, unwanted scrap cars into same-day cash with free towing anywhere in our service zones.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Junk Cars',
    description: 'We buy junk vehicles in any condition, even when repairs would cost more than the car is worth.',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Old Cars',
    description: 'Older vehicles still have value. We assess the metal, components, and resale potential to maximize your payout.',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'SUVs and Trucks',
    description: 'Heavier vehicles and work trucks are welcome, whether they are running, damaged, or totally dead.',
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Accident Cars',
    description: 'Collision damage does not mean zero value. We make strong offers for accident and salvage vehicles.',
    image: 'https://images.unsplash.com/photo-1508015322377-8e2d55f6d77e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Flood and Broken Cars',
    description: 'Flood-damaged, non-starting, and mechanically broken cars are all accepted with no hassle.',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
  },
];

export const galleryItems = [
  {
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    alt: 'Tow truck with a vehicle on a city street',
    tall: true,
  },
  {
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
    alt: 'Happy customer receiving payment for their car',
  },
  {
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Premium modern sedan ready for sale',
  },
  {
    image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80',
    alt: 'Scrap vehicle being loaded for recycling',
    wide: true,
  },
  {
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cash payment and vehicle sale paperwork',
  },
  {
    image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80',
    alt: 'Canadian road with vehicle transport',
  },
];

export const testimonials = [
  {
    name: 'Jessica M.',
    location: 'Toronto, ON',
    vehicle: '2011 Honda Civic',
    quote: 'The quote was fast, the tow was free, and the pickup happened the same day. Much better than dealing with private buyers.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Daniel R.',
    location: 'Mississauga, ON',
    vehicle: '2015 Ford Escape',
    quote: 'Very professional from the first call. They explained everything clearly and paid exactly what they promised.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Amandeep S.',
    location: 'Brampton, ON',
    vehicle: '2008 Toyota Corolla',
    quote: 'I expected a lowball offer because my car was not running, but MapleCash4Cars still gave me a fair payout and handled towing.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Maria T.',
    location: 'Ottawa, ON',
    vehicle: '2017 Nissan Rogue',
    quote: 'The website felt premium and the service matched it. Fast, respectful, and easy to trust.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
];

export const serviceAreas = [
  'Toronto',
  'Mississauga',
  'Brampton',
  'Hamilton',
  'Ottawa',
  'London',
  'Waterloo',
  'Kitchener',
  'Nearby Areas',
];

// City names here (minus "Nearby Areas") double as the Contact form's city dropdown options.
export const serviceAreaLocations = [
  { name: 'Toronto', lat: 43.6532, lng: -79.3832 },
  { name: 'Mississauga', lat: 43.589, lng: -79.6441 },
  { name: 'Brampton', lat: 43.7315, lng: -79.7624 },
  { name: 'Hamilton', lat: 43.2557, lng: -79.8711 },
  { name: 'Ottawa', lat: 45.4215, lng: -75.6972 },
  { name: 'London', lat: 42.9849, lng: -81.2453 },
  { name: 'Waterloo', lat: 43.4643, lng: -80.5204 },
  { name: 'Kitchener', lat: 43.4516, lng: -80.4925 },
];

export const faqs = [
  {
    question: 'What kinds of vehicles do you buy?',
    answer: 'We buy scrap cars, junk cars, old cars, SUVs, pickup trucks, accident vehicles, flood-damaged vehicles, and commercial vehicles.',
  },
  {
    question: 'Do you provide free towing?',
    answer: 'Yes. Towing is included at no extra cost throughout our supported service areas.',
  },
  {
    question: 'How fast can I get a quote?',
    answer: 'Most quotes are returned in around 15 minutes after we receive the vehicle details.',
  },
  {
    question: 'What documents do I need?',
    answer: 'You typically need the vehicle ownership or title and a valid ID. We help with paperwork during pickup.',
  },
  {
    question: 'Can you pick up a non-running vehicle?',
    answer: 'Absolutely. Running condition is not required, and we regularly remove vehicles that do not start or move.',
  },
  {
    question: 'How do I get paid?',
    answer: 'Once the pickup is complete and the paperwork is confirmed, you receive payment right away.',
  },
];

export const contactDetails = [
  { label: 'Phone', value: '+1 (416) 555-0198', icon: FaPhoneAlt, href: 'tel:+14165550198' },
  { label: 'Email', value: 'quotes@maplecash4cars.com', icon: FaEnvelope, href: 'mailto:quotes@maplecash4cars.com' },
  { label: 'Location', value: 'Serving Ontario and nearby Canadian regions', icon: FaMapMarkerAlt },
  { label: 'Working Hours', value: 'Mon - Sun, 7:00 AM - 10:00 PM', icon: FaClock },
];

export const socialLinks = [
  { label: 'Facebook', icon: FaFacebookF, href: '#' },
  { label: 'Instagram', icon: FaInstagram, href: '#' },
  { label: 'LinkedIn', icon: FaLinkedinIn, href: '#' },
  { label: 'X', icon: FaTwitter, href: '#' },
];

export const footerColumns = [
  {
    title: 'Quick Links',
    links: navItems,
  },
  {
    title: 'Services',
    links: [
      { label: 'Scrap Cars', to: 'services' },
      { label: 'Junk Cars', to: 'services' },
      { label: 'Accident Cars', to: 'services' },
      { label: 'SUVs and Trucks', to: 'services' },
    ],
  },
  {
    title: 'Locations',
    links: serviceAreas.slice(0, 6).map((area) => ({ label: area, to: 'service-areas' })),
  },
];