import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { PULSE } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function HomeScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoAccent} />
          <ThemedText style={styles.appName}>PULSE: RUN</ThemedText>
        </View>
      </View>

      <View style={styles.cardsRow}>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText style={styles.cardLabel}>LAST RUN</ThemedText>
          <ThemedText style={styles.cardValue}>
            5.2 <ThemedText style={styles.cardUnit}>km</ThemedText>
          </ThemedText>
        </View>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText style={styles.cardLabel}>DANGER ZONES</ThemedText>
          <ThemedText style={[styles.cardValue, styles.dangerValue]}>
            03 <ThemedText style={styles.dangerUnit}>NEARBY</ThemedText>
          </ThemedText>
        </View>
      </View>

      <View style={styles.ctaSection}>
        <Pressable
          style={({ pressed }) => [
            styles.startButton,
            pressed && styles.startButtonPressed,
          ]}
          onPress={() => router.push('/(tabs)/run')}>
          <View style={styles.playIcon} />
          <ThemedText style={styles.startButtonLabel}>START RUN</ThemedText>
        </Pressable>
      </View>

      <View style={styles.goalSection}>
        <ThemedText style={styles.goalTitle}>WEEKLY SAFE-ROUTE GOAL</ThemedText>
        <View style={styles.goalBarContainer}>
          <View style={styles.goalBarBg}>
            <View style={[styles.goalBarFill, { width: '75%' }]} />
          </View>
          <ThemedText style={styles.goalPercent}>75%</ThemedText>
        </View>
        <ThemedText style={styles.goalText}>
          <ThemedText style={styles.goalCurrent}>15.0</ThemedText> / 20 km
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 56,
  },
  header: {
    marginBottom: 24,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoAccent: {
    width: 4,
    height: 28,
    backgroundColor: PULSE.teal,
    borderRadius: 2,
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: PULSE.text,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  card: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
  },
  cardLabel: {
    fontSize: 12,
    color: PULSE.textMuted,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: '700',
    color: PULSE.text,
  },
  cardUnit: {
    fontSize: 16,
    fontWeight: '500',
    color: PULSE.textMuted,
  },
  dangerValue: {
    color: PULSE.red,
  },
  dangerUnit: {
    color: PULSE.red,
    opacity: 0.9,
  },
  ctaSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  startButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: PULSE.teal,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(20, 184, 166, 0.4)',
  },
  startButtonPressed: {
    opacity: 0.9,
  },
  playIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 28,
    borderTopWidth: 18,
    borderBottomWidth: 18,
    borderLeftColor: PULSE.text,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginBottom: 8,
    marginLeft: 8,
  },
  startButtonLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: PULSE.text,
    letterSpacing: 0.5,
  },
  goalSection: {
    paddingVertical: 16,
  },
  goalTitle: {
    fontSize: 12,
    color: PULSE.textMuted,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  goalBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 6,
  },
  goalBarBg: {
    flex: 1,
    height: 10,
    backgroundColor: PULSE.card,
    borderRadius: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
  },
  goalBarFill: {
    height: '100%',
    backgroundColor: PULSE.teal,
    borderRadius: 4,
  },
  goalPercent: {
    fontSize: 14,
    fontWeight: '700',
    color: PULSE.teal,
    minWidth: 36,
  },
  goalText: {
    fontSize: 14,
    color: PULSE.textMuted,
  },
  goalCurrent: {
    fontWeight: '700',
    color: PULSE.text,
  },
});
