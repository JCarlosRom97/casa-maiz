import React from 'react';
import { View, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { useCMSLayout } from '../hooks/useCMSLayout';
import { DynamicBlockRenderer } from '../components/DynamicBlockRenderer';
import { sharedStyles } from '../theme/sharedStyles';

/**
 * Menu Screen component responsible for displaying the server-driven restaurant menu layout.
 * Fetches the 'menu' slug configuration via `useCMSLayout` and renders dynamic UI blocks
 * with memory-optimized list virtualization and background refetching controls.
 */
export const MenuScreen: React.FC = () => {
  const { data, isLoading, isFetching, refetch } = useCMSLayout('menu');

  // Display full-screen activity indicator exclusively during initial fetch when no cached layout exists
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
      // Memory and render optimizations for heavy CMS block lists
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
    />
  );
};