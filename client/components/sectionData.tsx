import React from 'react';
import {
  Psychology, AccessTime, ScreenLockPortrait, Notes,
  HealthAndSafety, Restaurant, Opacity, Hotel, SelfImprovement, DirectionsRun,
  CleaningServices, ShoppingCart, LocalLaundryService,
  MenuBook, Headphones, Code,
  CheckCircle,FlagCircle, Folder, CalendarMonth, AttachMoney,
  Call, Favorite,Chat, CardGiftcard,
  Lightbulb, MusicNote, Landscape, SentimentSatisfiedAlt
} from '@mui/icons-material';

interface Item {
  text: string;
  icon: React.ReactNode;
  href:string;
}

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;

  items: Item[];
}

export const sections: Section[] = [
  {
    id: 'mind',
    title: 'Mind & Focus',
    icon: <Psychology fontSize="small" className="text-[#F4ABBA]" />,
    items: [
      { text: 'Focus / Deep Work sessions', icon: <AccessTime fontSize="small" />, href: "/mind&focus/focus&deep_work_sessions" },
      { text: 'Screen time / Social media time', icon: <ScreenLockPortrait fontSize="small" />, href: "/mind&focus/screentime&socialmedia_time" },
      { text: 'Journaled / Reflected today', icon: <Notes fontSize="small" />, href:  "/mind&focus/journaled&reflected" }
    ]
  },
  {
    id: 'health',
    title: 'Health & Wellness',
    icon: <HealthAndSafety fontSize="small" className='text-green-400' />,
    items: [
      { text: 'Meals logged (breakfast / lunch / dinner)', icon: <Restaurant fontSize="small" />, href: "/health&wellness/mealslogged" },
      { text: 'Water intake', icon: <Opacity fontSize="small" />, href: "/health&wellness/water_intake" },
      { text: 'Slept for at least X hours', icon: <Hotel fontSize="small" />, href: "/health&wellness/slept_hours" },
      { text: 'Meditation or mindfulness', icon: <SelfImprovement fontSize="small" />, href: "/health&wellness/meditation&maindfulness" },
      { text: 'Exercise / Steps count', icon: <DirectionsRun fontSize="small" />, href: "/health&wellness/exercise&steps_count" }
    ]
  },
  {
    id: 'chores',
    title: 'Home & Chores',
    icon: <CleaningServices fontSize="small" className='text-blue-500' />,
    items: [
      { text: 'Cleaned room / space', icon: <CleaningServices fontSize="small" />, href: "/home&chores/cleaned_space" },
      { text: 'Grocery or errands done', icon: <ShoppingCart fontSize="small" />, href: "/home&chores/groceryorerrands_done" },
      { text: 'Laundry / dishes / other chores', icon: <LocalLaundryService fontSize="small" />, href: "/home&chores/laundry&dishes&other_chores" }
    ]
  },
  {
    id: 'learning',
    title: 'Learning & Self-Growth',
    icon: <MenuBook fontSize="small" className='text-cyan-200' />,
    items: [
      { text: 'Reading time', icon: <MenuBook fontSize="small" />, href: "/learning&selfgrowth/reading_time" },
      { text: 'Educational podcasts / Videos', icon: <Headphones fontSize="small" />, href: "/learning&selfgrowth/educational" },
      { text: 'Skill development (e.g., coding, drawing)', icon: <Code fontSize="small" />, href: "/learning&selfgrowth/skill_development" }
    ]
  },
  {
    id: 'goals',
    title: 'Goals & Productivity',
    icon: <FlagCircle fontSize="small" className='text-orange-300' />,
    items: [
      { text: 'Top 3 tasks completed', icon: <CheckCircle fontSize="small" />, href: "/goals&productivity/top3tasks_completed" },
      { text: 'Organized files / notes', icon: <Folder fontSize="small" />, href: "/goals&productivity/organizesfiles&notes" },
      { text: 'Checked calendar / appointments', icon: <CalendarMonth fontSize="small" />, href: "/goals&productivity/checked_calender&appoinments" },
      { text: 'Managed budget / expense log', icon: <AttachMoney fontSize="small" />, href: "/goals&productivity/managed_budgetorexpense_log" }
    ]
  },
  {
    id: 'relationships',
    title: 'Relationships & Social',
    icon: <Favorite fontSize="small" className='text-[#E81224]' />,
    items: [
      { text: 'Called family / friends', icon: <Call fontSize="small" />, href: "/relationships&social/calledfamily&friends" },
      { text: 'Meaningful conversation', icon: <Chat fontSize="small" />, href: "/relationships&social/meaningful_conversation" },
      { text: 'Act of kindness', icon: <CardGiftcard fontSize="small" />, href: "/relationships&social/actof_kindness" }
    ]
  },
  {
    id: 'joy',
    title: 'Creativity & Joy',
    icon: <Lightbulb fontSize="small" className='text-[#FFD679]' />,
    items: [
      { text: 'Created something (art, writing, etc.)', icon: <Lightbulb fontSize="small" />, href: "/creativity&joy/createdsomething" },
      { text: 'Enjoyed music', icon: <MusicNote fontSize="small" />, href: "/creativity&joy/enjoyed_music" },
      { text: 'Time outside / in nature', icon: <Landscape fontSize="small" />, href: "/creativity&joy/time_outside&in_nature" },
      { text: 'Practiced gratitude', icon: <SentimentSatisfiedAlt fontSize="small" />, href: "/creativity&joy/practice_gratitude" }
    ]
  }
];
