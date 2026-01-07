
import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'شقة فاخرة مع إطلالة في حارة حريك',
    location: 'حارة حريك، الضاحية الجنوبية',
    price: '$185,000',
    type: 'sale',
    category: 'apartment',
    beds: 3,
    baths: 2,
    area: 165,
    description: 'شقة سكنية واسعة في قلب حارة حريك، تتميز بتصميم عصري وتشطيبات سوبر ديلوكس. قريبة من كافة المرافق الحيوية.',
    images: ['https://picsum.photos/id/101/800/600', 'https://picsum.photos/id/102/800/600'],
    features: ['موقف سيارة', 'خزان مياه', 'مصعد كهربائي', 'أمن 24/7']
  },
  {
    id: '2',
    title: 'مكتب تجاري حديث في طريق المطار',
    location: 'طريق المطار، بيروت',
    price: '$250,000',
    type: 'sale',
    category: 'commercial',
    beds: 0,
    baths: 1,
    area: 110,
    description: 'موقع استراتيجي مثالي للشركات الناشئة والمكاتب المهنية. مجهز بكافة التوصيلات الحديثة.',
    images: ['https://picsum.photos/id/103/800/600', 'https://picsum.photos/id/104/800/600'],
    features: ['تكييف مركزي', 'إطلالة على الشارع الرئيسي', 'خدمة بواب']
  },
  {
    id: '3',
    title: 'فيلا فخمة بتصميم لبناني أصيل',
    location: 'المريجة، الضاحية',
    price: '$450,000',
    type: 'sale',
    category: 'villa',
    beds: 4,
    baths: 4,
    area: 320,
    description: 'فيلا مستقلة مع حديقة خاصة وتصميم يجمع بين الحجر الطبيعي واللمسات العصرية.',
    images: ['https://picsum.photos/id/107/800/600', 'https://picsum.photos/id/108/800/600'],
    features: ['حديقة خاصة', 'مسبح', 'نظام طاقة شمسية', 'كراج خاص']
  },
  {
    id: '4',
    title: 'شقة عائلية مريحة في الغبيري',
    location: 'الغبيري، حي الجاموس',
    price: '$120,000',
    type: 'sale',
    category: 'apartment',
    beds: 2,
    baths: 2,
    area: 140,
    description: 'شقة مشمسة في منطقة هادئة، مثالية للعائلات الصغيرة.',
    images: ['https://picsum.photos/id/109/800/600', 'https://picsum.photos/id/110/800/600'],
    features: ['بلكونة واسعة', 'خزائن حائط', 'مصعد']
  }
];

export const CONTACT_INFO = {
  phone: '+961 70 000 000',
  whatsapp: 'https://wa.me/96170000000',
  email: 'info@dahieh-estate.com',
  address: 'شارع هادي نصرالله، الضاحية الجنوبية، بيروت'
};
