import { getPastDays, sameDay, toDateValue } from './date';

export function getMostCommon(items, accessor, emptyLabel = 'No data yet') {
  if (!items.length) return emptyLabel;

  const counts = items.reduce((acc, item) => {
    const key = accessor(item);
    if (!key) return acc;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return top?.[0] || emptyLabel;
}

export function calculateStreak(entries) {
  if (!entries.length) return 0;

  const uniqueDays = [...new Set(entries.map((entry) => toDateValue(entry.createdAt)?.toDateString()).filter(Boolean))]
    .map((value) => new Date(value))
    .sort((a, b) => b - a);

  let streak = 0;
  let cursor = new Date();

  for (const day of uniqueDays) {
    if (sameDay(day, cursor)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }

    if (streak === 0 && sameDay(day, new Date(cursor.getTime() - 86400000))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 2);
      continue;
    }

    break;
  }

  return streak;
}

export function biasFrequency(entries) {
  const counts = {};
  entries.forEach((entry) => {
    entry.analysis?.detectedBiases?.forEach((bias) => {
      counts[bias.name] = (counts[bias.name] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function moodTrend(entries, days = 7) {
  const dates = getPastDays(days);
  return dates.map((date) => {
    const onDate = entries.filter((entry) => sameDay(entry.createdAt, date));
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      count: onDate.length,
      anxious: onDate.filter((entry) => ['Anxious', 'Overwhelmed', 'Frustrated'].includes(entry.mood)).length,
    };
  });
}

export function biasByMood(entries) {
  const map = {};

  entries.forEach((entry) => {
    const mood = entry.mood || 'Unknown';
    if (!map[mood]) map[mood] = {};

    entry.analysis?.detectedBiases?.forEach((bias) => {
      map[mood][bias.name] = (map[mood][bias.name] || 0) + 1;
    });
  });

  return Object.entries(map).map(([mood, biasMap]) => ({
    mood,
    ...biasMap,
  }));
}

export function recurringTags(entries) {
  const counts = {};
  entries.forEach((entry) => {
    entry.tags?.forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

export function buildInsights(entries) {
  if (!entries.length) {
    return [
      'Start with a few entries to unlock personalized reflection insights over time.',
      'As you save more entries, ReflectAI will surface gentle patterns in mood, tags, and thinking habits.',
    ];
  }

  const topBias = biasFrequency(entries)[0];
  const topMood = getMostCommon(entries, (entry) => entry.mood);
  const studyEntries = entries.filter((entry) => entry.tags?.some((tag) => tag.toLowerCase().includes('study')));
  const anxiousCatastrophizing = entries.filter(
    (entry) =>
      entry.mood === 'Anxious' &&
      entry.analysis?.detectedBiases?.some((bias) => bias.name === 'Catastrophizing'),
  );

  return [
    topBias
      ? `A recurring pattern in your recent reflections is ${topBias.name.toLowerCase()}, which may be worth noticing with curiosity rather than judgment.`
      : `Your entries currently lean more toward mood reflection than strong cognitive bias patterns.`,
    studyEntries.length
      ? `Study-related entries appear often, suggesting that academic pressure is a meaningful theme in your recent reflections.`
      : `Your most common mood right now is ${topMood.toLowerCase()}, which can help anchor how you interpret your recent writing.`,
    anxiousCatastrophizing.length
      ? `Anxious entries frequently include catastrophizing cues, which may be a helpful area for balanced reframing practice.`
      : `Different moods seem to bring different thought patterns, which is a useful signal for self-awareness over time.`,
  ];
}
