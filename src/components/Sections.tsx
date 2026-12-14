import { useState, type FormEvent } from 'react';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE_DISPLAY = '+91 73500 48499';
const PHONE_LINK = 'tel:+917350048499';
const WHATSAPP_LINK =
  'https://wa.me/917350048499?text=' +
  encodeURIComponent(
    'Namaste Laturiya Dental Care, I would like to book an appointment. Please let me know the available slots.',
  );
const MAPS_LINK = 'https://maps.google.com/?cid=1032942058591319290';

function ToothIcon() {
  return (
    <svg viewBox="0 0 64 72" className="tooth-icon" aria-hidden="true" focusable="false">
      <path
        d="M20 6C12 6 6 12 7 22c1 8 5 12 6 20 1 10 2 22 6 22 4 0 5-12 13-12s9 12 13 12c4 0 5-12 6-22 1-8 5-12 6-20C58 12 52 6 44 6c-5 0-8 3-12 3s-7-3-12-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="phone-icon" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
      />
    </svg>
  );
}

/* ── Trust bar ─────────────────────────────────────────────────────── */
export function TrustBar() {
  const stats = [
    { value: '4.9★', label: 'Google rating' },
    { value: '788', label: 'Patient reviews' },
    { value: '20 Years', label: 'Trusted dental & maxillofacial care' },
    { value: 'Mon–Sat', label: '10:30 AM – 6:00 PM' },
  ];
  return (
    <section className="trust-bar" aria-label="Clinic trust highlights">
      <div className="container trust-grid">
        {stats.map((s) => (
          <Reveal key={s.label} className="trust-item">
            <span className="trust-value">{s.value}</span>
            <span className="trust-label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── About ─────────────────────────────────────────────────────────── */
export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <p className="eyebrow">About Laturiya Dental Care</p>
          <h2>Latur&apos;s most-reviewed dental clinic</h2>
          <p>
            788 patients have rated us 4.9 stars on Google — more reviews than
            any other dental practice in Latur. That trust is built on twenty
            years of honest, careful dentistry at MG Road, opposite Ambedkar
            Park.
          </p>
          <p>
            From a single missing tooth to a complete smile transformation, our
            team combines experience, modern technology and gentle care for
            every patient who walks through our door.
          </p>
          <div className="about-points">
            <span>✓ 4.9★ rated by 788 patients</span>
            <span>✓ 20 years of trusted care</span>
            <span>✓ MG Road, opposite Ambedkar Park</span>
          </div>
          <div className="section-ctas">
            <a className="btn btn-primary" href="#appointment">Book Appointment</a>
            <a className="btn btn-outline" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
          </div>
        </Reveal>
        <Reveal className="about-media">
          <img
            src="/images/doctors.jpg"
            alt="Dr. Rahul Laturiya and Dr. Shilpa Laturiya at Laturiya Dental Care clinic"
            loading="lazy"
          />
          <div className="about-badge">
            <strong>4.9 ★</strong>
            <span>788 Google reviews</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Doctors ───────────────────────────────────────────────────────── */
export function Doctors() {
  return (
    <section id="doctors" className="section doctors-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Meet Your Doctors</p>
          <h2>Care you can trust, smiles you can keep</h2>
        </Reveal>

        <div className="doctor-grid">
          <Reveal as="article" className="doctor-card">
            <div className="doctor-avatar" aria-hidden="true">RL</div>
            <h3>Dr. Rahul Laturiya</h3>
            <p className="doctor-degree">M.D.S.</p>
            <p>
              One of the two doctors at Laturiya Dental Care, Dr. Rahul has
              been caring for Latur&apos;s smiles on MG Road — opposite
              Ambedkar Park — for years.
            </p>
          </Reveal>

          <Reveal as="article" className="doctor-card">
            <img
              src="/images/doctor-reception.jpg"
              alt="Dr. Shilpa Laturiya at the Laturiya Dental Care reception"
              loading="lazy"
            />
            <h3>Dr. Shilpa Laturiya</h3>
            <p className="doctor-degree">B.D.S.</p>
            <p>
              Dr. Shilpa is a familiar, reassuring face for our patients —
              caring for smiles every day at the clinic, from first visits to
              complete smile transformations.
            </p>
          </Reveal>
        </div>

        <Reveal className="doctor-expertise">
          <strong>Our clinic specialities</strong>
          <div className="doctor-expertise-chips">
            <span>Dental Implants</span>
            <span>Jaw Surgery</span>
            <span>Smile Designing</span>
            <span>Micro Endodontics</span>
          </div>
          <p>20 years of trusted care on MG Road · Rated 4.9★ by 788 patients on Google</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Why choose us ─────────────────────────────────────────────────── */
export function WhyChooseUs() {
  const reasons = [
    {
      icon: '★',
      title: 'Most-reviewed in Latur',
      text: '788 patients have rated us 4.9 stars on Google — the highest review count of any dental clinic in the city.',
    },
    {
      icon: '20',
      title: '20 years of trusted care',
      text: 'Two decades of dental & maxillofacial care, right here on MG Road in Latur.',
    },
    {
      icon: 'tooth',
      title: 'Specialists under one roof',
      text: 'Implants, jaw surgery, smile designing and micro endodontics — complete care at a single clinic.',
    },
    {
      icon: '◎',
      title: 'Results you can see',
      text: 'Real before-and-after cases from our own treatment room, in the Results section below.',
    },
  ];

  return (
    <section id="why-us" className="section why-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Why Laturiya Dental Care</p>
          <h2>Why patients across Latur trust us</h2>
        </Reveal>

        <div className="why-grid">
          {reasons.map((reason) => (
            <Reveal as="article" key={reason.title} className="why-card">
              <div className="why-icon" aria-hidden="true">
                {reason.icon === 'tooth' ? <ToothIcon /> : <span>{reason.icon}</span>}
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Treatments ────────────────────────────────────────────────────── */
const SIGNATURE_SERVICES = [
  {
    title: 'Dental Implants',
    text: 'A precise, permanent replacement for missing teeth — natural look, lasting confidence.',
    idealFor: 'Missing tooth or teeth',
    steps: ['Consultation & planning', 'Implant placement', 'Custom crown fitting'],
    image: '/images/treatment-implant.jpg',
    alt: 'AI-generated image of a dental implant with crown on a dark blue background',
    position: 'center center',
  },
  {
    title: 'Jaw Surgery',
    text: 'Specialist dental & maxillofacial care for jaw alignment, function and facial balance.',
    idealFor: 'Jaw alignment & bite issues',
    steps: ['Detailed assessment', 'Personalised surgery plan', 'Healing & follow-up'],
    image: '/images/treatment-jaw-surgery.jpg',
    alt: 'AI-generated 3D image of a human jawbone with teeth on a dark blue background',
    position: 'center center',
  },
  {
    title: 'Smile Designing',
    text: 'A complete smile makeover planned around your face — because your dream smile is reality.',
    idealFor: 'Chipped, stained or uneven teeth',
    steps: ['Smile analysis', 'Design discussion', 'Treatment & finishing'],
    image: '/images/treatment-smile-designing.jpg',
    alt: 'AI-generated close-up of a beautiful bright smile after smile designing',
    position: 'center 38%',
  },
  {
    title: 'Micro Endodontics',
    text: 'Root canal care under magnification for precise, comfortable and lasting results.',
    idealFor: 'Deep decay or infected teeth',
    steps: ['Magnified canal cleaning', 'Shaping & sealing', 'Protection for the tooth'],
    image: '/images/treatment-micro-endo.jpg',
    alt: 'AI-generated image of a dental operating microscope used for micro endodontics',
    position: '62% center',
  },
];

const MORE_SERVICES = [
  'Root Canal (RCT)',
  'Braces & Aligners',
  'Teeth Whitening',
  'Crowns & Bridges',
  'Dentures',
  'Kids Dentistry',
  'Scaling & Cleaning',
  'Tooth Extraction',
];

export function Treatments() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  const toggleFlip = (index: number) => {
    setFlipped((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Laptops flip on hover (CSS), so a click there must not stick the card.
  // On touch devices a tap toggles the flip on — a second tap flips it back.
  const handleCardClick = (index: number) => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    toggleFlip(index);
  };

  return (
    <section id="treatments" className="section treatments-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our Specialities</p>
          <h2>Treatments that transform smiles, transform lives</h2>
          <p className="flip-tip">
            Hover over a card to flip it — on mobile, just tap the card.
          </p>
        </Reveal>

        <div className="service-grid">
          {SIGNATURE_SERVICES.map((service, i) => (
            <Reveal key={service.title} className="flip-card-wrap">
              <article
                className={`flip-card${flipped[i] ? ' is-flipped' : ''}`}
                tabIndex={0}
                role="button"
                aria-pressed={!!flipped[i]}
                aria-label={`${service.title}: flip card for details`}
                onClick={() => handleCardClick(i)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleFlip(i);
                  }
                }}
              >
                <div className="flip-inner">
                  {/* Front: AI-generated treatment image */}
                  <div className="flip-face flip-front">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      style={{ objectPosition: service.position }}
                    />
                    <div className="flip-front-label">
                      <h3>{service.title}</h3>
                      <span className="flip-badge">Flip ↻</span>
                    </div>
                  </div>

                  {/* Back: treatment details */}
                  <div className="flip-face flip-back">
                    <span className="service-number" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <ToothIcon />
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <span className="flip-ideal">Ideal for: {service.idealFor}</span>
                    <ol className="flip-steps">
                      {service.steps.map((step, stepIndex) => (
                        <li key={step}>
                          <span aria-hidden="true">{stepIndex + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                    <span className="flip-back-badge">Flip back ↺</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="more-services">
          <h3>Complete dental care, under one roof</h3>
          <ul className="service-chips">
            {MORE_SERVICES.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Technology ────────────────────────────────────────────────────── */
export function Technology() {
  return (
    <section id="technology" className="section technology-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Advanced Technology</p>
          <h2>Modern equipment, gentler dentistry</h2>
        </Reveal>

        <div className="tech-grid">
          <Reveal as="article" className="tech-card">
            <img
              src="/images/microscope.jpg"
              alt="Carl Zeiss OPMI ES dental microscope used for micro endodontics"
              loading="lazy"
            />
            <div>
              <h3>Carl Zeiss Microscope</h3>
              <p>
                Our OPMI ES microscope gives a magnified, crystal-clear view
                during root canal treatment — so care is precise and
                predictable.
              </p>
              <ul className="tech-points">
                <li>Carl Zeiss OPMI ES</li>
                <li>Magnified view</li>
                <li>Precise canal care</li>
              </ul>
            </div>
          </Reveal>

          <Reveal as="article" className="tech-card">
            <img
              src="/images/rioscan.jpg"
              alt="RIOscan digital imaging device at Laturiya Dental Care"
              loading="lazy"
            />
            <div>
              <h3>Digital Imaging — RIOscan</h3>
              <p>
                Digital scanning helps us plan your treatment accurately and
                comfortably, with clear images we can show you chairside.
              </p>
              <ul className="tech-points">
                <li>Digital imaging</li>
                <li>Clear chairside visuals</li>
                <li>Planned treatment</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Results ───────────────────────────────────────────────────────── */
const RESULTS = [
  {
    src: '/images/result-implant.jpg',
    alt: 'Dental implant treatment before and after at Laturiya Dental Care',
    title: 'Dental Implants',
    text: 'A missing front tooth restored with precise implant placement — function and natural aesthetics, back.',
  },
  {
    src: '/images/result-smile-closeup.jpg',
    alt: 'Broken front tooth repaired — before and after smile close-up',
    title: 'Smile Restoration',
    text: 'A chipped front tooth rebuilt into a healthy, natural-looking smile.',
  },
  {
    src: '/images/result-designing.jpg',
    alt: 'Smile designing before and after treatment shared by the clinic',
    title: 'Smile Designing',
    text: 'A complete smile transformation, designed around the patient.',
  },
];

export function Results() {
  return (
    <section id="results" className="section results-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Smile Transformations</p>
          <h2>Real treatment, real smiles</h2>
          <p className="section-head-sub">
            Before-and-after cases shared by the clinic. Individual results vary
            — visit us for a plan made for your smile.
          </p>
        </Reveal>

        <div className="results-grid">
          {RESULTS.map((item) => (
            <Reveal as="article" key={item.title} className="result-card">
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="result-caption">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Clinic gallery ────────────────────────────────────────────────── */
export function ClinicGallery() {
  const photos = [
    {
      src: '/images/clinic-front.jpg',
      alt: 'Entrance of Laturiya Dental Care, MG Road, Latur',
      label: 'Visit us on MG Road',
    },
    {
      src: '/images/kids-treatment.jpg',
      alt: 'Doctor treating a young patient at Laturiya Dental Care',
      label: 'Gentle care for kids',
    },
    {
      src: '/images/logo-wall.jpg',
      alt: 'Laturiya Dental Care logo wall listing implants, jaw surgery, smile designing and micro endodontics',
      label: 'Our specialities',
    },
  ];
  return (
    <section id="clinic" className="section clinic-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Inside The Clinic</p>
          <h2>A space designed for your comfort</h2>
        </Reveal>
        <div className="gallery-grid">
          {photos.map((photo) => (
            <Reveal as="article" key={photo.label} className="gallery-card">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <p>{photo.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Reviews ───────────────────────────────────────────────────────── */
export function Reviews() {
  return (
    <section id="reviews" className="section reviews-section" aria-label="Patient reviews">
      <div className="container reviews-inner">
        <Reveal>
          <p className="reviews-stars" aria-hidden="true">★★★★★</p>
          <p className="reviews-score">4.9 <span>/ 5</span></p>
          <h2>Trusted by 788 patients in Latur</h2>
          <p>
            More Google reviews than any other dental clinic in the city — and
            the ratings to match. Thank you, Latur, for every smile you&apos;ve
            trusted us with.
          </p>
          <a className="btn btn-ghost-light" href={MAPS_LINK} target="_blank" rel="noreferrer">
            Read our Google reviews
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ── FAQ ───────────────────────────────────────────────────────────── */
export function Faq() {
  const faqs = [
    {
      q: 'Where is Laturiya Dental Care located?',
      a: 'We are on the 1st Floor of Rathi Town Center, MG Road — opposite Ambedkar Park and near HDFC Bank, in Sawe Wadi, Latur. You will find the Get Directions button in the Visit section below.',
    },
    {
      q: 'What are the clinic timings?',
      a: 'We are open Monday to Saturday, 10:30 AM to 6:00 PM. Sundays the clinic is closed — we recommend booking your slot ahead so it is reserved for you.',
    },
    {
      q: 'How do I book an appointment?',
      a: `Simply call or WhatsApp us on ${PHONE_DISPLAY}, or fill the appointment form below — it opens WhatsApp with your details ready to send. We will confirm your slot on the same chat.`,
    },
    {
      q: 'What treatments do you specialise in?',
      a: 'Our specialities are dental implants, jaw surgery, smile designing and micro endodontics. We also offer root canal treatment, braces & aligners, teeth whitening, crowns & bridges, dentures, kids dentistry, scaling & cleaning, and tooth extraction.',
    },
    {
      q: 'Is root canal treatment done under a microscope here?',
      a: 'Yes — micro endodontics is one of our specialities, and our clinic is equipped with a Carl Zeiss OPMI ES operating microscope. Working under magnification helps us treat canals precisely and carefully.',
    },
    {
      q: 'Do you treat children?',
      a: 'Yes, kids dentistry is part of our care and young patients are treated gently at our clinic. If your child has tooth pain or needs a check-up, book a visit and we will take it from there.',
    },
  ];

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Common Questions</p>
          <h2>Questions patients ask us</h2>
        </Reveal>

        <div className="faq-list">
          {faqs.map((item) => (
            <Reveal key={item.q}>
              <details className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Visit ─────────────────────────────────────────────────────────── */
const HOURS: Array<[string, string]> = [
  ['Monday', '10:30 AM – 6:00 PM'],
  ['Tuesday', '10:30 AM – 6:00 PM'],
  ['Wednesday', '10:30 AM – 6:00 PM'],
  ['Thursday', '10:30 AM – 6:00 PM'],
  ['Friday', '10:30 AM – 6:00 PM'],
  ['Saturday', '10:30 AM – 6:00 PM'],
  ['Sunday', 'Closed'],
];

export function Visit() {
  return (
    <section id="visit" className="section visit-section">
      <div className="container visit-grid">
        <Reveal className="visit-copy">
          <p className="eyebrow">Visit Us</p>
          <h2>Find us on MG Road</h2>
          <address>
            Laturiya Dental Care
            <br />
            1st Floor, Rathi Town Center, MG Road,
            <br />
            opposite Ambedkar Park, near HDFC Bank,
            <br />
            Sawe Wadi, Latur, Maharashtra 413512
          </address>
          <div className="section-ctas">
            <a className="btn btn-primary" href={MAPS_LINK} target="_blank" rel="noreferrer">
              Get Directions
            </a>
            <a className="btn btn-outline" href={PHONE_LINK}>
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>

        <Reveal className="hours-card">
          <h3>Opening Hours</h3>
          <table>
            <tbody>
              {HOURS.map(([day, time]) => (
                <tr key={day} className={time === 'Closed' ? 'is-closed' : ''}>
                  <th scope="row">{day}</th>
                  <td>{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="hours-note">Sundays closed. Walk-ins welcome — appointments preferred.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Appointment ───────────────────────────────────────────────────── */
export function Appointment() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [visitTime, setVisitTime] = useState('Any time');
  const [service, setService] = useState('Dental Implants');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      'Namaste Laturiya Dental Care, I would like to book an appointment.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Treatment: ${service}`,
    ];
    if (age.trim()) lines.push(`Age: ${age.trim()}`);
    if (visitTime !== 'Any time') lines.push(`Preferred time: ${visitTime}`);
    if (date) lines.push(`Preferred date: ${date}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    window.open(`https://wa.me/917350048499?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  };

  const services = [
    ...SIGNATURE_SERVICES.map((s) => s.title),
    ...MORE_SERVICES,
    'Other / Not sure',
  ];

  return (
    <section id="appointment" className="section appointment-section">
      <div className="container appointment-grid">
        <Reveal className="appointment-copy">
          <p className="eyebrow">Book Appointment</p>
          <h2>Ready to smile with confidence?</h2>
          <p>
            Tell us what you need and we&apos;ll confirm your slot on WhatsApp.
            Prefer to talk? Call us at{' '}
            <a href={PHONE_LINK}><strong>{PHONE_DISPLAY}</strong></a> — we&apos;re
            open Monday to Saturday, 10:30 AM to 6:00 PM.
          </p>
          <div className="appointment-contacts">
            <a className="contact-chip" href={PHONE_LINK}>
              <span className="contact-phone-icon" aria-hidden="true">
                <PhoneIcon />
              </span>
              Call the clinic
            </a>
            <a className="contact-chip" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <span className="contact-whatsapp-icon" aria-hidden="true">
                <WhatsAppIcon />
              </span>
              WhatsApp us
            </a>
          </div>
        </Reveal>

        <Reveal>
          <form className="appointment-form" onSubmit={onSubmit}>
            <label>
              Your name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                autoComplete="name"
              />
            </label>
            <label>
              Phone number
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                autoComplete="tel"
                inputMode="tel"
              />
            </label>
            <div className="form-row">
              <label>
                Age <span className="optional">(optional)</span>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Age"
                  inputMode="numeric"
                />
              </label>
              <label>
                Preferred time <span className="optional">(optional)</span>
                <select value={visitTime} onChange={(e) => setVisitTime(e.target.value)}>
                  <option>Any time</option>
                  <option>Morning (10:30 AM – 1 PM)</option>
                  <option>Afternoon (1 PM – 6 PM)</option>
                </select>
              </label>
            </div>
            <label>
              Treatment
              <select value={service} onChange={(e) => setService(e.target.value)}>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Preferred date <span className="optional">(optional)</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
              Anything we should know? <span className="optional">(optional)</span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. tooth pain since 2 days"
                rows={3}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-block">
              Confirm on WhatsApp
            </button>
            <p className="form-note">
              Submitting opens WhatsApp with your details pre-filled — just press send. Nothing is stored on this page.
            </p>
            <div className="appointment-whatsapp-row">
              <a
                className="appointment-whatsapp-logo"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with Laturiya Dental Care on WhatsApp"
                title="WhatsApp par baat karein"
              >
                <WhatsAppIcon />
              </a>
              <p>
                <strong>Prefer WhatsApp?</strong>
                <br />
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                  Chat with us directly — {PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Footer ────────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img src="/images/logo.png" alt="Laturiya Dental Care logo" />
            <div>
              <strong>Laturiya Dental Care</strong>
              <small>Dream Smile is Reality</small>
            </div>
          </div>
          <p>
            1st Floor, Rathi Town Center, MG Road, opposite Ambedkar Park,
            near HDFC Bank, Sawe Wadi, Latur, Maharashtra 413512
          </p>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          <a href="#about">About</a>
          <a href="#doctors">Doctors</a>
          <a href="#treatments">Treatments</a>
          <a href="#results">Results</a>
          <a href="#appointment">Book an Appointment</a>
          <a href="#faq">FAQ</a>
          <a href="#visit">Visit Us</a>
        </nav>
        <div>
          <h3>Contact</h3>
          <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={MAPS_LINK} target="_blank" rel="noreferrer">Google Maps</a>
          <p className="footer-hours">Mon–Sat · 10:30 AM – 6:00 PM<br />Sunday · Closed</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Laturiya Dental Care, Latur. All rights reserved.</p>
        <p>4.9★ · 788 Google reviews · 20 years of trusted care</p>
      </div>
    </footer>
  );
}

