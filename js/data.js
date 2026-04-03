// ========================================
// English Comedy Paris — Show & Venue Data
// ========================================

const VENUES = [
    {
        id: 'paname',
        name: 'Paname Art Café',
        address: '2bis Quai de la Loire, 75019 Paris',
        neighborhood: '19th',
        lat: 48.8844, lng: 2.3728,
        mapX: 72, mapY: 18
    },
    {
        id: 'velvet',
        name: 'Velvet Bar',
        address: '39 Rue de Douai, 75009 Paris',
        neighborhood: '9th (Pigalle)',
        lat: 48.8821, lng: 2.3349,
        mapX: 48, mapY: 20
    },
    {
        id: 'frog-princess',
        name: 'The Frog Princess',
        address: '9 Rue Princesse, 75006 Paris',
        neighborhood: '6th (Saint-Germain)',
        lat: 48.8530, lng: 2.3370,
        mapX: 46, mapY: 55
    },
    {
        id: 'backstage',
        name: 'Backstage Café',
        address: '22 Rue Oberkampf, 75011 Paris',
        neighborhood: '11th (Oberkampf)',
        lat: 48.8654, lng: 2.3758,
        mapX: 73, mapY: 37
    },
    {
        id: 'laughing-lemon',
        name: 'The Laughing Lemon',
        address: '15 Rue de la Roquette, 75011 Paris',
        neighborhood: '11th (Bastille)',
        lat: 48.8560, lng: 2.3730,
        mapX: 71, mapY: 47
    },
    {
        id: 'hows-bar',
        name: "How's Bar",
        address: '15 Rue Boyer, 75020 Paris',
        neighborhood: '20th (Ménilmontant)',
        lat: 48.8680, lng: 2.3900,
        mapX: 81, mapY: 33
    },
    {
        id: 'petit-palais',
        name: 'Le Petit Palais de la Comédie',
        address: '42 Rue du Faubourg Montmartre, 75009 Paris',
        neighborhood: '9th (Grands Boulevards)',
        lat: 48.8740, lng: 2.3420,
        mapX: 50, mapY: 28
    },
    {
        id: 'theatre-bo',
        name: 'Théâtre BO Saint-Martin',
        address: '19 Boulevard Saint-Martin, 75003 Paris',
        neighborhood: '3rd',
        lat: 48.8680, lng: 2.3540,
        mapX: 58, mapY: 33
    },
    {
        id: 'green-linnet',
        name: 'The Green Linnet',
        address: '32 Rue Léon, 75018 Paris',
        neighborhood: '18th (Goutte d\'Or)',
        lat: 48.8870, lng: 2.3530,
        mapX: 57, mapY: 15
    }
];

const SHOWS = [
    {
        id: 'ffcn',
        name: 'French Fried Comedy Night',
        shortName: 'FFCN',
        venue: 'frog-princess',
        type: 'standup',
        day: 'Wednesday',
        time: '20:30',
        price: '€10',
        emoji: '🍟',
        description: 'The original English stand-up show in Paris. Bilingual comedy hosted by Robert Hoehn — a mix of international headliners and local favorites. Every Wednesday at The Frog Princess.',
        bookingUrl: 'https://instagram.com/french_fried_comedy',
        instagram: '@french_fried_comedy',
        featured: true
    },
    {
        id: 'blast-off',
        name: 'Blast Off Comedy',
        shortName: 'Blast Off',
        venue: 'backstage',
        type: 'standup',
        day: 'Thursday',
        time: '20:00',
        price: '€12',
        emoji: '🚀',
        description: 'High-energy English stand-up comedy night. Established and emerging comics blast off every Thursday at Backstage Café in the heart of Oberkampf.',
        bookingUrl: 'https://instagram.com/blastoffcomedy',
        instagram: '@blastoffcomedy',
        featured: true
    },
    {
        id: 'choumi',
        name: 'Choumi Comedy Club',
        shortName: 'Choumi',
        venue: 'petit-palais',
        type: 'standup',
        day: 'Friday',
        time: '21:00',
        price: '€15',
        emoji: '🎭',
        description: 'Premium Friday night English comedy. Curated lineups featuring the best international comics passing through Paris, plus resident favorites.',
        bookingUrl: 'https://instagram.com/choumicomedyclub',
        instagram: '@choumicomedyclub',
        featured: true
    },
    {
        id: 'comedy-crush',
        name: 'Comedy Crush',
        shortName: 'Crush',
        venue: 'velvet',
        type: 'standup',
        day: 'Saturday',
        time: '20:30',
        price: '€12',
        emoji: '💥',
        description: 'Saturday night English stand-up in the heart of Pigalle. Intimate venue, big laughs. A killer lineup of Paris-based and touring comedians.',
        bookingUrl: 'https://instagram.com/comedycrush',
        instagram: '@comedycrush',
        featured: true
    },
    {
        id: 'comedy-lab',
        name: 'Comedy Lab',
        shortName: 'Lab',
        venue: 'hows-bar',
        type: 'openmic',
        day: 'Tuesday',
        time: '20:00',
        price: 'Free',
        emoji: '🧪',
        description: 'English open mic night — the lab where new material gets tested. Supportive crowd, low stakes, high potential. Sign up at the door or online.',
        bookingUrl: 'https://instagram.com/comedylabparis',
        instagram: '@comedylabparis',
        featured: false
    },
    {
        id: 'coucou',
        name: 'Coucou Comedy',
        shortName: 'Coucou',
        venue: 'green-linnet',
        type: 'openmic',
        day: 'Monday',
        time: '20:00',
        price: 'Free',
        emoji: '👋',
        description: 'Friendly English open mic to start the week. Welcoming atmosphere, perfect for first-timers and seasoned comics alike. Free entry, good vibes.',
        bookingUrl: 'https://instagram.com/coucoucomedy',
        instagram: '@coucoucomedy',
        featured: false
    },
    {
        id: 'blockbuster',
        name: 'Build-a-Blockbuster Improv',
        shortName: 'Blockbuster',
        venue: 'theatre-bo',
        type: 'improv',
        day: 'Sunday',
        time: '19:00',
        price: '€10',
        emoji: '🎬',
        description: 'Audience-powered improv comedy! Help build a movie plot from scratch as an ensemble cast acts it out live. Interactive, hilarious, and different every time.',
        bookingUrl: 'https://instagram.com/blockbusterimprov',
        instagram: '@blockbusterimprov',
        featured: false
    }
];

// Generate April 2026 calendar events
const APRIL_2026 = (() => {
    const events = [];
    const dayMap = { 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5, 'Saturday': 6, 'Sunday': 0 };

    for (let day = 1; day <= 30; day++) {
        const date = new Date(2026, 3, day); // April = month 3
        const dayOfWeek = date.getDay();

        SHOWS.forEach(show => {
            if (dayMap[show.day] === dayOfWeek) {
                events.push({
                    day,
                    showId: show.id,
                    showName: show.name,
                    shortName: show.shortName,
                    type: show.type,
                    time: show.time,
                    venue: VENUES.find(v => v.id === show.venue)?.name || '',
                    emoji: show.emoji
                });
            }
        });
    }

    return events;
})();
