import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50, // Fixed offset for the top status bar
    left: 16,
    right: 16,
    zIndex: 999,
  },
  banner: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
    // Basic drop shadow for depth
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  message: {
    color: '#666',
    marginVertical: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // Spacing between action buttons
    marginTop: 8,
  },
  actionText: {
    color: '#C8102E', // Brand primary color
    fontWeight: 'bold',
  },
  close: {
    paddingLeft: 12,
  },
  closeText: {
    fontSize: 18,
    color: '#999',
  }
});