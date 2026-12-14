import type { EventRecord } from '@/types/database';

/**
 * Static fallback for the events table, mirroring
 * supabase/migrations/0002_seed_content.sql. Shown when the backend is
 * unreachable. Several past entries pair a real photo with a placeholder
 * title and date; see MEMORY.md.
 */

export type StaticEvent = Omit<EventRecord, 'id' | 'created_at' | 'updated_at'>;

export const VOLUNTEER_FORM_URL = 'https://forms.gle/ZSTymiKAH5Y7iGdn6';

const past = (
  slug: string,
  title: string,
  description: string,
  starts_on: string,
  location: string,
  image_path: string,
  display_order: number,
  ends_on: string | null = null,
): StaticEvent => ({
  slug, title, description, status: 'past', starts_on, ends_on, location,
  image_path, registration_url: null, display_order,
});

export const PAST_EVENTS: StaticEvent[] = [
  past('community-health-camp', 'Community Health Camp', 'Free health checkups and consultations.', '2023-06-15', 'Central Park, Wardha', 'PlantationDrive.jpg', 1),
  past('environmental-cleanup', 'Environmental Cleanup', 'Join us in cleaning local parks.', '2023-07-08', 'Riverside Area, Wardha', 'BasementsCleaning.jpg', 2),
  past('youth-leadership', 'Youth Leadership', 'Empowering young individuals.', '2023-07-22', 'Community Center, Wardha', 'blanketDonation.JPG', 3),
  past('cultural-festival', 'Cultural Festival', 'Celebrating diverse heritage.', '2023-08-05', 'Town Square, Wardha', 'healthCheckup.jpg', 4, '2023-08-06'),
  past('educational-fair', 'Educational Fair', 'Showcasing opportunities.', '2023-09-12', 'Public School, Wardha', 'NitalOrphanage.jpg', 5),
  past('senior-citizens', 'Senior Citizens', 'Honoring the elderly.', '2023-10-01', 'Golden Age Center, Wardha', 'policeCheriness.jpg', 6),
  past('cubs-rally', 'Cubs Rally', 'Community engagement.', '2023-10-01', 'Wardha', 'sosCubsRally.jpg', 7),
  past('bird-feeders', 'Bird Feeders', 'Nature conservation.', '2023-10-01', 'Wardha', 'BirdFeeders.jpg', 8),
  past('river-cleaning', 'River Cleaning', 'Environmental drive.', '2023-10-01', 'Dham River', 'DhamRiverCleaning.jpg', 9),
  past('health-checkup', 'Health Checkup', 'Medical services.', '2023-10-01', 'Wardha', 'HealthCheckup (1).jpg', 10),
  past('dog-feeding', 'Dog Feeding', 'Animal welfare.', '2023-10-01', 'Wardha', 'dogFeedingSanskruti.jpg', 11),
  past('cleaning-drive', 'Cleaning Drive', 'Urban cleanliness.', '2023-10-01', 'Wardha', 'cleaningDrive1.jpg', 12),
  past('g20-meet', 'G20 Meet', 'Discussion forum.', '2023-10-01', 'Wardha', 'G20Meet.jpg', 13),
];

export const UPCOMING_EVENTS: StaticEvent[] = [
  {
    slug: 'sportify',
    title: 'Sportify — Clash of the Champions',
    description:
      'The Basements Social Forum brings you the most electrifying sports festival of the year. Cricket, Badminton, PickleBall and Carrom — gather your squad, feel the adrenaline, and compete for ultimate glory under the stadium lights.',
    status: 'upcoming',
    starts_on: null,
    ends_on: null,
    location: 'Wardha',
    image_path: 'sportifyPoster.jpeg',
    registration_url:
      'https://docs.google.com/forms/d/e/1FAIpQLSfizskxxrEjn9sf1c46GhYnTnrSWP7YogynPWHqFSDW8UypbA/viewform',
    display_order: 1,
  },
];

export const ALL_EVENTS: StaticEvent[] = [...UPCOMING_EVENTS, ...PAST_EVENTS];
