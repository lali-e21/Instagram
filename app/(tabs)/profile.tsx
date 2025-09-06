import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Settings, Grid2x2 as Grid, Bookmark, UserCheck } from 'lucide-react-native';
import ProfileStats from '@/components/ProfileStats';

const { width } = Dimensions.get('window');
const imageSize = (width - 6) / 3;

const currentUser = {
  id: 'current',
  username: 'you',
  fullName: 'Your Name',
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
  bio: 'Living life to the fullest ✨\n📍 San Francisco',
  website: 'yourwebsite.com',
  followerCount: 2450,
  followingCount: 1890,
  postCount: 156,
  isFollowing: false,
  hasStory: false,
};

const userPosts = [
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
  'https://images.pexels.com/photos/1553962/pexels-photo-1553962.jpeg',
  'https://images.pexels.com/photos/1591057/pexels-photo-1591057.jpeg',
  'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg',
  'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg',
];

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'posts' | 'tagged'>('posts');

  const handleFollowersPress = () => {
    console.log('Show followers');
  };

  const handleFollowingPress = () => {
    console.log('Show following');
  };

  const handleEditProfile = () => {
    console.log('Edit profile');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.username}>{currentUser.username}</Text>
        <TouchableOpacity>
          <Settings size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <View style={styles.profileHeader}>
            <Image source={{ uri: currentUser.avatar }} style={styles.profileImage} />
            <ProfileStats
              posts={currentUser.postCount}
              followers={currentUser.followerCount}
              following={currentUser.followingCount}
              onFollowersPress={handleFollowersPress}
              onFollowingPress={handleFollowingPress}
            />
          </View>

          <View style={styles.profileDetails}>
            <Text style={styles.fullName}>{currentUser.fullName}</Text>
            <Text style={styles.bio}>{currentUser.bio}</Text>
            {currentUser.website && (
              <Text style={styles.website}>{currentUser.website}</Text>
            )}
          </View>

          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Story Highlights */}
        <View style={styles.highlights}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity style={styles.highlight}>
              <View style={styles.highlightCircle}>
                <Text style={styles.highlightText}>+</Text>
              </View>
              <Text style={styles.highlightLabel}>New</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabNavigation}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'posts' && styles.activeTab]}
            onPress={() => setActiveTab('posts')}
          >
            <Grid size={20} color={activeTab === 'posts' ? '#000' : '#8e8e8e'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'tagged' && styles.activeTab]}
            onPress={() => setActiveTab('tagged')}
          >
            <UserCheck size={20} color={activeTab === 'tagged' ? '#000' : '#8e8e8e'} />
          </TouchableOpacity>
        </View>

        {/* Posts Grid */}
        <View style={styles.postsGrid}>
          {userPosts.map((image, index) => (
            <TouchableOpacity key={index} style={styles.postItem}>
              <Image source={{ uri: image }} style={styles.postImage} />
            </TouchableOpacity>
          ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
  username: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  profileInfo: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileImage: {
    width: 86,
    height: 86,
    borderRadius: 43,
    marginRight: 24,
  },
  profileDetails: {
    marginBottom: 16,
  },
  fullName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  bio: {
    fontSize: 14,
    color: '#000',
    lineHeight: 18,
    marginBottom: 4,
  },
  website: {
    fontSize: 14,
    color: '#00376b',
  },
  editButton: {
    borderWidth: 1,
    borderColor: '#dbdbdb',
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  highlights: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
  highlight: {
    alignItems: 'center',
    marginRight: 16,
  },
  highlightCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#dbdbdb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  highlightText: {
    fontSize: 24,
    color: '#8e8e8e',
  },
  highlightLabel: {
    fontSize: 12,
    color: '#000',
  },
  tabNavigation: {
    flexDirection: 'row',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
  activeTab: {
    borderBottomColor: '#000',
  },
  postsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 1,
  },
  postItem: {
    width: imageSize,
    height: imageSize,
    marginBottom: 2,
  },
  postImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});