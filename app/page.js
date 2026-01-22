"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// Icons as components
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20,6 9,17 4,12"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6,9 12,15 18,9"/>
  </svg>
);

const StarIcon = ({ fill = "currentColor" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={fill} stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

// Navbar Component
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#team", label: "Our Team" },
    { href: "#membership", label: "Membership" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <Link href="#home" className="nav-logo">
          <Image src="/logo.png" alt="Vets4Pets Logo" width={140} height={40} priority />
        </Link>

        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#book" className="btn btn-primary nav-cta" onClick={() => setMenuOpen(false)}>
              Book Appointment
            </Link>
          </li>
        </ul>

        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12,6 12,12 16,14"/>
            </svg>
            24/7 Emergency Care Available
          </div>

          <h1>Expert <span>Veterinary Care</span> For Your Beloved Pets</h1>

          <p className="hero-subtitle">
            Compassionate and professional pet healthcare by Dr. Mallikarjuna Rentala & team.
            Trusted by pet parents in Hyderabad since 2018.
          </p>

          <div className="hero-ctas">
            <Link href="#book" className="btn btn-primary btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Book Appointment
            </Link>
            <a href="tel:+918500192734" className="btn btn-secondary btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Call Now
            </a>
            <a href="https://wa.me/918500192734?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          <div className="hero-features">
            <div className="hero-feature">
              <CheckIcon />
              <span>6+ Years Experience</span>
            </div>
            <div className="hero-feature">
              <CheckIcon />
              <span>Modern Equipment</span>
            </div>
            <div className="hero-feature">
              <CheckIcon />
              <span>Affordable Care</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <Image
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop&crop=faces"
            alt="Happy dog at vet clinic"
            width={500}
            height={500}
            priority
            style={{ borderRadius: '16px' }}
          />
        </div>
      </div>
    </section>
  );
}

// Pets Section
function PetsSection() {
  const pets = [
    { name: "Dogs", emoji: "🐕", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=200&fit=crop" },
    { name: "Cats", emoji: "🐈", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=200&fit=crop" },
    { name: "Rabbits", emoji: "🐇", image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=300&h=200&fit=crop" },
    { name: "Birds", emoji: "🦜", image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=300&h=200&fit=crop" },
    { name: "Livestock", emoji: "🐄", image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=300&h=200&fit=crop" },
  ];

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Pets We Treat</h2>
          <p>Comprehensive care for all your beloved companions</p>
        </div>
        <div className="pets-grid">
          {pets.map((pet) => (
            <div key={pet.name} className="pet-card">
              <div className="pet-card-image">
                <Image src={pet.image} alt={pet.name} width={300} height={200} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="pet-card-content">
                <span className="pet-emoji">{pet.emoji}</span>
                <h4>{pet.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const services = [
    { image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=400&h=250&fit=crop", title: "Emergency Vet Care", desc: "24/7 emergency services for critical pet health situations. We're always here when your pet needs us most." },
    { image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=250&fit=crop", title: "Pet Diagnostics", desc: "Complete blood profile (CBP), Liver Function Test (LFT), and Kidney Function Test (KFT) for accurate diagnosis." },
    { image: "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=400&h=250&fit=crop", title: "Pet Food & Pharmacy", desc: "Quality pet food, medicines, and supplements. One-stop shop for all your pet's nutritional needs." },
    { image: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=400&h=250&fit=crop", title: "Vaccination & Deworming", desc: "Essential vaccinations and deworming schedules to protect your pets from diseases and parasites." },
    { image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=250&fit=crop", title: "Dog Neutering", desc: "Safe castration and spaying procedures performed by experienced veterinary surgeons." },
    { image: "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?w=400&h=250&fit=crop", title: "Phone & WhatsApp Advice", desc: "Get expert guidance on keeping your pets healthy through phone consultation and WhatsApp support." },
    { image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=250&fit=crop", title: "Fitness Certificates", desc: "Official fitness certificates for dogs and cats required for travel and other purposes." },
    { image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=250&fit=crop", title: "Preventive Health Care", desc: "Regular check-ups and preventive measures to ensure your pet's long-term health and well-being." },
    { image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=250&fit=crop", title: "Disinfection & Hygiene", desc: "Professional cleaning and hygiene services to maintain a healthy environment for your pets." },
  ];

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Pet Care Services</h2>
          <p>Complete veterinary services to keep your pets healthy and happy</p>
        </div>
        <div className="grid grid-3">
          {services.map((service) => (
            <div key={service.title} className="service-card-img">
              <div className="service-card-image">
                <Image src={service.image} alt={service.title} width={400} height={200} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="service-card-content">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  const stats = [
    { value: "24/7", label: "Available" },
    { value: "6+", label: "Years Exp." },
    { value: "5000+", label: "Happy Pets" },
    { value: "100%", label: "Dedication" },
  ];

  const missions = [
    "We are prompt, polite, and pro-active with our clients",
    "We always try to offer excellence in service",
    "We are always honest, transparent, and ethical",
    "We are knowledge-driven in our approach",
    "Application of modern medicine to better serve your family",
  ];

  return (
    <section className="section section-primary" id="about">
      <div className="container">
        <div className="about-container">
          <div className="about-image">
            <Image
              src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=500&h=600&fit=crop"
              alt="Veterinary clinic interior"
              width={500}
              height={600}
              style={{ borderRadius: '16px' }}
            />
            <div className="about-badge">
              <strong>6+</strong>
              <span>Years of Trust</span>
            </div>
          </div>

          <div className="about-content">
            <h2>Why Choose Vets4Pets?</h2>
            <p>
              Vets4Pets was started by Dr. Mallikarjuna Rentala in May 2018 with a vision to provide
              dedicated, sympathetic, and complete pet care and diagnostic services. We treat every pet
              with the same sympathy that we would expect for our own pets.
            </p>

            <div className="about-stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <h4 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Our Mission</h4>
            <ul className="mission-list">
              {missions.map((mission) => (
                <li key={mission}>
                  <CheckIcon />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="section-header">
          <h2>Meet Our Expert</h2>
          <p>Caring professionals dedicated to your pet&apos;s health</p>
        </div>

        <div className="doctor-card">
          <div className="doctor-image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div className="doctor-info">
            <h3>Dr. Mallikarjuna Rentala</h3>
            <p className="doctor-role">Founder & Lead Veterinarian</p>
            <p className="doctor-bio">
              With over 6 years of experience in veterinary medicine, Dr. Mallikarjuna founded
              Vets4Pets in 2018 with a commitment to providing compassionate, high-quality care
              for all pets in the Hyderabad community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Membership Section
function MembershipSection() {
  const cards = [
    {
      name: "Pet Card",
      desc: "Essential coverage for your pet's basic needs",
      benefits: [
        "Vaccinations and deworming included",
        "One-time free health check-up",
        "Scheduled free veterinary visits",
        "One-time free Complete Blood Test when required",
        "Any time support",
      ],
      featured: false,
    },
    {
      name: "Vet Card",
      desc: "Comprehensive coverage with premium benefits",
      benefits: [
        "Vaccinations and dewormings included",
        "One-time free health check-up",
        "Scheduled free veterinary visits",
        "Free CBC, Kidney Profile & Liver Function Test",
        "Any time support with priority response",
      ],
      featured: true,
    },
  ];

  return (
    <section className="section section-alt" id="membership">
      <div className="container">
        <div className="section-header">
          <h2>Membership Plans</h2>
          <p>Save more with our exclusive membership cards</p>
        </div>

        <div className="membership-grid">
          {cards.map((card) => (
            <div key={card.name} className={`membership-card ${card.featured ? "featured" : ""}`}>
              <div className="membership-header">
                <h3>{card.name}</h3>
                <p>{card.desc}</p>
              </div>
              <ul className="membership-benefits">
                {card.benefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckIcon />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="membership-cta">
                <Link href="#book" className={`btn ${card.featured ? "btn-primary" : "btn-secondary"}`}>
                  Get {card.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Google Reviews Marquee Section
function GoogleReviewsSection() {
  const reviews = [
    {
      id: 1,
      text: "I visited this pet clinic two days ago for my puppy's vaccination, the staff was very good. Very hygienic, clean and also very affordable prices.",
      name: "Satisfied Customer",
      rating: 5,
      date: "2 months ago",
      avatar: "S"
    },
    {
      id: 2,
      text: "I visited Vet4Pets after taking my puppy to another vet... The recovery has been outstanding. Best treatment for our puppies.",
      name: "Happy Pet Parent",
      rating: 5,
      date: "3 months ago",
      avatar: "H"
    },
    {
      id: 3,
      text: "I recently visited this clinic with my dog and the experience was outstanding from start to finish. The staff was extremely welcoming and compassionate.",
      name: "Local Guide",
      rating: 5,
      date: "1 month ago",
      avatar: "L"
    },
    {
      id: 4,
      text: "I recently visited this pet hospital and truly appreciate the staff for their wonderful treatment. The way they provided clear explanations was excellent.",
      name: "Pet Owner",
      rating: 5,
      date: "4 months ago",
      avatar: "P"
    },
    {
      id: 5,
      text: "Had a very positive experience during my visit. The team was attentive and caring throughout, ensuring my pet felt comfortable.",
      name: "Regular Client",
      rating: 5,
      date: "5 months ago",
      avatar: "R"
    },
    {
      id: 6,
      text: "Good service, and good behavior, and nice staff and doctors 😍😍",
      name: "Google Reviewer",
      rating: 5,
      date: "1 week ago",
      avatar: "G"
    },
  ];

  return (
    <section className="section section-alt overflow-hidden" id="reviews">
      <div className="container">
        <div className="section-header">
          <h2>Google Reviews</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-gray-500 text-lg">Rated 4.9 on Google Maps</span>
          </div>
        </div>

        <div className="reviews-slider-container">
            <div className="reviews-slider">
              {[...reviews, ...reviews].map((review, index) => (
                <div key={`${review.id}-${index}`} className="review-slide">
                  <div className="google-review-card">
                    <div className="review-header">
                      <div className="google-avatar">{review.avatar}</div>
                      <div>
                        <h4>{review.name}</h4>
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} fill={i < review.rating ? "#FFC107" : "#E0E0E0"} />
                          ))}
                        </div>
                      </div>
                      {/* Using standard img tag as per user request snippet for the google logo logic */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="google-logo" />
                    </div>
                    <p className="review-text">&quot;{review.text}&quot;</p>
                    <span className="review-date">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        
        <div className="text-center mt-8">
           <a href="https://maps.app.goo.gl/v7c4r7zNSLw2CzWm9" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
             View All Reviews
           </a>
        </div>
      </div>
    </section>
  );
}

// Photo Gallery Section
function GallerySection() {
  const images = [
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop", alt: "Clinic Front" },
    { src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=400&fit=crop", alt: "Treatment Room" },
    { src: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=600&h=400&fit=crop", alt: "Pet Shop Shelves" },
    { src: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&h=400&fit=crop", alt: "Happy Dog" },
    { src: "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?w=600&h=400&fit=crop", alt: "Vet Consultation" },
    { src: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=600&h=400&fit=crop", alt: "Pet Accessories" },
  ];

  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section-header">
          <h2>Our Clinic & Store</h2>
          <p>A peek inside Vet4Pets - Clean, stocked, and ready to serve</p>
        </div>
        <div className="grid grid-3">
          {images.map((img, idx) => (
            <div key={idx} className="overflow-hidden rounded-xl shadow-md h-64 relative group">
              <Image 
                src={img.src} 
                alt={img.alt} 
                width={600} 
                height={400} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { q: "What are your clinic timings?", a: "We are open daily from 9:30 AM to 8:30 PM. We are open on all days of the week. For appointments outside these hours in case of emergency, please call us immediately." },
    { q: "Do you provide home visit services?", a: "Yes, we provide home visit services for pets that are difficult to transport or for pet parents who prefer at-home consultations. Please call or WhatsApp us to schedule a home visit within our service areas in Hyderabad." },
    { q: "What payment methods do you accept?", a: "We accept cash, all major credit/debit cards, UPI payments (Google Pay, PhonePe, Paytm), and bank transfers. Payment is due at the time of service unless you have a membership plan." },
    { q: "How do I become a member?", a: "You can sign up for our Pet Card or Vet Card membership at the clinic or by contacting us via phone/WhatsApp. Memberships include vaccinations, health check-ups, and priority support. Ask our staff about current pricing and offers." },
    { q: "What should I bring for my pet's first visit?", a: "Please bring any previous medical records, vaccination certificates, and information about your pet's diet, medications, and any symptoms or concerns. For dogs, please bring them on a leash, and for cats, use a carrier for safety." },
  ];

  return (
    <section className="section section-alt" id="faq">
      <div className="container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions</p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${activeIndex === index ? "active" : ""}`}>
              <button className="faq-question" onClick={() => setActiveIndex(activeIndex === index ? null : index)}>
                {faq.q}
                <ChevronDownIcon />
              </button>
              <div className="faq-answer">
                <div className="faq-answer-content">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section with Form
function ContactSection() {
  const [formData, setFormData] = useState({
    ownerName: "", phone: "", petName: "", petType: "", service: "", date: "", time: "", message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    let message = `*New Appointment Request*%0A%0A`;
    message += `*Owner:* ${formData.ownerName}%0A`;
    message += `*Phone:* ${formData.phone}%0A`;
    message += `*Pet Name:* ${formData.petName}%0A`;
    message += `*Pet Type:* ${formData.petType}%0A`;
    message += `*Service:* ${formData.service}%0A`;
    if (formData.date) message += `*Preferred Date:* ${formData.date}%0A`;
    if (formData.time) message += `*Preferred Time:* ${formData.time}%0A`;
    if (formData.message) message += `*Notes:* ${formData.message}%0A`;

    window.open(`https://wa.me/918500192734?text=${message}`, "_blank");
    setFormData({ ownerName: "", phone: "", petName: "", petType: "", service: "", date: "", time: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>We&apos;re here to help your pets live their best lives</p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <h4>Visit Us</h4>
                <p>Circle 21, H.No:4-161/990,<br/>Junction, near 3 monkey,<br/>Pragathi Nagar, Hyderabad - 500090</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <h4>Call Us</h4>
                <p><a href="tel:+918500192734">+91 8500192734</a></p>
                <p style={{ fontSize: "0.875rem", color: "var(--gray-500)" }}>Available 24/7</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <h4>Email Us</h4>
                <p><a href="mailto:malli.bds@gmail.com">malli.bds@gmail.com</a></p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon" style={{ background: "#25D366" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <h4>WhatsApp</h4>
                <p><a href="https://wa.me/918500192734" target="_blank" rel="noopener noreferrer">Chat with us instantly</a></p>
              </div>
            </div>

            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12975.39408643806!2d78.36932470129737!3d17.51938023199995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9266e7cd15af%3A0x6b6e4e08c4a5c36!2sVet4Pets%20-%20Pet%20store%2FPet%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vets4Pets Location"
              />
            </div>
          </div>

          <div className="contact-form" id="book">
            <h3>Book an Appointment</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="ownerName">Your Name *</label>
                  <input type="text" id="ownerName" name="ownerName" required placeholder="Enter your name" value={formData.ownerName} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" required placeholder="+91 XXXXXXXXXX" value={formData.phone} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="petName">Pet&apos;s Name *</label>
                  <input type="text" id="petName" name="petName" required placeholder="Your pet's name" value={formData.petName} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="petType">Pet Type *</label>
                  <select id="petType" name="petType" required value={formData.petType} onChange={handleChange}>
                    <option value="">Select pet type</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="bird">Bird</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="service">Service Required *</label>
                <select id="service" name="service" required value={formData.service} onChange={handleChange}>
                  <option value="">Select a service</option>
                  <option value="checkup">General Check-up</option>
                  <option value="vaccination">Vaccination</option>
                  <option value="emergency">Emergency Care</option>
                  <option value="diagnostics">Diagnostics (Blood Tests)</option>
                  <option value="neutering">Neutering/Spaying</option>
                  <option value="grooming">Grooming</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input type="date" id="date" name="date" min={today} value={formData.date} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time</label>
                  <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Additional Notes</label>
                <textarea id="message" name="message" placeholder="Describe your pet's symptoms or any specific concerns..." value={formData.message} onChange={handleChange}></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                  <path d="M9 16l2 2 4-4"/>
                </svg>
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="#" className="nav-logo" style={{ color: "white" }}>
              <Image src="/logo.png" alt="Vets4Pets Logo" width={140} height={40} />
            </Link>
            <p>Providing compassionate, high-quality veterinary care for your beloved pets since 2018. Available 24/7 for all your pet healthcare needs.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://wa.me/918500192734" aria-label="WhatsApp">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="#home">Home</Link></li>
              <li><Link href="#services">Services</Link></li>
              <li><Link href="#about">About Us</Link></li>
              <li><Link href="#team">Our Team</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              <li><Link href="#services">Emergency Care</Link></li>
              <li><Link href="#services">Pet Diagnostics</Link></li>
              <li><Link href="#services">Vaccinations</Link></li>
              <li><Link href="#services">Pet Surgery</Link></li>
              <li><Link href="#services">Health Certificates</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact Info</h4>
            <ul>
              <li>📍 Circle 21, Pragathi Nagar, HYD</li>
              <li>📞 <a href="tel:+918500192734">+91 85001 92734</a></li>
              <li>📧 <a href="mailto:contact@vets4pets.in">contact@vets4pets.in</a></li>
              <li>⏰ Daily 9:30 AM - 8:30 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2018 - 2026 Vets4Pets. All rights reserved.</p>
          <p>Service Areas: Hyderabad, Kukatpally, Pragati Nagar</p>
        </div>
      </div>
    </footer>
  );
}

// WhatsApp Float Button
function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/918500192734?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20your%20services"
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

// Main Page Component
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PetsSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <MembershipSection />
        <GallerySection />
        <GoogleReviewsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
