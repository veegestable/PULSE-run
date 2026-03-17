import { StyleSheet, View } from 'react-native';

import { PULSE } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function StatsScreen() {
  const backgroundColor = useThemeColor({}, 'background');

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <ThemedText style={styles.appName}>PULSE: RUN</ThemedText>
        <ThemedText style={styles.title}>STATS</ThemedText>
        <ThemedText style={styles.subtitle}>
          Your runs, gaps, and survival stats. (Coming soon.)
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 56,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 24,
  },
  appName: {
    fontSize: 14,
    color: PULSE.teal,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: PULSE.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: PULSE.textMuted,
    textAlign: 'center',
    marginVertical: 250,
  },
});
