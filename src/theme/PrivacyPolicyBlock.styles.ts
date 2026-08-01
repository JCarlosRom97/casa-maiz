import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';

export const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: tokens.colors.background.app,
  },
  container: {
    paddingHorizontal: tokens.layout.horizontalPadding,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  titleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  shieldIcon: {
    fontSize: 24,
  },
  title: {
    ...tokens.typography.headingBlock,
    fontSize: 24,
    color: '#0F172A',
    letterSpacing: -0.5,
    flexShrink: 1,
  },
  summaryCard: {
    backgroundColor: tokens.colors.background.card,
    borderRadius: tokens.radii.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: tokens.colors.border.slate,
    ...tokens.shadows.cardSubtle,
  },
  summary: {
    ...tokens.typography.bodyMedium,
    fontWeight: '500',
    color: tokens.colors.text.slate,
    marginBottom: 12,
  },
  dateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.colors.background.badge,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: tokens.radii.md,
    alignSelf: 'flex-start',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: tokens.colors.status.success,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  contentBody: {
    backgroundColor: tokens.colors.background.card,
    borderRadius: tokens.radii.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: tokens.colors.border.slate,
  },
  paragraph: {
    ...tokens.typography.bodyMedium,
    color: tokens.colors.text.slate,
    marginBottom: 16,
  },
  linkText: {
    color: tokens.colors.brand.primary,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});