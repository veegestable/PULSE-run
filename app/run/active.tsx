import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  View,
  Dimensions,
} from 'react-native';

import { PULSE } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAP_PADDING = 24;
const MAP_WIDTH = SCREEN_WIDTH - MAP_PADDING * 2;
const MAP_HEIGHT = Math.min(320, SCREEN_HEIGHT * 0.38);

export default function RunActiveScreen() {
  const [chaseDistance, setChaseDistance] = useState(30);
  const [heartRate, setHeartRate] = useState(164);
  const [pace, setPace] = useState("4'32\"");
  const [timeActive, setTimeActive] = useState(12 * 60 + 45); // 12:45 in seconds
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setTimeActive((t) => t + 1);
      setChaseDistance((d) => Math.max(10, d + (Math.random() > 0.6 ? 2 : -3)));
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const dangerRatio = Math.max(0, Math.min(1, 1 - (chaseDistance - 10) / 90));

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <View style={styles.map}>
          <View style={styles.grid} />
          <View
            style={[
              styles.youMarker,
              {
                left: MAP_WIDTH / 2 - 20,
                top: MAP_HEIGHT / 2 + 20,
              },
            ]}>
            <View style={styles.youDot} />
            <View style={styles.youLabel}>
              <ThemedText style={styles.youLabelText}>YOU</ThemedText>
            </View>
          </View>
          <View
            style={[
              styles.chaserMarker,
              {
                left: MAP_WIDTH / 2 - 40,
                top: MAP_HEIGHT / 2 - 60,
              },
            ]}>
            <View style={styles.chaserDiamond} />
            <View style={styles.chaserLabel}>
              <ThemedText style={styles.chaserLabelText}>CHASER_LOC_01</ThemedText>
            </View>
          </View>
        </View>
        <View style={styles.zoomControls}>
          <Pressable style={styles.zoomBtn}>
            <ThemedText style={styles.zoomText}>+</ThemedText>
          </Pressable>
          <Pressable style={styles.zoomBtn}>
            <ThemedText style={styles.zoomText}>−</ThemedText>
          </Pressable>
        </View>
      </View>

      <View style={styles.metrics}>
        <View style={styles.chaseSection}>
          <ThemedText style={styles.metricLabel}>CHASE DISTANCE</ThemedText>
          <View style={styles.chaseValueRow}>
            <ThemedText style={styles.chaseValue}>{chaseDistance}</ThemedText>
            <ThemedText style={styles.chaseUnit}>m</ThemedText>
          </View>
          <View style={styles.dangerBarBg}>
            <View
              style={[
                styles.dangerBarFill,
                { width: `${dangerRatio * 100}%` },
              ]}
            />
          </View>
        </View>

        <View style={styles.metricRow}>
          <View style={styles.metricBlock}>
            <ThemedText style={styles.metricLabel}>HEART RATE</ThemedText>
            <View style={styles.hrRow}>
              <ThemedText style={styles.metricValue}>{heartRate} BPM</ThemedText>
              <View style={styles.ecgLine} />
            </View>
          </View>
          <View style={styles.metricBlock}>
            <ThemedText style={styles.metricLabel}>PACE</ThemedText>
            <ThemedText style={styles.metricValue}>{pace}/km</ThemedText>
          </View>
          <View style={styles.metricBlock}>
            <ThemedText style={styles.metricLabel}>TIME ACTIVE</ThemedText>
            <ThemedText style={styles.metricValue}>
              {formatTime(timeActive)}
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable
          style={[styles.controlBtn, styles.pauseBtn]}
          onPress={() => setPaused((p) => !p)}>
          <ThemedText style={styles.controlBtnText}>II PAUSE</ThemedText>
        </Pressable>
        <Pressable
          style={[styles.controlBtn, styles.stopBtn]}
          onPress={() => router.back()}>
          <ThemedText style={styles.controlBtnText}>■ STOP</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PULSE.background,
    paddingTop: 56,
  },
  mapContainer: {
    paddingHorizontal: MAP_PADDING,
    marginBottom: 20,
    position: 'relative',
  },
  map: {
    width: MAP_WIDTH,
    height: MAP_HEIGHT,
    backgroundColor: PULSE.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
    overflow: 'hidden',
    position: 'relative',
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    opacity: 0.15,
    borderWidth: 1,
    borderColor: PULSE.teal,
    borderStyle: 'dashed',
  },
  youMarker: {
    position: 'absolute',
    alignItems: 'center',
  },
  youDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: PULSE.teal,
    backgroundColor: PULSE.text,
  },
  youLabel: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: PULSE.teal,
    borderRadius: 10,
  },
  youLabelText: {
    fontSize: 10,
    fontWeight: '700',
    color: PULSE.text,
  },
  chaserMarker: {
    position: 'absolute',
    alignItems: 'center',
  },
  chaserDiamond: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 20,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: PULSE.red,
  },
  chaserLabel: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: PULSE.red,
    borderRadius: 6,
  },
  chaserLabelText: {
    fontSize: 10,
    fontWeight: '700',
    color: PULSE.text,
  },
  zoomControls: {
    position: 'absolute',
    right: MAP_PADDING + 12,
    top: 12,
    gap: 8,
  },
  zoomBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: PULSE.card,
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomText: {
    fontSize: 20,
    color: PULSE.text,
    fontWeight: '600',
  },
  metrics: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  chaseSection: {
    marginBottom: 20,
  },
  metricLabel: {
    fontSize: 11,
    color: PULSE.textMuted,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  chaseValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 8,
  },
  chaseValue: {
    fontSize: 36,
    fontWeight: '700',
    color: PULSE.text,
  },
  chaseUnit: {
    fontSize: 18,
    fontWeight: '600',
    color: PULSE.red,
  },
  dangerBarBg: {
    height: 8,
    backgroundColor: PULSE.card,
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
  },
  dangerBarFill: {
    height: '100%',
    backgroundColor: PULSE.red,
    borderRadius: 3,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 16,
  },
  metricBlock: {
    flex: 1,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: PULSE.text,
  },
  hrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ecgLine: {
    width: 48,
    height: 20,
    borderLeftWidth: 2,
    borderLeftColor: PULSE.teal,
    borderBottomWidth: 2,
    borderBottomColor: PULSE.teal,
    opacity: 0.8,
  },
  controls: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  controlBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  pauseBtn: {
    backgroundColor: PULSE.card,
    borderWidth: 1,
    borderColor: PULSE.cardBorder,
  },
  stopBtn: {
    backgroundColor: PULSE.red,
  },
  controlBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: PULSE.text,
  },
});
