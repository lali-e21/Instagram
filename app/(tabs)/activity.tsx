import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Heart, MessageCircle, UserPlus } from 'lucide-react-native';
import { mockActivities } from "@/utils/mockData";
import { Activity as ActivityType } from '@/types';

export default function ActivityScreen() {
  const [activities] = useState<ActivityType[]>(mockActivities);

  const getActivityIcon = (type: ActivityType['type']) => {
    switch (type) {
      case 'like':
        return <Heart size={20} color="#ed4956" fill="#ed4956" />;
      case 'comment':
        return <MessageCircle size={20} color="#000" />;
      case 'follow':
        return <UserPlus size={20} color="#000" />;
      default:
        return <Heart size={20} color="#000" />;
    }
  };

  const getActivityText = (activity: ActivityType) => {
    switch (activity.type) {
      case 'like':
        return `${activity.user.username} liked your photo.`;
      case 'comment':
        return `${activity.user.username} commented: ${activity.text}`;
      case 'follow':
        return `${activity.user.username} started following you.`;
      default:
        return '';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d`;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Activity</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today</Text>
          {activities.map(activity => (
            <TouchableOpacity key={activity.id} style={styles.activityItem}>
              <View style={styles.activityContent}>
                <Image source={{ uri: activity.user.avatar }} style={styles.avatar} />
                <View style={styles.activityDetails}>
                  <Text style={styles.activityText}>
                    {getActivityText(activity)}
                  </Text>
                  <Text style={styles.timeText}>{formatTime(activity.createdAt)}</Text>
                </View>
                <View style={styles.activityIcon}>
                  {getActivityIcon(activity.type)}
                </View>
              </View>
              {activity.post && (
                <Image source={{ uri: activity.post.images[0] }} style={styles.postThumbnail} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Suggested for you</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          {/* Add more activity items here */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activityContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  activityDetails: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#000',
    lineHeight: 18,
  },
  timeText: {
    fontSize: 12,
    color: '#8e8e8e',
    marginTop: 2,
  },
  activityIcon: {
    marginRight: 12,
  },
  postThumbnail: {
    width: 44,
    height: 44,
    resizeMode: 'cover',
  },
  suggestionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  seeAllText: {
    fontSize: 14,
    color: '#0095f6',
    fontWeight: '600',
  },
});