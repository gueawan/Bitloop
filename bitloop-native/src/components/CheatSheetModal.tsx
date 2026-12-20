import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { AppLocale, CheatSheet } from '../models/types';
import { AppText } from './AppText';
import { CloseIcon } from './Icons';
import { SlideUpSheet } from './SlideUpSheet';

interface CheatSheetModalProps {
  visible: boolean;
  cheatSheet: CheatSheet | null;
  unitTitle?: string;
  locale: AppLocale;
  codeFontSizePx?: number;
  animationsEnabled?: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = React.memo(({
  visible,
  cheatSheet,
  unitTitle,
  locale,
  codeFontSizePx = 13.5,
  animationsEnabled = true,
  onClose,
}) => {
  const { theme } = useTheme();

  return (
    <SlideUpSheet
      visible={visible && Boolean(cheatSheet)}
      onClose={onClose}
      animationsEnabled={animationsEnabled}
      maxHeightRatio={0.86}
    >
      {cheatSheet ? (
        <>
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <View style={styles.headerTextWrap}>
              {unitTitle ? (
                <AppText weight="extraBold" style={[styles.eyebrow, { color: theme.accent }]} numberOfLines={1}>
                  {unitTitle}
                </AppText>
              ) : null}
              <AppText weight="extraBold" style={[styles.title, { color: theme.text }]} numberOfLines={2}>
                {cheatSheet.title[locale]}
              </AppText>
            </View>
            <Pressable
              onPress={onClose}
              accessibilityLabel={locale === 'id' ? 'Tutup ringkasan' : 'Close cheat sheet'}
              style={[
                styles.closeBtn,
                { backgroundColor: theme.bg, borderColor: theme.border },
              ]}
            >
              <CloseIcon size={18} color={theme.text} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
            {cheatSheet.rules.map((rule, idx) => (
              <View
                key={`${rule.title.en}-${idx}`}
                style={[
                  styles.ruleCard,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
              >
                <AppText weight="extraBold" style={[styles.ruleTitle, { color: theme.text }]}>
                  {idx + 1}. {rule.title[locale]}
                </AppText>
                <AppText weight="regular" style={[styles.ruleDesc, { color: theme.textMuted }]}>
                  {rule.description[locale]}
                </AppText>
                <View
                  style={[
                    styles.codeBox,
                    { backgroundColor: theme.codeBg, borderColor: theme.border },
                  ]}
                >
                  <AppText
                    mono
                    weight="semiBold"
                    style={{
                      color: theme.accent,
                      fontSize: codeFontSizePx,
                      lineHeight: Math.round(codeFontSizePx * 1.48),
                    }}
                  >
                    {rule.syntax}
                  </AppText>
                </View>
              </View>
            ))}

            {cheatSheet.exampleCode ? (
              <View
                style={[
                  styles.ruleCard,
                  { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                ]}
              >
                <AppText weight="extraBold" style={[styles.eyebrow, { color: theme.accent }]}>
                  {cheatSheet.exampleTitle[locale]}
                </AppText>
                <View
                  style={[
                    styles.codeBox,
                    { backgroundColor: theme.codeBg, borderColor: theme.border },
                  ]}
                >
                  <AppText
                    mono
                    weight="regular"
                    style={{
                      color: theme.text,
                      fontSize: codeFontSizePx,
                      lineHeight: Math.round(codeFontSizePx * 1.48),
                    }}
                  >
                    {cheatSheet.exampleCode}
                  </AppText>
                </View>
              </View>
            ) : null}
          </ScrollView>
        </>
      ) : null}
    </SlideUpSheet>
  );
});

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTextWrap: { flex: 1, gap: 2 },
  eyebrow: { fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase' },
  title: { fontSize: 17 },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 28, gap: 12 },
  ruleCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  ruleTitle: { fontSize: 14 },
  ruleDesc: { fontSize: 12.5, lineHeight: 19 },
  codeBox: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
  },
});
