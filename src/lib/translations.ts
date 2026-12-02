export type Language = 'en' | 'it';

export const translations = {
    en: {
        nav: {
            home: 'Home',
            services: 'Services',
            airports: 'Airports',
            cities: 'Cities',
            routes: 'Routes',
            tours: 'Tours',
            borders: 'Borders',
            about: 'About',
            contact: 'Contact',
            blog: 'Blog',
            getQuote: 'Get Quote',
            getQuoteShort: 'Quote',
            viewAllServices: 'View All Services →',
            viewAllAirports: 'View All Airports →',
            viewAllCities: 'View All Cities →',
            topItalianAirports: 'Top Italian Airports',
            topItalianCities: 'Top Italian Cities',
            bookNow: 'Book Now',
        },
        hero: {
            line1: 'Private Transfers',
            line2: 'Across Italy & Beyond',
            // The service range, as a scannable line under the H1. This is
            // what tells a visitor in one glance that we are not only an
            // airport service.
            services: 'Airport • Hotel • City-to-City • Cross-Border • Cruise Port • Day Trips',
            tagline1: 'Discover convenient private transfer options across Italy and beyond.',
            tagline2: 'From airport pickups and hotel transfers to intercity journeys, international routes, cruise port transfers and private day trips.',
            cta: 'RESERVE YOUR RIDE',
        },
        whyChooseUs: {
            badge: 'The Italy Taxi Service Edge',
            heading: 'Why Choose Our',
            headingHighlight: 'Private Transfers',
            headingEnd: 'in Italy',
            description: 'Experience reliable, taxi airport and city transfers across Italy with professional drivers and fixed pricing.',
            features: [
                {
                    title: 'Licensed & Professional Drivers',
                    desc: 'All our drivers are fully licensed, English-speaking, and trained to provide taxi service.',
                },
                {
                    title: '24/7 Availability',
                    desc: 'Airport pickups and city transfers available anytime, day or night.',
                },
                {
                    title: 'Meet & Greet Service',
                    desc: 'Your driver will wait with your name sign at the airport arrivals hall.',
                },
                {
                    title: 'Coverage Across Italy',
                    desc: 'From Rome to Milan, Venice to Florence — we cover all major cities and airports.',
                },
            ],
        },
        services: {
            badge: 'What We Offer',
            heading: 'Our Services',
            learnMore: 'Learn more about',
            items: [
                {
                    title: 'Airport Transfers',
                    description: 'Reliable transfers to and from all major Italian airports with meet & greet service.',
                },
                {
                    title: 'City to City Transfers',
                    description: "Seamless point-to-point travel between Italy's most famous cities in professional cabs.",
                },
                {
                    title: 'Hotel Transfers',
                    description: 'Pickup and drop-off from any hotel, Airbnb, or resort across the Italian peninsula.',
                },
                {
                    title: 'Business / Corporate',
                    description: 'Executive-class taxi services tailored for corporate meetings and important events.',
                },
                {
                    title: 'Hourly Taxi Service',
                    description: 'Enjoy complete flexibility with a private driver at your disposal for several hours.',
                },
                {
                    title: 'Wedding Transfers',
                    description: 'Make your special day more elegant with our high-quality taxi transport solutions for guests and couples.',
                },
                {
                    title: 'Cruise Port Transfers',
                    description: 'Direct transfers to and from all major Italian cruise ports including Civitavecchia and Venice.',
                },
            ],
        },
        howItWorks: {
            badge: 'The Process',
            heading: 'How It Works',
            steps: [
                {
                    title: 'Book Online',
                    desc: 'Choose your destination and vehicle type. Get a fixed, all-inclusive quote with no hidden fees.',
                },
                {
                    title: 'Meet Your Driver',
                    desc: 'Your professional driver will meet you with a name sign at the designated pickup spot.',
                },
                {
                    title: 'Enjoy Your Ride',
                    desc: 'Relax in comfort as we take you to your destination safely, comfortably and on time.',
                },
            ],
        },
        destinations: {
            badge: 'Top Italian Cities',
            heading: 'Popular Destinations',
            readAbout: 'Read about',
            taxiServices: 'taxi services',
            exploreAll: 'Explore All Destinations',
        },
        coverage: {
            badge: 'Widespread Coverage',
            heading: 'Serving All Major',
            headingLine2: 'Airports & Cities',
            description:
                'Our taxi network spans across the entire Italian peninsula. From the busy streets of Rome to the serene shores of Lake Como, we ensure you travel in absolute comfort.',
            airports: 'All major airports',
            cities: 'Cities across Italy',
            drivers: 'NCC-licensed drivers',
            support: '24/7 Support',
            types: { airports: 'Airports', city: 'City', ports: 'Ports' },
        },
        testimonials: {
            badge: 'Client Feedback',
            heading: 'What Our Travelers Say',
            trusted: 'What travellers say',
            verified: 'Verified Review',
        },
        cta: {
            badge: 'Start Your Journey',
            heading: 'Ready to Travel Italy',
            headingLine2: 'in Absolute Comfort?',
            description: 'Book your taxi transfer today and experience the difference of a professional taxi service.',
            bookBtn: 'Book Your Italian Taxi Transfer',
        },
        footer: {
            description:
                'Italian taxi service providing transfers across the peninsula. Experience the finest travel in Rome, Milan, Florence, and beyond.',
            explore: 'Explore',
            home: 'Home',
            services: 'Services',
            bookNow: 'Book Now',
            faq: 'FAQ',
            contactUs: 'Contact Us',
            bookings: 'Bookings',
            generalEnquiries: 'General Enquiries',
            newsletter: 'Newsletter',
            newsletterDesc: 'Subscribe to receive updates on taxi travel in Italy.',
            emailPlaceholder: 'Your Email',
            send: 'Send',
            rights: 'All rights reserved. Private Transfers Italy.',
        },
        sticky: {
            bookNow: 'Book Now',
        },
    },
    it: {
        nav: {
            home: 'Home',
            services: 'Servizi',
            airports: 'Aeroporti',
            cities: 'Città',
            routes: 'Percorsi',
            tours: 'Tour',
            borders: 'Frontiere',
            about: 'Chi Siamo',
            contact: 'Contatti',
            blog: 'Blog',
            getQuote: 'Ottieni Preventivo',
            getQuoteShort: 'Preventivo',
            viewAllServices: 'Vedi Tutti i Servizi →',
            viewAllAirports: 'Vedi Tutti gli Aeroporti →',
            viewAllCities: 'Vedi Tutte le 100+ Città →',
            topItalianAirports: 'I Principali Aeroporti Italiani',
            topItalianCities: 'Le Principali Città Italiane',
            bookNow: 'Prenota Ora',
        },
        hero: {
            line1: 'Transfer Privati',
            line2: 'In Italia e Oltre',
            // Mirrors the English services line. Worth a native check before
            // it is treated as final.
            services: 'Aeroporti • Hotel • Città • Transfrontalieri • Porti • Escursioni',
            tagline1: 'Transfer privati in tutta Italia e oltre confine.',
            tagline2: 'Dai trasferimenti aeroportuali agli hotel, ai viaggi tra città, alle tratte internazionali, ai porti crociere e alle escursioni private.',
            cta: 'PRENOTA IL TUO VIAGGIO',
        },
        whyChooseUs: {
            badge: 'Il Vantaggio Italy Taxi Service',
            heading: 'Perché Scegliere i Nostri',
            headingHighlight: 'Trasferimenti Privati',
            headingEnd: 'in Italia',
            description:
                'Vivi trasferimenti affidabili da/per aeroporti e città in tutta Italia con autisti professionisti e prezzi fissi.',
            features: [
                {
                    title: 'Autisti Patentati e Professionisti',
                    desc: "Tutti i nostri autisti sono completamente autorizzati, di lingua inglese e formati per fornire il servizio taxi.",
                },
                {
                    title: 'Disponibilità 24/7',
                    desc: 'Prelievi in aeroporto e trasferimenti in città disponibili in qualsiasi momento, giorno e notte.',
                },
                {
                    title: 'Servizio Meet & Greet',
                    desc: "Il tuo autista ti aspetterà con il cartello con il tuo nome nella sala arrivi dell'aeroporto.",
                },
                {
                    title: 'Copertura in tutta Italia',
                    desc: 'Da Roma a Milano, da Venezia a Firenze — copriamo tutte le principali città e aeroporti.',
                },
            ],
        },
        services: {
            badge: 'Cosa Offriamo',
            heading: 'I Nostri Servizi',
            learnMore: 'Scopri di più su',
            items: [
                {
                    title: 'Trasferimenti Aeroportuali',
                    description: 'Trasferimenti affidabili da e per tutti i principali aeroporti italiani con servizio meet & greet.',
                },
                {
                    title: 'Trasferimenti Città-Città',
                    description: "Viaggi da punto a punto senza interruzioni tra le città più famose d'Italia in taxi professionali.",
                },
                {
                    title: 'Trasferimenti Hotel',
                    description: 'Prelievo e accompagnamento da qualsiasi hotel, Airbnb o resort in tutta la penisola italiana.',
                },
                {
                    title: 'Business / Aziendale',
                    description: 'Servizi taxi di classe executive su misura per riunioni aziendali ed eventi importanti.',
                },
                {
                    title: 'Servizio Taxi a Ore',
                    description: 'Goditi la massima flessibilità con un autista privato a tua disposizione per diverse ore.',
                },
                {
                    title: 'Trasferimenti Matrimoni',
                    description: 'Rendi il tuo giorno speciale più elegante con le nostre soluzioni di trasporto taxi di alta qualità per ospiti e sposi.',
                },
                {
                    title: 'Trasferimenti Porto Crociere',
                    description: 'Trasferimenti diretti da e per tutti i principali porti crocieristici italiani, inclusi Civitavecchia e Venezia.',
                },
            ],
        },
        howItWorks: {
            badge: 'Il Processo',
            heading: 'Come Funziona',
            steps: [
                {
                    title: 'Prenota Online',
                    desc: 'Scegli la tua destinazione e il tipo di veicolo. Ricevi un preventivo fisso e tutto incluso, senza costi nascosti.',
                },
                {
                    title: 'Incontra il Tuo Autista',
                    desc: 'Il tuo autista professionista ti accoglierà con un cartello con il tuo nome nel punto di ritiro designato.',
                },
                {
                    title: 'Goditi il Viaggio',
                    desc: 'Rilassati comodamente mentre ti portiamo a destinazione in sicurezza, comodamente e puntualmente.',
                },
            ],
        },
        destinations: {
            badge: 'Le Principali Città Italiane',
            heading: 'Destinazioni Popolari',
            readAbout: 'Scopri i servizi taxi di',
            taxiServices: '',
            exploreAll: 'Esplora Tutte le 100+ Destinazioni',
        },
        coverage: {
            badge: 'Copertura Capillare',
            heading: 'Al Servizio di Tutti i Principali',
            headingLine2: 'Aeroporti e Città',
            description:
                'La nostra rete taxi si estende su tutta la penisola italiana. Dalle affollate strade di Roma alle serene rive del Lago di Como, garantiamo un viaggio in assoluto comfort.',
            airports: '30+ Aeroporti',
            cities: '100+ Città',
            drivers: '500+ Autisti',
            support: 'Supporto 24/7',
            types: { airports: 'Aeroporti', city: 'Città', ports: 'Porti' },
        },
        testimonials: {
            badge: 'Feedback dei Clienti',
            heading: 'Cosa Dicono i Nostri Viaggiatori',
            trusted: 'Scelto da 10.000+ viaggiatori',
            verified: 'Recensione Verificata',
        },
        cta: {
            badge: 'Inizia il Tuo Viaggio',
            heading: 'Pronto a Viaggiare in Italia',
            headingLine2: 'in Assoluto Comfort?',
            description: 'Prenota il tuo trasferimento taxi oggi e scopri la differenza di un servizio taxi professionale.',
            bookBtn: 'Prenota il Tuo Trasferimento Taxi Italiano',
        },
        footer: {
            description:
                'Servizio taxi italiano che fornisce trasferimenti in tutta la penisola. Vivi il meglio dei viaggi a Roma, Milano, Firenze e oltre.',
            explore: 'Esplora',
            home: 'Home',
            services: 'Servizi',
            bookNow: 'Prenota Ora',
            faq: 'FAQ',
            contactUs: 'Contattaci',
            bookings: 'Prenotazioni',
            generalEnquiries: 'Informazioni Generali',
            newsletter: 'Newsletter',
            newsletterDesc: 'Iscriviti per ricevere aggiornamenti sui viaggi in taxi in Italia.',
            emailPlaceholder: 'La Tua Email',
            send: 'Invia',
            rights: 'Tutti i diritti riservati. Trasferimenti Privati in Italia.',
        },
        sticky: {
            bookNow: 'Prenota Ora',
        },
    },
};
