// lib/tours.ts

export type Tour = {
    slug: string;
    title: string;
    duration: string;
    price: string;
    image: string;
    overview: string;
    keyFacts: { label: string; value: string }[];
    itinerary: { day: number; title: string; description: string }[];
};

export const tours: Tour[] = [
    {
        slug: 'essential-india-tour',
        title: "Essential India Tour",
        duration: "15 Days",
        price: "€2150",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1974&auto=format&fit=crop",
        overview: "Explore the Golden Triangle, witness the majesty of the Taj Mahal, and immerse yourself in the vibrant culture of India.",
        keyFacts: [
            { label: "Travel Type", value: "Individual" },
            { label: "Transport", value: "Private A/C Vehicle" },
            { label: "Accommodation", value: "4-star hotels with breakfast" },
        ],
        itinerary: [
            { day: 1, title: "Arrival in Delhi", description: "Welcome to India! You'll be greeted at the airport and transferred to your hotel to relax." },
            { day: 2, title: "Delhi Sightseeing", description: "Explore the contrasts of Old and New Delhi, from the historic Red Fort to the grand India Gate." },
            { day: 3, title: "Journey to Agra", description: "Drive to Agra and witness the breathtaking beauty of the Taj Mahal at sunset." },
        ]
    },
    {
        slug: 'mystical-nepal-adventure',
        title: "Mystical Nepal Adventure",
        duration: "8 Days",
        price: "€1900",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070&auto=format&fit=crop",
        overview: "Experience the spiritual heart of the Himalayas. Explore Kathmandu’s ancient temples, Pokhara’s serene lakes, and breathtaking mountain views.",
        keyFacts: [
            { label: "Travel Type", value: "Spiritual / Adventure" },
            { label: "Includes", value: "Domestic flights (KTM-Pokhara)" },
            { label: "Accommodation", value: "Comfortable guesthouses & hotels" },
        ],
        itinerary: [
            { day: 1, title: "Arrival in Kathmandu", description: "Arrive in the vibrant capital of Nepal. Settle in and feel the energy of the city." },
            { day: 2, title: "Kathmandu's Temples", description: "Visit the sacred sites of Pashupatinath, Boudhanath, and Swayambhunath (Monkey Temple)." },
            { day: 3, title: "Fly to Pokhara", description: "Take a scenic flight to Pokhara, a peaceful city nestled by Phewa Lake with stunning Annapurna views." },
        ]
    },
    {
        slug: 'chardham-yatra',
        title: "Chardham Yatra",
        duration: "12 Days",
        price: "€2800",
        image: "https://images.unsplash.com/photo-1649147313351-c86537fda0eb?q=80&w=2070&auto=format&fit=crop",
        overview: "Embark on a sacred pilgrimage through Yamunotri, Gangotri, Kedarnath, and Badrinath — the four holy shrines of Uttarakhand.",
        keyFacts: [
            { label: "Travel Type", value: "Pilgrimage / Group" },
            { label: "Transport", value: "Helicopter services included for Kedarnath" },
            { label: "Accommodation", value: "Comfortable hotels and ashrams" },
        ],
        itinerary: [
            { day: 1, title: "Arrival in Haridwar", description: "Begin your spiritual journey in the holy city of Haridwar. Witness the evening Ganga Aarti." },
            { day: 2, title: "Journey to Yamunotri", description: "Travel to the first of the four sacred dhams, dedicated to the Goddess Yamuna." },
            { day: 3, title: "Journey to Gangotri", description: "Proceed to Gangotri, the seat of the Goddess Ganga, nestled in the majestic Himalayas." },
        ]
    },
    {
        slug: 'north-india-explorer',
        title: "North India Explorer",
        duration: "9 Days",
        price: "€2350",
        image: "https://images.unsplash.com/photo-1597167231350-d057a45dc868?q=80&w=2070&auto=format&fit=crop",
        overview: "A scenic adventure across North India. Visit Delhi, Agra, Amritsar, Shimla, and Manali — from the Golden Temple to snow-clad peaks.",
        keyFacts: [
            { label: "Travel Type", value: "Scenic / Cultural" },
            { label: "Highlights", value: "Taj Mahal, Golden Temple, Himalayan views" },
            { label: "Transport", value: "Private A/C Vehicle and train journeys" },
        ],
        itinerary: [
            { day: 1, title: "Delhi & Agra", description: "After exploring Delhi, travel to Agra to witness the iconic Taj Mahal." },
            { day: 2, title: "Journey to Amritsar", description: "Travel to the spiritual center of Sikhism and visit the magnificent Golden Temple." },
            { day: 3, title: "Himalayan Foothills: Shimla", description: "Ascend to the former summer capital of British India, the charming hill station of Shimla." },
        ]
    },
    {
        slug: 'hindu-heritage-trail',
        title: "Hindu Heritage Trail",
        duration: "7 Days",
        price: "€1850",
        image: "https://images.unsplash.com/photo-1565354785692-9e7523e5a87b?q=80&w=2070&auto=format&fit=crop",
        overview: "Uncover India’s spiritual roots. Journey through Varanasi, Rishikesh, and Haridwar — witness the Ganga Aarti and explore centuries-old temples.",
        keyFacts: [
            { label: "Travel Type", value: "Spiritual / Cultural" },
            { label: "Highlights", value: "Ganga Aarti ceremony, ancient temples" },
            { label: "Accommodation", value: "Riverside hotels and ashrams" },
        ],
        itinerary: [
            { day: 1, title: "Arrival in Varanasi", description: "Arrive in one of the world's oldest living cities and experience its profound spiritual atmosphere." },
            { day: 2, title: "Ghats of Varanasi", description: "Take a sunrise boat ride on the Ganges and witness the ancient rituals on the ghats." },
            { day: 3, title: "Yoga Capital: Rishikesh", description: "Travel to Rishikesh, the world capital of yoga, nestled in the Himalayan foothills." },
        ]
    },
    {
        slug: 'everest-base-camp-trek',
        title: "Everest Base Camp Trek",
        duration: "14 Days",
        price: "€3500",
        image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=2070&auto=format&fit=crop",
        overview: "Conquer the path to the world’s highest peak. A thrilling Himalayan adventure filled with Sherpa culture, rugged trails, and unforgettable views.",
        keyFacts: [
            { label: "Travel Type", value: "Trekking / Adventure" },
            { label: "Difficulty", value: "Challenging" },
            { label: "Accommodation", value: "Mountain teahouses (lodges)" },
        ],
        itinerary: [
            { day: 1, title: "Fly to Lukla, Trek to Phakding", description: "Begin with a thrilling flight to the world's most dangerous airport, followed by a short trek." },
            { day: 2, title: "Trek to Namche Bazaar", description: "Ascend to the bustling Sherpa capital, a vibrant hub of trekking culture." },
            { day: 3, title: "Acclimatization Day", description: "Hike to a viewpoint for your first glimpse of Mount Everest and acclimatize to the altitude." },
        ]
    },
];