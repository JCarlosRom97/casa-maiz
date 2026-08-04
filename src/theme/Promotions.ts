import { Dimensions, StyleSheet } from "react-native";
// Screen width to calculate card sizes dynamically
const { width } = Dimensions.get('window');
export const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 16,
    color: '#333',
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16, // Spacing between cards (requires React Native 0.71+)
  },
  card: {
    width: width * 0.75, // Takes 75% of screen width so the next card peaks in
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    // Drop shadow
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    // Fix gap fallback for iOS if not fully supported in your RN version
    marginRight: 16, 
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#E5E5E5',
  },
  content: {
    padding: 16,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '600',
    color: '#C8102E', // Brand primary color
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  ctaButton: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  ctaText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  }
});