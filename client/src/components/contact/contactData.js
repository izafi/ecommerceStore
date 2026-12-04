import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: 'Client Concierge',
    value: 'concierge@ateliervera.com',
    subtext: 'Replies within 24 business hours',
  },
  {
    icon: Phone,
    label: 'Private Telephone',
    value: '+39 02 8942 7104',
    subtext: 'Direct atelier assistance',
  },
  {
    icon: MapPin,
    label: 'Milan Showroom',
    value: 'Via Solferino 18, 20121 Milano MI, Italy',
    subtext: 'Private appointments available',
  },
  {
    icon: Clock,
    label: 'Concierge Hours',
    value: 'Monday – Friday, 9:00 AM – 6:00 PM CET',
    subtext: 'Closed on weekends & Italian holidays',
  },
]

export const INQUIRY_TOPICS = [
  'Order & Shipping Inquiry',
  'Leather Care & Craftsmanship',
  'Bespoke & Monogramming',
  'Returns & 2-Year Warranty',
  'Press & Showroom Appointment',
]