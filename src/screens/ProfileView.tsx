import React, { useMemo, useCallback, useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Icon } from 'react-native-elements';
import { useSelector } from 'react-redux';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState } from '../store/store';
import { selectProfileById } from '../store/selectors';
import { RootStackParamList } from '../navigation/StackNavigator';
import { OverlayHeader } from '../components';

type ProfileViewRouteProp = RouteProp<RootStackParamList, 'ProfileView'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProfileView'>;

const { width, height } = Dimensions.get('window');

const ProfileView: React.FC = React.memo(() => {
  const route = useRoute<ProfileViewRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  
  const profileId = route.params?.profileId;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const profile = useSelector((state: RootState) => 
    profileId ? selectProfileById(state, profileId) : null
  );

  const memoizedProfile = useMemo(() => profile, [profile]);

  const images = useMemo(() => {
    if (memoizedProfile?.images && memoizedProfile.images.length > 0) {
      return memoizedProfile.images;
    }
    return memoizedProfile?.image ? [memoizedProfile.image] : [];
  }, [memoizedProfile]);

  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleImageScroll = useCallback((event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    setCurrentImageIndex(roundIndex);
  }, []);

  if (!memoizedProfile) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorImageWrapper}>
          <OverlayHeader 
            title="Profile Not Found" 
            onBackPress={handleGoBack} 
          />
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              {profileId ? 'Profile not found' : 'No profile ID provided'}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageWrapper}>
        <FlatList
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleImageScroll}
          keyExtractor={(item, index) => `${index}`}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={styles.image} />
          )}
        />
        
        <OverlayHeader 
          title={memoizedProfile.id.toString()} 
          onBackPress={handleGoBack} 
        />
        
        <View style={styles.imageOverlay}>
          <View style={styles.dotsContainer}>
            <View style={styles.dots}>
              {images.map((_, index) => (
                <Text 
                  key={index} 
                  style={{ 
                    color: index === currentImageIndex ? "#fff" : "rgba(255,255,255,0.5)",
                    fontSize: 12,
                    marginHorizontal: 2
                  }}
                >
                  ●
                </Text>
              ))}
            </View>
          </View>
          <View style={styles.counterContainer}>
            <View style={styles.counter}>
              <Text style={{ color: "#fff", fontSize: 12 }}>
                {currentImageIndex + 1}/{images.length}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.detailsCardContainer}>
        <ScrollView 
          style={styles.detailsCard}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.name}>{memoizedProfile.name}</Text>
          <Text style={styles.basicDetails}>
            {memoizedProfile.age} Yrs, {memoizedProfile.height}, {memoizedProfile.occupation}, {memoizedProfile.location}
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.sectionText}>
              {memoizedProfile.about}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Family Details</Text>
            <Text style={styles.sectionText}>
              Father: {memoizedProfile.familyDetails?.father}{'\n'}Mother: {memoizedProfile.familyDetails?.mother}{'\n'}Siblings: {memoizedProfile.familyDetails?.siblings}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Lifestyle & Interests</Text>
            <Text style={styles.sectionText}>
              Diet: {memoizedProfile.lifestyle?.diet}{'\n'}Hobbies: {memoizedProfile.lifestyle?.hobbies}
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#4A90E2" 
  },
  errorImageWrapper: {
    flex: 1,
    backgroundColor: "#4A90E2",
    position: "relative",
  },
  imageWrapper: { 
    width, 
    height: height * 0.45 
  },
  image: { 
    width: width, 
    height: height * 0.45 
  },
  imageOverlay: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    height: 60, 
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  dotsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dots: { 
    flexDirection: "row",
    // backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    // borderRadius: 15,
  },
  counterContainer: {
    position: "absolute",
    bottom: 10,
    right: 16,
  },
  counter: { 
    backgroundColor: "rgba(0,0,0,0.5)", 
    paddingHorizontal: 8,
    paddingVertical: 4, 
    borderRadius: 6 
  },
  detailsCardContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
  },
  detailsCard: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40, 
  },
  name: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 6 
  },
  basicDetails: { 
    fontSize: 14, 
    color: "#555", 
    marginBottom: 12 
  },
  section: { 
    marginBottom: 16 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: "600", 
    marginBottom: 4 
  },
  sectionText: { 
    fontSize: 14, 
    color: "#666", 
    lineHeight: 20 
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 80,
  },
  errorText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default ProfileView;
