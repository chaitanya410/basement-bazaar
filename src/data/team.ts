import type { TeamMember } from '@/types/database';

/**
 * Static fallback for the team_members table, mirroring
 * supabase/migrations/0002_seed_content.sql.
 */

export type StaticTeamMember = Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>;

const founding = (
  name: string,
  role: string,
  category: 'founder' | 'core',
  image_path: string,
  display_order: number,
): StaticTeamMember => ({
  name, role, year: 2021, category, image_path, bio: null, focus: [], display_order,
});

const core2026 = (
  name: string,
  role: string,
  image_path: string,
  bio: string,
  focus: string[],
  display_order: number,
): StaticTeamMember => ({
  name, role, year: 2026, category: 'core', image_path, bio, focus, display_order,
});

export const FOUNDING_TEAM: StaticTeamMember[] = [
  founding('Ujwal Masne', 'Founder', 'founder', 'LordMasne.jpeg', 1),
  founding('Riddhi Selkar', 'Founder', 'founder', 'RiddhiSelkar.jpeg', 2),
  founding('Chaitanya Ubale', 'Founder', 'founder', 'ChaitanyaUpdated.jpg', 3),
  founding('Arpit Gandole', 'Core Member', 'core', 'ArpitBhai.jpeg', 4),
  founding('Rohan Pande', 'Core Member', 'core', 'Rohan.jpeg', 5),
  founding('Nayan Mankar', 'Core Member', 'core', 'nayan.jpeg', 6),
  founding('Rashmi Dahake', 'Core Member', 'core', 'Rashmi.jpeg', 7),
  founding('Aryan Buchunde', 'Core Member', 'core', 'aryan.jpeg', 8),
];

export const CORE_TEAM_2026: StaticTeamMember[] = [
  core2026('Moin Chavhan', 'President', 'MoinChavhanUpdated.jpg', 'Visionary leader driving innovation and community engagement with passion.', ['Public Speaking', 'Strategic Vision', 'Team Building'], 1),
  core2026('Priyanka Modak', 'Video & Photography Head', 'PriyankaUpdated2.jpeg', 'Capturing the soul of our events through a lens and bringing our stories to life.', ['Cinematography', 'Visual Storytelling', 'Editing'], 2),
  core2026('Sameer Hete', 'Antarnaad Head', 'sameerHeteUpdated.jpeg', 'Orchestrating the rhythm of Antarnaad and curating unforgettable cultural experiences.', ['Cultural Events', 'Curation', 'Artist Management'], 3),
  core2026('Yutiksha Khobragade', 'Wardha Reads Head', 'YUTIKSHA.jpg', 'Championing literacy and sparking the absolute joy of reading across our community.', ['Literacy Drives', 'Community Library', 'Public Engagement'], 4),
  core2026('Govind Mishra', 'Event Manager & Sponsorships', 'GovindMishra.jpeg', 'The strategic engine behind our events, securing partnerships that fuel our mission.', ['Sponsorships', 'Event Logistics', 'Corporate Relations'], 5),
  core2026('Shravani Patil', 'Wardha Reads Head', 'ShravaniPatil.jpg', 'Nurturing a culture of knowledge sharing and making literature accessible to all.', ['Book Drives', 'Educational Outreach', 'Community Building'], 6),
  core2026('Rakshit', 'Digital Backend Head', 'Rakshit.jpeg', 'The unseen architect powering our digital presence and streamlining technical operations.', ['Web Development', 'System Architecture', 'Data Management'], 7),
  core2026('Viraj Joshi', 'Public Relations Head', 'VirajJoshi.jpeg', 'Crafting our public narrative and ensuring our voice resonates loud and clear.', ['Media Relations', 'Communications', 'Brand Voice'], 8),
  core2026('Shravani Chaudhari', 'Event Manager', 'ShravaniChaudhari.jpeg', 'Master of logistics, turning ambitious blueprints into flawlessly executed gatherings.', ['Event Planning', 'Operations', 'Team Coordination'], 9),
  core2026('Sanket Bhute', 'Video & Photography Head', 'sanketBhuteFace.jpeg', 'Framing our most impactful moments and preserving our legacy in high definition.', ['Photography', 'Post-Production', 'Creative Direction'], 10),
  core2026('Parag Kankariya', 'PR & Sponsorship Head', 'ParagKankariya.jpeg', 'Bridging the gap between our vision and the partners who help make it a reality.', ['Public Relations', 'Fundraising', 'Strategic Partnerships'], 11),
];

export const ALL_TEAM: StaticTeamMember[] = [...CORE_TEAM_2026, ...FOUNDING_TEAM];
