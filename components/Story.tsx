import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Story as StoryType } from '@/types';

interface StoryProps {
  story: StoryType;
  onPress: (storyId: string) => void;
}

export default function Story({ story, onPress }: StoryProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(story.id)}
    >
      <View style={[styles.avatarContainer, story.isViewed && styles.viewedStory]}>
        <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
      </View>
      <Text style={styles.username} numberOfLines={1}>
        {story.user.username}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 16,
    width: 70,
  },
  avatarContainer: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 2,
    borderColor: '#ed4956',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  viewedStory: {
    borderColor: '#c7c7c7',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  username: {
    fontSize: 12,
    color: '#000',
    textAlign: 'center',
  },
});