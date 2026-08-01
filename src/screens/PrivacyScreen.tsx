import React from 'react';
import { sharedStyles } from '../theme/sharedStyles';
import { View, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { useCMSLayout } from '../hooks/useCMSLayout';
import PrivacyPolicyBlock from '../renderer/PrivacyPolicyBlock';
import type{ PrivacyPolicyData } from '../types/cms';


export const PrivacyScreen: React.FC = () => {
  const { data, isLoading, isFetching, refetch } = useCMSLayout('legal/privacy_policy');

  if (isLoading || !data) {
    return (
      <View style={sharedStyles.loaderContainer}>
        <ActivityIndicator size="large" color="#C8102E" />
      </View>
    );
  }

  if ('title' in data && 'content' in data) {
    return (
      <View style={sharedStyles.container}>
        <FlatList
          data={[data as unknown as PrivacyPolicyData]}
          keyExtractor={(item) => item.title}
          renderItem={({ item }) => <PrivacyPolicyBlock data={item} />}
          contentContainerStyle={sharedStyles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={isFetching}
              onRefresh={refetch}
              tintColor="#C8102E"
              colors={['#C8102E']}
            />
          }
        />
      </View>
    );
  }

 
};