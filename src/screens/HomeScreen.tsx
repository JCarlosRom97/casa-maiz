import React from 'react';
import { sharedStyles } from '../theme/sharedStyles';
import { View, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { useCMSLayout } from '../hooks/useCMSLayout';
import { DynamicBlockRenderer } from '../components/DynamicBlockRenderer';
import { PromotionsCarousel } from '../components/PromotionsCarousel';

/**
 * Main application Home Screen.
 * Fetches server-driven screen definitions via `useCMSLayout` and renders dynamic CMS blocks
 * inside an optimized `FlatList` with pull-to-refresh capabilities.
 */
export const HomeScreen: React.FC = () => {
  const { data, isLoading, isFetching, refetch } = useCMSLayout('home');

  // Renders a full-screen loader strictly during initial cache population when no layout payload exists
  if (isLoading && !data) {
    return (
      <View style={sharedStyles.loaderContainer}>
        <ActivityIndicator size="large" color="#C8102E" />
      </View>
    );
  }

  return (
    <FlatList
      data={data?.layout || []}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <DynamicBlockRenderer block={item} />}
      contentContainerStyle={sharedStyles.listContainer}
      // Performance optimizations for complex server-driven block structures
      removeClippedSubviews={true}
      initialNumToRender={4}
      maxToRenderPerBatch={6}
      windowSize={5}
      refreshControl={
        <RefreshControl
          refreshing={isFetching}
          onRefresh={refetch}
          tintColor="#C8102E"
          colors={['#C8102E']}
        />
      }
      ListFooterComponent={<PromotionsCarousel />}
    />
  );
};