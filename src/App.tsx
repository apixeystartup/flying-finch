import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { BreakdownModal } from './components/BreakdownModal';
import { Header } from './components/Header';
import { PortfolioModal } from './components/PortfolioModal';
import { ResilientImage } from './components/ResilientImage';
import { ShowreelModal } from './components/ShowreelModal';
import {
  HERO_SLIDES,
  PORTFOLIO_PROJECTS,
  SERVICES,
  STUDIO_IMAGES,
  type PortfolioProject,
  type ServiceItem,
} from './data/studioData';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  // Contact form state
  const [inquiryTopic, setInquiryTopic] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (isCarouselPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquire = useCallback(
    (topic: string) => {
      setInquiryTopic(topic);
      setSubmittedName(null);
      setMessage((prev) =>
        prev.trim() ? prev : `Interested in ${topic}. Looking to discuss sequence scope and timeline.`
      );
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('info@flyingfinch.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard API is restricted in sandboxed iframe
      setCopiedEmail(false);
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim()) {
      const phonePattern = /^[+\d\s().-]{7,20}$/;
      if (!phonePattern.test(phone.trim())) {
        nextErrors.phone = 'Please enter a valid phone number.';
      }
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a few details about your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedName(null);
      return;
    }

    setErrors({});
    setSubmittedName(name.trim());
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setInquiryTopic('');
  };

  const featuredProjects = PORTFOLIO_PROJECTS.filter((project) => project.featured);
  const currentSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <main className="flex-1 w-full bg-surface">
        {/* HERO SECTION */}
        <section
          id="home"
          aria-label="Home"
          aria-roledescription="carousel"
          className="relative mx-auto max-w-7xl min-h-screen overflow-hidden flex flex-col justify-between"
        >
          {/* Crossfading Carousel Background Frames */}
          <div className="absolute inset-0 bg-surface" aria-live="polite">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeSlideIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-[opacity,transform] duration-1000 ease-out motion-reduce:transition-none ${
                    isActive
                      ? 'opacity-100 scale-100 z-0'
                      : 'opacity-0 scale-105 z-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={slide.image}
                    alt={slide.alt}
                    fallbackLabel={slide.caption}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              );
            })}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-surface/35 pointer-events-none z-[1]" />

          <Header onNavigate={scrollToSection} />

          {/* Hero Copy & Carousel Controls */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 px-gutter-lg lg:px-12 pt-24 pb-12 lg:pb-16">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3 font-label text-label-sm text-on-surface/80 uppercase">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span>{currentSlide.kicker}</span>
              </div>

              <h1 className="font-headline text-display-hero-mobile lg:text-display-hero text-on-surface uppercase text-balance">
                Make
                <br />
                Believe.
              </h1>

              <p className="mt-6 max-w-md font-body text-body-md text-on-surface/80 text-pretty">
                We shape impossible worlds into images that feel real.
              </p>

              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('portfolio');
                }}
                className="mt-8 inline-flex items-center gap-3 border border-on-surface/60 px-5 py-3 font-label text-label-sm text-on-surface uppercase hover:bg-primary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span>Explore our work</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  south_east
                </span>
              </a>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-5">
              {/* Carousel Controls */}
              <div
                className="flex flex-col items-start lg:items-end gap-2.5"
                role="group"
                aria-label="Hero slide controls"
              >
                <div className="flex items-center gap-3">
                  <span className="font-label text-label-sm text-on-surface/75 uppercase">
                    {currentSlide.caption}
                  </span>
                  <span className="font-label text-label-sm text-on-surface/60 tabular-nums">
                    0{activeSlideIndex + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-1">
                    {HERO_SLIDES.map((slide, index) => {
                      const isActive = index === activeSlideIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveSlideIndex(index)}
                          aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                          aria-current={isActive ? 'true' : undefined}
                          className={`h-1 transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                            isActive
                              ? 'w-8 bg-primary'
                              : 'w-4 bg-on-surface/35 hover:bg-on-surface/70'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous hero background"
                    className="w-8 h-8 border border-on-surface/40 bg-surface/40 text-on-surface flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsCarouselPaused((prev) => !prev)}
                    aria-label={isCarouselPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
                    className="w-8 h-8 border border-on-surface/40 bg-surface/40 text-on-surface flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      {isCarouselPaused ? 'play_arrow' : 'pause'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next hero background"
                    className="w-8 h-8 border border-on-surface/40 bg-surface/40 text-on-surface flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="hidden lg:flex items-center gap-2 font-label text-label-sm text-on-surface/70 uppercase hover:text-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span>Scroll to explore</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_downward
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 01 / ABOUT US */}
        <section
          id="about"
          aria-label="About us"
          className="reveal-section mx-auto max-w-7xl px-gutter-lg lg:px-12 py-20 lg:py-24"
        >
          <div className="relative min-h-[520px] sm:min-h-[560px] w-full overflow-hidden rounded-lg border border-outline-variant/60 flex flex-col justify-between p-6 sm:p-10 lg:p-14 group">
            <ResilientImage
              src={STUDIO_IMAGES.serviceRotoAfter}
              alt="Artist-led visual effects frame"
              fallbackLabel="Artist-Led VFX Frame"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-media-hover group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/75 to-surface/30 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/20 to-surface/40 pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Frame Markers */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="border border-on-surface/50 bg-surface/65 backdrop-blur-xs px-3 py-1.5 font-label text-label-sm text-on-surface uppercase whitespace-nowrap">
                Artist-Led VFX
              </span>

              <button
                type="button"
                onClick={() => setActiveService(SERVICES[0])}
                aria-label="Inspect behind the frame VFX breakdown"
                className="inline-flex items-center gap-2 border border-on-surface/40 bg-surface/65 backdrop-blur-xs px-3.5 py-1.5 font-label text-label-sm text-on-surface uppercase hover:bg-primary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span>Behind the frame</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  center_focus_strong
                </span>
              </button>
            </div>

            {/* Overlaid Editorial Content */}
            <div className="relative z-10 mt-16 sm:mt-24">
              <div className="max-w-2xl">
                <p className="mb-4 font-label text-label-sm text-on-surface/80 uppercase">
                  01 / About Us
                </p>
                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface text-balance">
                  The invisible work
                  <br />
                  behind the image.
                </h2>
                <p className="mt-5 max-w-lg font-body text-body-lg text-on-surface/85 text-pretty">
                  From first cleanup to final composite, we make every effect serve the story.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-on-surface/20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
                  <div>
                    <span className="font-label text-label-sm text-on-surface/70 uppercase">
                      Craft
                    </span>
                    <p className="mt-2 font-body text-body-md text-on-surface">Frame by frame</p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-on-surface/70 uppercase">
                      Process
                    </span>
                    <p className="mt-2 font-body text-body-md text-on-surface">Artist-led</p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-on-surface/70 uppercase">
                      Focus
                    </span>
                    <p className="mt-2 font-body text-body-md text-on-surface">Story first</p>
                  </div>
                </div>

                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  className="inline-flex items-center gap-2 font-body text-body-md text-on-surface hover:text-on-surface-variant transition-colors duration-state-change whitespace-nowrap self-start lg:self-end focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <span>Explore our craft</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / WHAT WE DO (SERVICES) */}
        <section
          id="services"
          aria-label="Our services"
          className="reveal-section mx-auto max-w-7xl px-gutter-lg lg:px-12 py-20 lg:py-24"
        >
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="mb-4 font-label text-label-sm text-on-surface-variant uppercase">
                02 / What We Do
              </p>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Our services
              </h2>
            </div>
            <span className="hidden sm:inline-flex rounded-full border border-outline-variant px-4 py-2 font-label text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0">
              Craft in every frame
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveService(service)}
                aria-label={service.ariaLabel}
                className="block group text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-lg"
              >
                <div className="h-64 sm:h-80 rounded-lg overflow-hidden bg-surface-container">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover transition-transform duration-media-hover group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-label text-label-lg text-on-surface-variant uppercase transition-colors duration-state-change group-hover:text-on-surface">
                  {service.title}
                </h3>
              </button>
            ))}
          </div>
        </section>

        {/* 03 / SELECTED WORK (PORTFOLIO) */}
        <section
          id="portfolio"
          aria-label="Our portfolio"
          className="reveal-section mx-auto max-w-7xl px-gutter-lg lg:px-12 py-20 lg:py-24"
        >
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="mb-4 font-label text-label-sm text-on-surface-variant uppercase">
                03 / Selected Work
              </p>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Our portfolio
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedProject(null);
                setShowArchive(true);
              }}
              className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant uppercase hover:text-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            >
              <span>View more</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                north_east
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  setShowArchive(false);
                  setSelectedProject(project);
                }}
                aria-label={`Portfolio project: ${project.title}`}
                className="relative block text-left h-96 sm:h-[460px] rounded-lg overflow-hidden group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackLabel={project.title}
                  className="w-full h-full object-cover transition-transform duration-media-hover group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/85 via-surface/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between text-on-surface">
                  <div>
                    <span className="font-label text-label-sm text-on-surface/80 uppercase">
                      {project.category}
                    </span>
                    <h3 className="mt-2 font-headline text-headline-sm text-on-surface">
                      {project.title}
                    </h3>
                  </div>
                  <span
                    className="material-symbols-outlined text-body-lg transition-transform duration-state-change group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  >
                    north_east
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 04 / WHY WE DIFFER */}
        <section
          id="difference"
          aria-label="Why we differ"
          className="reveal-section relative mx-auto max-w-7xl h-96 sm:h-[460px] overflow-hidden"
        >
          <ResilientImage
            src={STUDIO_IMAGES.heroShowreel}
            alt="Flying Finch AI-native VFX pipeline showcase"
            fallbackLabel="Flying Finch Showreel"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/85 via-surface/35 to-surface/20 pointer-events-none" />

          <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 flex items-end gap-5 text-on-surface pr-24">
            <span className="hidden sm:block w-px h-16 bg-on-surface/70" aria-hidden="true" />
            <div>
              <p className="mb-3 font-label text-label-sm text-on-surface/80 uppercase">
                04 / Why We Differ
              </p>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface text-balance">
                Craft that makes
                <br />
                the impossible feel real.
              </h2>
            </div>
          </div>

          <button
            id="play-reel-btn"
            type="button"
            onClick={() => setIsReelOpen(true)}
            aria-label="Play Flying Finch showreel"
            className="absolute top-1/2 -translate-y-1/2 right-8 sm:right-12 w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-on-surface/70 bg-surface/30 text-on-surface flex items-center justify-center transition-transform duration-state-change hover:scale-105 hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span
              className="material-symbols-outlined text-headline-sm"
              aria-hidden="true"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              play_arrow
            </span>
          </button>
        </section>

        {/* 05 / CONTACT */}
        <section
          id="contact"
          aria-label="Contact us"
          className="reveal-section mx-auto max-w-7xl px-gutter-lg lg:px-12 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
        >
          <div className="lg:col-span-5">
            <p className="mb-5 font-label text-label-sm text-on-surface-variant uppercase">
              05 / Contact
            </p>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface max-w-lg text-balance">
              Have a world
              <br />
              to build?
            </h2>
            <p className="mt-6 font-body text-body-md text-on-surface-variant">
              Tell us a little about your project.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="mailto:info@flyingfinch.com"
                className="inline-flex items-center gap-2 font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span>info@flyingfinch.com</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface border border-outline-variant px-2.5 py-1 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                {copiedEmail ? 'Copied' : 'Copy email'}
              </button>
            </div>

            {inquiryTopic && (
              <div className="mt-8 pt-5 border-t border-outline-variant flex items-center justify-between gap-4">
                <div className="font-body text-body-md text-on-surface">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Selected Scope
                  </span>
                  <span className="mt-1 block">{inquiryTopic}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInquiryTopic('')}
                  className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface whitespace-nowrap"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <label className="flex flex-col gap-2">
              <span className="font-body text-body-md text-on-surface">Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                className="w-full rounded-sm border border-outline-variant bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {errors.name && (
                <span className="font-body text-label-lg text-accent">{errors.name}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-body text-body-md text-on-surface">Email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                className="w-full rounded-sm border border-outline-variant bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {errors.email && (
                <span className="font-body text-label-lg text-accent">{errors.email}</span>
              )}
            </label>

            <label className="sm:col-span-2 flex flex-col gap-2">
              <span className="font-body text-body-md text-on-surface">Mobile number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+1 555 000 0000"
                aria-invalid={Boolean(errors.phone)}
                className="w-full rounded-sm border border-outline-variant bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {errors.phone && (
                <span className="font-body text-label-lg text-accent">{errors.phone}</span>
              )}
            </label>

            <label className="sm:col-span-2 flex flex-col gap-2">
              <span className="font-body text-body-md text-on-surface">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="A few details about your project…"
                aria-invalid={Boolean(errors.message)}
                className="w-full rounded-sm border border-outline-variant bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {errors.message && (
                <span className="font-body text-label-lg text-accent">{errors.message}</span>
              )}
            </label>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 border border-on-surface/60 bg-primary text-on-primary px-6 py-3 font-label text-label-sm uppercase hover:bg-surface hover:text-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span>Send message</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </button>

              {submittedName && (
                <span
                  id="form-status"
                  className="font-body text-body-md text-on-surface-variant"
                  role="status"
                >
                  Thanks, {submittedName} — your message is ready.
                </span>
              )}
            </div>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-7xl border-t border-outline-variant px-gutter-lg lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-label text-label-sm text-on-surface-variant">
        <span>FLYING FINCH © 2025</span>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="inline-flex items-center gap-2 hover:text-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          <span>Back to top</span>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            arrow_upward
          </span>
        </a>
      </footer>

      {/* Interactive Modals */}
      <ShowreelModal isOpen={isReelOpen} onClose={() => setIsReelOpen(false)} />

      <BreakdownModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onInquire={handleInquire}
      />

      <PortfolioModal
        selectedProject={selectedProject}
        showArchive={showArchive}
        onSelectProject={(project) => setSelectedProject(project)}
        onClose={() => {
          setSelectedProject(null);
          setShowArchive(false);
        }}
        onInquire={handleInquire}
      />
    </div>
  );
}
