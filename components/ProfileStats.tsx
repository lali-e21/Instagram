import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ProfileStatsProps {
  posts: number;
  followers: number;
  following: number;
  onFollowersPress: () => void;
  onFollowingPress: () => void;
}

export default function ProfileStats({
  posts,
  followers,
  following,
  onFollowersPress,
  onFollowingPress,
}: ProfileStatsProps) {
  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <Text style={styles.number}>{formatCount(posts)}</Text>
        <Text style={styles.label}>posts</Text>
      </View>
      <TouchableOpacity style={styles.stat} onPress={onFollowersPress}>
        <Text style={styles.number}>{formatCount(followers)}</Text>
        <Text style={styles.label}>followers</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.stat} onPress={onFollowingPress}>
        <Text style={styles.number}>{formatCount(following)}</Text>
        <Text style={styles.label}>following</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  stat: {
    alignItems: 'center',
  },
  number: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
});