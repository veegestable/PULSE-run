import { useState } from 'react';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { PULSE } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type ChaserId = 'sprinter' | 'stalker' | 'swarm';

const CHASERS: Array<{
  id: ChaserId;
  name: string;
  intensity: 'HIGH' | 'STEADY' | 'VARIABLE';
  intensityFill: number;
  status: 'SAFETY' | 'ALERT' | 'DANGER';
  statusColor: string;
  icon: 'directions-run' | 'visibility' | 'graphic-eq';
}> = [
  {
    id: 'sprinter',
    name: 'The Sprinter',
    intensity: 'HIGH',
    intensityFill: 0.85,
    status: 'SAFETY',
    statusColor: PULSE.teal,
    icon: 'directions-run',
  },
  {
    id: 'stalker',
    name: 'The Stalker',
    intensity: 'STEADY',
    intensityFill: 0.5,
    status: 'ALERT',
    statusColor: PULSE.alert,
    icon: 'visibility',
  },
  {
    id: 'swarm',
    name: 'The Swarm',
    intensity: 'VARIABLE',
    intensityFill: 0.95,
    status: 'DANGER',
    statusColor: PULSE.red,
    icon: 'graphic-eq',
  },
];

export default function SelectChaserScreen() {
  const [selected, setSelected] = useState<ChaserId>('swarm');
  const backgroundColor = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');

  const handleConfirm = () => {
    router.push('/run/active');
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <ThemedText style={styles.appName}>PULSE: RUN</ThemedText>
        <ThemedText style={styles.title}>Select Chaser</ThemedText>
        <ThemedText style={styles.subtitle}>
          Choose your pace. Don&apos;t let them catch you.
        </ThemedText>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {CHASERS.map((chaser) => {
          const isSelected = selected === chaser.id;
          const borderColor = isSelected ? PULSE.red : PULSE.teal;
          const iconColor = isSelected ? PULSE.red : PULSE.teal;

          return (
            <Pressable
              key={chaser.id}
              style={[
                styles.chaserCard,
                { backgroundColor: cardBg, borderColor },
                isSelected && styles.chaserCardSelected,
              ]}
              onPress={() => setSelected(chaser.id)}>
              <View style={[styles.chaserIconWrap, { borderColor: iconColor }]}>
                <MaterialIcons
                  name={chaser.icon}
                  size={28}
                  color={iconColor}
                />
              </View>
              <View style={styles.chaserBody}>
                <ThemedText style={styles.chaserName}>{chaser.name}</ThemedText>
                <ThemedText style={styles.intensityLabel}>INTENSITY</ThemedText>
                <View style={styles.intensityRow}>
                  <View style={styles.intensityBarBg}>
                    <View
                      style={[
                        styles.intensityBarFill,
                        {
                          width: `${chaser.intensityFill * 100}%`,
                          backgroundColor: isSelected ? PULSE.red : PULSE.teal,
                        },
                      ]}
                    />
                  </View>
                  <ThemedText
                    style={[
                      styles.intensityText,
                      { color: isSelected ? PULSE.red : PULSE.teal },
                    ]}>
                    {chaser.intensity}
                  </ThemedText>
                </View>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: chaser.statusColor },
                ]}>
                <ThemedText style={styles.statusText}>{chaser.status}</ThemedText>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.confirmButton,
            pressed && styles.confirmButtonPressed,
          ]}
          onPress={handleConfirm}>
          <ThemedText style={styles.confirmButtonLabel}>
            CONFIRM SELECTION
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 56,
  },
  header: {
    paddingHorizontal: 20,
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
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: PULSE.textMuted,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 12,
  },
  chaserCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    borderWidth: 2,
    gap: 14,
  },
  chaserCardSelected: {
    borderWidth: 2,
    shadowColor: PULSE.red,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  chaserIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: PULSE.background,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chaserBody: {
    flex: 1,
  },
  chaserName: {
    fontSize: 17,
    fontWeight: '700',
    color: PULSE.text,
    marginBottom: 6,
  },
  intensityLabel: {
    fontSize: 11,
    color: PULSE.textMuted,
    marginBottom: 4,
  },
  intensityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  intensityBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: PULSE.background,
    borderRadius: 3,
    overflow: 'hidden',
  },
  intensityBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  intensityText: {
    fontSize: 12,
    fontWeight: '700',
    minWidth: 56,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: PULSE.text,
  },
  footer: {
    padding: 20,
    paddingBottom: 32,
  },
  confirmButton: {
    backgroundColor: PULSE.teal,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  confirmButtonPressed: {
    opacity: 0.9,
  },
  confirmButtonLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: PULSE.text,
    letterSpacing: 0.5,
  },
});
