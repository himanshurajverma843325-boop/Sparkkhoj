import { Athlete, LeaderboardEntry, PerformanceResult } from '@/types/athlete';

export const mockAthletes: Athlete[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    age: 19,
    gender: 'male',
    location: { village: 'Rampur', district: 'Varanasi', state: 'Uttar Pradesh' },
    sports: ['sprint', 'long-jump'],
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Priya Sharma',
    age: 17,
    gender: 'female',
    location: { district: 'Jaipur', state: 'Rajasthan' },
    sports: ['high-jump'],
    createdAt: new Date('2024-02-10'),
  },
  {
    id: '3',
    name: 'Amit Singh',
    age: 21,
    gender: 'male',
    location: { village: 'Chandpur', district: 'Lucknow', state: 'Uttar Pradesh' },
    sports: ['sprint'],
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '4',
    name: 'Neha Patel',
    age: 18,
    gender: 'female',
    location: { district: 'Ahmedabad', state: 'Gujarat' },
    sports: ['long-jump', 'high-jump'],
    createdAt: new Date('2024-03-05'),
  },
  {
    id: '5',
    name: 'Vikram Yadav',
    age: 20,
    gender: 'male',
    location: { village: 'Sultanpur', district: 'Patna', state: 'Bihar' },
    sports: ['sprint', 'long-jump'],
    createdAt: new Date('2024-02-28'),
  },
  {
    id: '6',
    name: 'Anjali Devi',
    age: 16,
    gender: 'female',
    location: { district: 'Ranchi', state: 'Jharkhand' },
    sports: ['high-jump'],
    createdAt: new Date('2024-04-12'),
  },
  {
    id: '7',
    name: 'Suresh Reddy',
    age: 22,
    gender: 'male',
    location: { district: 'Hyderabad', state: 'Telangana' },
    sports: ['sprint'],
    createdAt: new Date('2024-01-08'),
  },
  {
    id: '8',
    name: 'Kavita Kumari',
    age: 19,
    gender: 'female',
    location: { village: 'Bhagalpur', district: 'Bhagalpur', state: 'Bihar' },
    sports: ['long-jump'],
    createdAt: new Date('2024-03-22'),
  },
];

export const generateLeaderboard = (sport: 'sprint' | 'long-jump' | 'high-jump', level: 'district' | 'state' | 'national'): LeaderboardEntry[] => {
  const filteredAthletes = mockAthletes.filter(a => a.sports.includes(sport));
  
  return filteredAthletes.map((athlete, index) => ({
    rank: index + 1,
    athlete,
    score: Math.round((95 - index * 5 + Math.random() * 10) * 10) / 10,
    sport,
    level,
    trend: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)] as 'up' | 'down' | 'stable',
    previousRank: index + 1 + Math.floor(Math.random() * 3) - 1,
  })).sort((a, b) => b.score - a.score);
};

export const mockPerformanceResults: PerformanceResult[] = [
  {
    id: '1',
    athleteId: '1',
    sport: 'sprint',
    metrics: {
      sprint: {
        time: 11.2,
        speed: 8.93,
        strideFrequency: 4.5,
        acceleration: 8.2,
      },
    },
    score: 85,
    feedback: {
      strengths: ['Excellent acceleration phase', 'Good stride consistency'],
      improvements: ['Work on final 20m push', 'Arm swing can be more synchronized'],
      tips: ['Focus on hip drive during acceleration', 'Practice block starts'],
    },
    timestamp: new Date('2024-06-10'),
    trialNumber: 1,
    isValid: true,
  },
  {
    id: '2',
    athleteId: '4',
    sport: 'long-jump',
    metrics: {
      longJump: {
        distance: 5.8,
        approachSpeed: 9.2,
        takeoffAngle: 22,
        landingPosture: 'good',
      },
    },
    score: 78,
    feedback: {
      strengths: ['Strong approach run', 'Good height in jump'],
      improvements: ['Take-off angle slightly low', 'Work on landing technique'],
      tips: ['Increase penultimate step length', 'Practice hang technique'],
    },
    timestamp: new Date('2024-06-12'),
    trialNumber: 2,
    isValid: true,
  },
];

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];
