import { Topic } from '../types';
import { Colors } from '../constants/colors';

export const TOPICS: Topic[] = [
  {
    id: 'stress',
    label: 'Reduce Stress',
    icon: '😌',
    backgroundColor: Colors.topicStress,
    textColor: '#B07C2A',
  },
  {
    id: 'performance',
    label: 'Improve Performance',
    icon: '⚡',
    backgroundColor: Colors.topicPerformance,
    textColor: '#1A7A5A',
  },
  {
    id: 'happiness',
    label: 'Increase Happiness',
    icon: '😊',
    backgroundColor: Colors.topicHappiness,
    textColor: '#A03048',
  },
  {
    id: 'anxiety',
    label: 'Reduce Anxiety',
    icon: '🕊️',
    backgroundColor: Colors.topicAnxiety,
    textColor: '#1A5A8A',
  },
  {
    id: 'growth',
    label: 'Personal Growth',
    icon: '🌱',
    backgroundColor: Colors.topicGrowth,
    textColor: '#5A3A9A',
  },
  {
    id: 'sleep',
    label: 'Better Sleep',
    icon: '🌙',
    backgroundColor: Colors.topicSleep,
    textColor: '#1A6A8A',
  },
];
