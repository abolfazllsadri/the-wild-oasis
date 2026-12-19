import styled from 'styled-components';

import { useMediaQuery } from '@/hooks/useMediaQuery';

import { useDarkMode } from '@/context/DarkModeContext';
import Empty from '@/ui/primitives/Empty';
import Heading from '@/ui/primitives/Heading';
import { Skeleton } from '@/ui/primitives/Skeleton';
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { RecentStay } from './dashboard.types';

interface DurationSlice {
  duration: string;
  value: number;
  color: string;
}

function prepareData(startData: DurationSlice[], stays: RecentStay[]) {
  function incArrayValue(arr: DurationSlice[], field: string) {
    return arr.map((obj) =>
      obj.duration === field ? { ...obj, value: obj.value + 1 } : obj,
    );
  }

  const data = stays
    .reduce((arr, cur) => {
      const num = cur.numNights ?? 0;
      if (num === 1) return incArrayValue(arr, '1 night');
      if (num === 2) return incArrayValue(arr, '2 nights');
      if (num === 3) return incArrayValue(arr, '3 nights');
      if ([4, 5].includes(num)) return incArrayValue(arr, '4-5 nights');
      if ([6, 7].includes(num)) return incArrayValue(arr, '6-7 nights');
      if (num >= 8 && num <= 14) return incArrayValue(arr, '8-14 nights');
      if (num >= 15 && num <= 21) return incArrayValue(arr, '15-21 nights');
      if (num > 21) return incArrayValue(arr, '21+ nights');
      return arr;
    }, startData)
    .filter((obj) => obj.value > 0);

  return data;
}

interface Props {
  confirmedStays?: RecentStay[];
  isLoading: boolean;
}

export default function DurationChart({ confirmedStays, isLoading }: Props) {
  const { isDarkMode } = useDarkMode();

  const startData = isDarkMode ? startDataDark : startDataLight;
  const data = prepareData(startData, confirmedStays ?? []);

  const isNarrow = useMediaQuery('(max-width: 576px)');

  return (
    <ChartBox>
      <Heading as="h2">Stay duration summary</Heading>

      {isLoading ? (
        <Skeleton $h={isNarrow ? '320px' : '240px'} />
      ) : data.length === 0 ? (
        <Empty resourceName="stays" />
      ) : (
        <ResponsiveContainer width="100%" height={isNarrow ? 320 : 240}>
          <PieChart>
            <Pie
              data={data}
              nameKey="duration"
              dataKey="value"
              innerRadius={isNarrow ? 65 : 85}
              outerRadius={isNarrow ? 90 : 110}
              cx={isNarrow ? '50%' : '40%'}
              cy="50%"
              paddingAngle={3}
            >
              {data.map((entry) => (
                <Cell
                  fill={entry.color}
                  stroke={entry.color}
                  key={entry.duration}
                />
              ))}
            </Pie>

            <Tooltip />
            {/* Side legend on wide screens, below the chart on phones */}
            <Legend
              verticalAlign={isNarrow ? 'bottom' : 'middle'}
              align={isNarrow ? 'center' : 'right'}
              width={isNarrow ? undefined : '30%'}
              layout={isNarrow ? 'horizontal' : 'vertical'}
              iconSize={isNarrow ? 10 : 15}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </ChartBox>
  );
}

const ChartBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 2.4rem 3.2rem;
  grid-column: 3 / span 2;

  & > *:first-child {
    margin-bottom: 1.6rem;
  }

  & .recharts-pie-label-text {
    font-weight: 600;
  }

  @media (max-width: 1000px) {
    grid-column: 1 / -1;
    padding: 1.6rem;
  }
`;

const startDataLight = [
  {
    duration: '1 night',
    value: 0,
    color: '#ef4444',
  },
  {
    duration: '2 nights',
    value: 0,
    color: '#f97316',
  },
  {
    duration: '3 nights',
    value: 0,
    color: '#eab308',
  },
  {
    duration: '4-5 nights',
    value: 0,
    color: '#84cc16',
  },
  {
    duration: '6-7 nights',
    value: 0,
    color: '#22c55e',
  },
  {
    duration: '8-14 nights',
    value: 0,
    color: '#14b8a6',
  },
  {
    duration: '15-21 nights',
    value: 0,
    color: '#3b82f6',
  },
  {
    duration: '21+ nights',
    value: 0,
    color: '#a855f7',
  },
];

const startDataDark = [
  {
    duration: '1 night',
    value: 0,
    color: '#b91c1c',
  },
  {
    duration: '2 nights',
    value: 0,
    color: '#c2410c',
  },
  {
    duration: '3 nights',
    value: 0,
    color: '#a16207',
  },
  {
    duration: '4-5 nights',
    value: 0,
    color: '#4d7c0f',
  },
  {
    duration: '6-7 nights',
    value: 0,
    color: '#15803d',
  },
  {
    duration: '8-14 nights',
    value: 0,
    color: '#0f766e',
  },
  {
    duration: '15-21 nights',
    value: 0,
    color: '#1d4ed8',
  },
  {
    duration: '21+ nights',
    value: 0,
    color: '#7e22ce',
  },
];
