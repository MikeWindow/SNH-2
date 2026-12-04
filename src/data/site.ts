export const SITE = {
  name: 'Singla Nursing Home',
  tagline: 'Compassionate Care, Trusted Hands',
  address: {
    line1: 'Plot Number B-25/297, Near Amar Sweet',
    line2: 'G T Road / Salem Tabri',
    city: 'Ludhiana - 141008, Punjab, India',
  },
  phones: ['0161-5050500', '98150-25040'],
  email: null as string | null,
};

export type Doctor = {
  slug: string;
  name: string;
  prefix: string;
  qualifications: string;
  roles: string[];
  photo: string;
  about: string[];
  focus: { title: string; desc: string }[];
};

export const DOCTORS: Doctor[] = [
  {
    slug: 'dr-sham-sunder',
    name: 'Dr. Sham Sunder',
    prefix: 'Dr.',
    qualifications: 'MBBS, PGD, DMC&H',
    roles: ['General Physician & Chest Specialist'],
    photo:
      'https://images.pexels.com/photos/19438566/pexels-photo-19438566.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    about: [
      'Dr. Sham Sunder is the General Physician and Chest Specialist at Singla Nursing Home. He consults on everyday illnesses as well as conditions affecting the chest and breathing, guiding patients from first diagnosis through to follow-up care.',
      'His practice covers general medicine for adults of all ages — fever, infections, blood pressure and blood sugar related complaints — alongside specialist attention for coughs, asthma, chest congestion and other respiratory concerns.',
    ],
    focus: [
      { title: 'General Medicine', desc: 'Diagnosis and treatment of everyday illnesses and long-term conditions for adults.' },
      { title: 'Chest & Respiratory Care', desc: 'Evaluation of cough, breathlessness, asthma and chest infections.' },
      { title: 'Preventive Advice', desc: 'Guidance on lifestyle, vaccination and follow-up to keep small problems small.' },
    ],
  },
  {
    slug: 'dr-anju-singla',
    name: 'Dr. (Mrs.) Anju Singla',
    prefix: 'Dr. (Mrs.)',
    qualifications: 'MBBS, DGO',
    roles: ['Obstetrician & Gynaecologist'],
    photo:
      'https://images.pexels.com/photos/6749773/pexels-photo-6749773.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    about: [
      'Dr. (Mrs.) Anju Singla is the Obstetrician and Gynaecologist at Singla Nursing Home. She cares for women through every stage — from adolescence and marriage to pregnancy, childbirth and beyond.',
      'Her practice includes antenatal care, normal deliveries and caesarean sections at the nursing home, as well as a dedicated infertility clinic for couples who need help starting a family.',
    ],
    focus: [
      { title: 'Pregnancy & Childbirth', desc: 'Antenatal check-ups, normal delivery and caesarean section under one roof.' },
      { title: 'Women\u2019s Health', desc: 'Gynaecological consultation and treatment for women of all ages.' },
      { title: 'Infertility Clinic', desc: 'Counselling, evaluation and treatment for couples trying to conceive.' },
    ],
  },
];

export type Service = {
  slug: string;
  name: string;
  category: 'Physician Care' | 'Maternity & Women\u2019s Care';
  desc: string;
  points: string[];
  image: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'general-physician-consultation',
    name: 'General Physician Consultation',
    category: 'Physician Care',
    desc: 'Everyday medical care for adults — from fever, infections and seasonal illness to blood pressure and blood sugar concerns, with honest advice and careful follow-up.',
    points: [
      'Diagnosis and treatment of common illnesses',
      'Management of blood pressure and blood sugar complaints',
      'Referral-free access to an experienced physician',
      'Patient, unhurried consultations',
    ],
    image:
      'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'chest-specialist',
    name: 'Chest Specialist',
    category: 'Physician Care',
    desc: 'Specialist attention for the chest and breathing — coughs that will not settle, asthma, chest congestion and other respiratory complaints, evaluated and treated with care.',
    points: [
      'Evaluation of persistent cough and breathlessness',
      'Asthma and chest infection management',
      'Guidance on long-term respiratory health',
      'Coordinated follow-up at the nursing home',
    ],
    image:
      'https://images.pexels.com/photos/7659869/pexels-photo-7659869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'obstetrics-gynaecology',
    name: 'Obstetrics & Gynaecology',
    category: 'Maternity & Women\u2019s Care',
    desc: 'Complete women\u2019s health consultation — antenatal care, gynaecological concerns and preventive advice from an experienced obstetrician and gynaecologist.',
    points: [
      'Antenatal check-ups through pregnancy',
      'Gynaecological consultation and treatment',
      'Preventive women\u2019s health advice',
      'Care led by Dr. (Mrs.) Anju Singla, MBBS, DGO',
    ],
    image:
      'https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'normal-delivery',
    name: 'Normal Delivery',
    category: 'Maternity & Women\u2019s Care',
    desc: 'Safe, closely supervised normal deliveries at our nursing home, with antenatal care before, attentive monitoring during and follow-up after the birth.',
    points: [
      'Antenatal care through every trimester',
      'Attentive, supervised labour and delivery',
      'Clean, comfortable labour rooms',
      'Post-delivery care for mother and baby',
    ],
    image:
      'https://images.pexels.com/photos/6902339/pexels-photo-6902339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'caesarean-section',
    name: 'Caesarean Section',
    category: 'Maternity & Women\u2019s Care',
    desc: 'Caesarean sections performed by Dr. (Mrs.) Anju Singla when a delivery needs surgical support — with clear counselling before and careful post-operative care after.',
    points: [
      'Planned and emergency caesarean sections',
      'Clear counselling before the procedure',
      'In-house theatre and indoor facility',
      'Structured post-operative recovery',
    ],
    image:
      'https://images.pexels.com/photos/27118720/pexels-photo-27118720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'infertility-clinic',
    name: 'Infertility Clinic',
    category: 'Maternity & Women\u2019s Care',
    desc: 'A dedicated clinic for couples trying to conceive — sensitive counselling, step-by-step evaluation and treatment under the care of Dr. (Mrs.) Anju Singla.',
    points: [
      'Private, sensitive counselling for couples',
      'Step-by-step fertility evaluation',
      'Treatment plans tailored to each couple',
      'In-house laboratory for required tests',
    ],
    image:
      'https://images.pexels.com/photos/35424190/pexels-photo-35424190.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'vaccination',
    name: 'Vaccination',
    category: 'Physician Care',
    desc: 'Routine vaccinations for children and adults, administered at the nursing home with proper storage and handling of every vaccine.',
    points: [
      'Childhood immunisation schedules',
      'Adult and preventive vaccination',
      'Correct cold-chain storage of vaccines',
      'Walk-in and appointment-based visits',
    ],
    image:
      'https://images.pexels.com/photos/5234490/pexels-photo-5234490.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Facility = {
  slug: string;
  name: string;
  desc: string;
  points: string[];
  image: string;
};

export const FACILITIES: Facility[] = [
  {
    slug: 'in-house-laboratory',
    name: 'In-house Laboratory',
    desc: 'Blood tests and other investigations are collected and processed within the nursing home, so results reach your doctor quickly and visits stay simple.',
    points: [
      'Samples collected on-site',
      'Quick turnaround of routine reports',
      'Results shared directly with your doctor',
      'No separate trip for basic investigations',
    ],
    image:
      'https://images.pexels.com/photos/8442033/pexels-photo-8442033.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'patient-wards',
    name: 'Patient Wards / Indoor Facility',
    desc: 'Clean, comfortable wards for patients who need to stay — with attentive nursing, monitoring and the doctor\u2019s daily rounds during your admission.',
    points: [
      'Indoor beds for admission when needed',
      'Attentive nursing care around the clock',
      'Daily doctor visits during the stay',
      'Comfortable, hygienic surroundings',
    ],
    image:
      'https://images.pexels.com/photos/7250788/pexels-photo-7250788.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'medical-store',
    name: 'Medical Store',
    desc: 'A medical store within the premises stocks medicines prescribed at the nursing home, so prescriptions can be filled without leaving the building.',
    points: [
      'Medicines prescribed at the nursing home',
      'Convenient on-site access',
      'Helpful guidance on medicine use',
      'Accessible during consultation hours',
    ],
    image:
      'https://images.pexels.com/photos/8657301/pexels-photo-8657301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const HERO_IMAGE =
  'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const HERO_IMAGE_ALT = 'Doctor in a white coat consulting a smiling patient in a bright clinic';
export const ABOUT_IMAGE =
  'https://images.pexels.com/photos/7659873/pexels-photo-7659873.jpeg?auto=compress&cs=tinysrgb&w=1200';
export const ABOUT_IMAGE_ALT = 'Doctor in a white coat consulting a patient at the nursing home';
export const MATERNITY_HERO =
  'https://images.pexels.com/photos/7108418/pexels-photo-7108418.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const CONTACT_IMAGE =
  'https://images.pexels.com/photos/39192358/pexels-photo-39192358.jpeg?auto=compress&cs=tinysrgb&w=1200';
export const EXTERIOR_IMAGE =
  'https://images.pexels.com/photos/6473188/pexels-photo-6473188.jpeg?auto=compress&cs=tinysrgb&w=1200';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/doctors', label: 'Our Doctors' },
  { to: '/services', label: 'Medical Services' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/maternity', label: 'Maternity & Women\u2019s Care' },
  { to: '/contact', label: 'Contact & Appointment' },
];
