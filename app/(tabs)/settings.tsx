import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import { PULSE } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function SettingsScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const [hapticOn, setHapticOn] = useState(true);
  const [audioOn, setAudioOn] = useState(true);
  const [unitsKm, setUnitsKm] = useState(true);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText style={styles.appName}>PULSE: RUN</ThemedText>
          <View style={styles.titleRow}>
            <ThemedText style={styles.screenTitle}>SETTINGS</ThemedText>
            <View style={styles.pulseLink}>
              <View style={styles.pulseLinkDot} />
              <ThemedText style={styles.pulseLinkText}>PULSE LINK</ThemedText>
            </View>
          </View>
        </View>

      <View style={[styles.profileCard, { backgroundColor: cardBg }]}>
        <View style={styles.profileAvatarWrap}>
          <View style={styles.profileAvatar} />
          <View style={styles.profileEditIcon}>
            <IconSymbol name="pencil" size={14} color={PULSE.teal} />
          </View>
        </View>
        <View style={styles.profileInfo}>
          <ThemedText style={styles.profileName}>ALEX RIVERS</ThemedText>
          <ThemedText style={styles.profileSub}>LVL 42 • ELITE RUNNER</ThemedText>
          <View style={styles.xpBarBg}>
            <View style={[styles.xpBarFill, { width: '72%' }]} />
          </View>
        </View>
      </View>

      <Section title="ACCOUNT">
        <Row
          icon="person.fill"
          label="PROFILE DETAILS"
          onPress={() => {}}
        />
        <Row
          icon="rectangle.ribbon.fill"
          label="SUBSCRIPTION"
          subLabel="PREMIUM ACTIVE"
          onPress={() => {}}
        />
      </Section>

      <Section title="GAMEPLAY">
        <Row
          icon="bell.fill"
          label="HAPTIC FEEDBACK"
          right={
            <Switch
              value={hapticOn}
              onValueChange={setHapticOn}
              trackColor={{ false: PULSE.cardBorder, true: PULSE.teal }}
              thumbColor={PULSE.text}
            />
          }
        />
        <Row
          icon="speaker.wave.2.fill"
          label="AUDIO STINGERS"
          right={
            <Switch
              value={audioOn}
              onValueChange={setAudioOn}
              trackColor={{ false: PULSE.cardBorder, true: PULSE.teal }}
              thumbColor={PULSE.text}
            />
          }
        />
        <Row
          icon="person.fill"
          label="VOICE GUIDANCE"
          subLabel="SARAH (UK)"
          onPress={() => {}}
        />
      </Section>

      <Section title="NOTIFICATIONS">
        <Row
          icon="bell.fill"
          label="ALERT PREFERENCES"
          onPress={() => {}}
        />
      </Section>

      <Section title="APP SETTINGS">
        <Row
          icon="ruler"
          label="UNITS"
          right={
            <View style={styles.segmented}>
              <Pressable
                style={[styles.segBtn, unitsKm && styles.segBtnActive]}
                onPress={() => setUnitsKm(true)}>
                <ThemedText
                  style={[styles.segText, unitsKm && styles.segTextActive]}>
                  KM
                </ThemedText>
              </Pressable>
              <Pressable
                style={[styles.segBtn, !unitsKm && styles.segBtnActive]}
                onPress={() => setUnitsKm(false)}>
                <ThemedText
                  style={[styles.segText, !unitsKm && styles.segTextActive]}>
                  MI
                </ThemedText>
              </Pressable>
            </View>
          }
        />
        <Row
          icon="moon.fill"
          label="THEME"
          subLabel="DARK TACTICAL"
          onPress={() => {}}
        />
      </Section>

      <View style={styles.footer}>
        <ThemedText style={styles.version}>VERSION 4.2.0-STABLE</ThemedText>
        <View style={styles.footerLinks}>
          <Pressable onPress={() => {}}>
            <ThemedText style={styles.footerLink}>TERMS</ThemedText>
          </Pressable>
          <ThemedText style={styles.footerDot}>•</ThemedText>
          <Pressable onPress={() => {}}>
            <ThemedText style={styles.footerLink}>PRIVACY</ThemedText>
          </Pressable>
          <ThemedText style={styles.footerDot}>•</ThemedText>
          <Pressable onPress={() => {}}>
            <ThemedText style={styles.footerSignOut}>SIGN OUT</ThemedText>
          </Pressable>
        </View>
      </View>
      </ScrollView>
    </View>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
      {children}
    </View>
  );
}

type RowIconName =
  | 'person.fill'
  | 'rectangle.ribbon.fill'
  | 'bell.fill'
  | 'speaker.wave.2.fill'
  | 'ruler'
  | 'moon.fill'
  | 'chevron.right';

function Row({
  icon,
  label,
  subLabel,
  right,
  onPress,
}: {
  icon: RowIconName;
  label: string;
  subLabel?: string;
  right?: React.ReactNode;
  onPress?: () => void;
}) {
  const cardBg = useThemeColor({}, 'card');
  const RowWrap = onPress ? Pressable : View;
  const wrapProps = onPress ? { onPress } : {};

  return (
    <RowWrap
      style={[styles.row, { backgroundColor: cardBg }]}
      {...wrapProps}>
      <IconSymbol name={icon} size={22} color={PULSE.teal} />
      <View style={styles.rowBody}>
        <ThemedText style={styles.rowLabel}>{label}</ThemedText>
        {subLabel && (
          <ThemedText style={styles.rowSub}>{subLabel}</ThemedText>
        )}
      </View>
      {right !== undefined ? right : onPress ? <IconSymbol name="chevron.right" size={20} color={PULSE.textMuted} /> : null}
    </RowWrap>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  appName: {
    fontSize: 14,
    color: PULSE.teal,
    marginBottom: 4,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: PULSE.text,
  },
  pulseLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pulseLinkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PULSE.red,
  },
  pulseLinkText: {
    fontSize: 12,
    fontWeight: '600',
    color: PULSE.red,
  },
  profileCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PULSE.teal,
    marginBottom: 28,
    gap: 16,
  },
  profileAvatarWrap: {
    position: 'relative',
  },
  profileAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#e8d5c4',
  },
  profileEditIcon: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: PULSE.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: PULSE.text,
    marginBottom: 4,
  },
  profileSub: {
    fontSize: 13,
    color: PULSE.textMuted,
    marginBottom: 8,
  },
  xpBarBg: {
    height: 6,
    backgroundColor: PULSE.background,
    borderRadius: 3,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: PULSE.teal,
    borderRadius: 3,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 11,
    color: PULSE.textMuted,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
    gap: 12,
  },
  rowBody: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: PULSE.text,
  },
  rowSub: {
    fontSize: 12,
    color: PULSE.teal,
    marginTop: 2,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: PULSE.background,
    borderRadius: 8,
    padding: 2,
  },
  segBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  segBtnActive: {
    backgroundColor: PULSE.teal,
  },
  segText: {
    fontSize: 13,
    fontWeight: '600',
    color: PULSE.textMuted,
  },
  segTextActive: {
    color: PULSE.text,
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  version: {
    fontSize: 12,
    color: PULSE.textMuted,
    marginBottom: 12,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerLink: {
    fontSize: 13,
    color: PULSE.teal,
    fontWeight: '600',
  },
  footerDot: {
    fontSize: 13,
    color: PULSE.textMuted,
  },
  footerSignOut: {
    fontSize: 13,
    color: PULSE.red,
    fontWeight: '600',
  },
});
