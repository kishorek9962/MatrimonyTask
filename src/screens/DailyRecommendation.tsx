import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  Dimensions,
  StatusBar,
  ToastAndroid,
  Alert,
  Platform,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, Icon, Card, Avatar } from 'react-native-elements';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import Swiper from 'react-native-deck-swiper';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState, AppDispatch } from '../store/store';
import { fetchProfiles, swipeProfile, setSelectedProfile } from '../store/profileSlice';
import { selectProfiles, selectLoading, selectError } from '../store/selectors';
import { Profile } from '../types/Profile';
import { RootStackParamList } from '../navigation/StackNavigator';
import { AppHeader } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'DailyRecommendation'>;

const { width, height } = Dimensions.get('window');

const ProfileCard = React.memo<{
  item: Profile;
  cardIndex: number;
  onProfileTap: (profile: Profile) => void;
  onShortlist: (cardIndex: number) => void;
  onInterested: (cardIndex: number) => void;
  onReject: (cardIndex: number) => void;
}>(({ item, cardIndex, onProfileTap, onShortlist, onInterested, onReject }) => {
  const handleShortlistPress = useCallback((e: any) => {
    e.stopPropagation();
    onShortlist(cardIndex);
  }, [onShortlist, cardIndex]);

  const handleInterestedPress = useCallback((e: any) => {
    e.stopPropagation();
    onInterested(cardIndex);
  }, [onInterested, cardIndex]);

  const handleRejectPress = useCallback((e: any) => {
    e.stopPropagation();
    onReject(cardIndex);
  }, [onReject, cardIndex]);

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => onProfileTap(item)}
      activeOpacity={0.9}
    >
      <View style={styles.imageWrapper}>
        <Avatar
          source={{ uri: item.images?.[0] || item.image }}
          avatarStyle={styles.image}
          containerStyle={styles.avatarContainer}
        />
      </View>
      
      <View style={styles.cardDivider} />
      
      <View style={styles.cardContent}>
        <View style={styles.detailsContainer}>
          <View style={styles.tagRow}>
            <Icon name="verified" type="material" size={16} color="#1976D2" />
            <Text style={styles.tagVerified}>Verified</Text>
            <Icon name="star" type="material" size={16} color="#9C27B0" />
            <Text style={styles.tagPremium}>Premium NRI</Text>
          </View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.details} numberOfLines={3} ellipsizeMode="tail">
            {item.age} Yrs, 5 ft 5 in, {item.occupation}, {item.location}
          </Text>
        </View>
        <View style={styles.actionRow}>
          <Button
            title="Shortlist"
            icon={<Icon name="star-border" type="material" size={20} color="#666" />}
            buttonStyle={styles.shortlistButton}
            titleStyle={styles.actionText}
            onPress={handleShortlistPress}
          />
          <Text style={styles.likeText}>Like her?</Text>
          <View style={styles.actionButtons}>
            <Button
              icon={<Icon name="close" type="material" color="#fff" size={20} />}
              buttonStyle={styles.rejectBtn}
              onPress={handleRejectPress}
            />
            <Button
              icon={<Icon name="check" type="feather" color="#fff" size={20} />}
              buttonStyle={styles.tickBtn}
              onPress={handleInterestedPress}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const DailyRecommendation: React.FC = React.memo(() => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<NavigationProp>();
  
  const profiles = useSelector(selectProfiles);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  
  const [cardIndex, setCardIndex] = useState(0);

  useEffect(() => {
    dispatch(fetchProfiles());
  }, [dispatch]);

  const showToast = useCallback((msg: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.SHORT);
    } else {
      Alert.alert(msg);
    }
  }, []);

  const handleSwipeRight = useCallback((cardIndex: number) => {
    const profile = profiles[cardIndex];
    if (profile) {
      dispatch(swipeProfile({
        profileId: profile.id,
        action: 'interested',
      }));
      showToast('Interested');
    }
  }, [dispatch, profiles, showToast]);

  const handleSwipeLeft = useCallback((cardIndex: number) => {
    const profile = profiles[cardIndex];
    if (profile) {
      dispatch(swipeProfile({
        profileId: profile.id,
        action: 'not_interested',
      }));
      showToast('Not Interested');
    }
  }, [dispatch, profiles, showToast]);

  const handleShortlist = useCallback((cardIndex: number) => {
    const profile = profiles[cardIndex];
    if (profile) {
      dispatch(swipeProfile({
        profileId: profile.id,
        action: 'shortlisted',
      }));
      showToast('Shortlisted');
      setCardIndex(prev => prev + 1);
    }
  }, [dispatch, profiles, showToast]);

  const handleInterested = useCallback((cardIndex: number) => {
    const profile = profiles[cardIndex];
    if (profile) {
      dispatch(swipeProfile({
        profileId: profile.id,
        action: 'interested',
      }));
      showToast('Interested');
      setCardIndex(prev => prev + 1);
    }
  }, [dispatch, profiles, showToast]);

  const handleReject = useCallback((cardIndex: number) => {
    const profile = profiles[cardIndex];
    if (profile) {
      dispatch(swipeProfile({
        profileId: profile.id,
        action: 'not_interested',
      }));
      showToast('Not Interested');
      setCardIndex(prev => prev + 1);
    }
  }, [dispatch, profiles, showToast]);

  const handleProfileTap = useCallback((profile: Profile) => {
    dispatch(setSelectedProfile(profile));
    navigation.navigate('ProfileView', { profileId: profile.id });
  }, [dispatch, navigation]);

  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleRetry = useCallback(() => {
    dispatch(fetchProfiles());
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchProfiles());
  }, [dispatch]);

  const mainGradientColors = useMemo(() => ['#58ba6c', '#21b0bb', '#f1f1f1','#f1f1f1'], []);
  const mainGradientLocations = useMemo(() => [0, 0.5, 0.5, 1], []);
  const mainGradientStart = useMemo(() => ({ x: 0.5, y: 0 }), []);
  const mainGradientEnd = useMemo(() => ({ x: 0.5, y: 1 }), []);
  
  const simpleGradientColors = useMemo(() => mainGradientColors, []);

  const renderCard = useCallback((item: Profile) => (
    <ProfileCard
      item={item}
      cardIndex={cardIndex}
      onProfileTap={handleProfileTap}
      onShortlist={handleShortlist}
      onInterested={handleInterested}
      onReject={handleReject}
    />
  ), [cardIndex, handleProfileTap, handleShortlist, handleInterested, handleReject]);

  const swiperProps = useMemo(() => ({
    cards: profiles,
    cardIndex,
    renderCard,
    onSwipedRight: handleSwipeRight,
    onSwipedLeft: handleSwipeLeft,
    backgroundColor: "transparent",
    stackSize: 3,
    verticalSwipe: false,
    cardVerticalMargin: 30,
    cardHorizontalMargin: 15,
    marginTop: 20,
    marginBottom: 20,
    stackSeparation:-25,    
    animateCardOpacity: true  
  }), [profiles, cardIndex, renderCard, handleSwipeRight, handleSwipeLeft]);

  if (loading) {
    return (
      <LinearGradient 
        colors={simpleGradientColors} 
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <AppHeader title="Daily Recommendations" onBackPress={handleGoBack} />
          <View style={styles.loadingContent}>
            <Icon name="favorite" type="material" size={60} color="#fff" />
            <Text h3 style={styles.loadingTitle}>Finding Perfect Matches</Text>
            <Text style={styles.loadingSubtext}>Please wait while we load profiles for you...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient 
        colors={simpleGradientColors} 
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <AppHeader title="Daily Recommendations" onBackPress={handleGoBack} />
          <View style={styles.errorContent}>
            <Icon name="error-outline" type="material" size={60} color="#fff" />
            <Text h3 style={styles.errorTitle}>Oops! Something went wrong</Text>
            <Text style={styles.errorText}>{error}</Text>
            <Button
              title="Try Again"
              icon={<Icon name="refresh" type="material" size={20} color="#58ba6c" />}
              buttonStyle={styles.retryButton}
              onPress={handleRetry}
            />
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (profiles.length === 0) {
    return (
      <LinearGradient 
        colors={simpleGradientColors} 
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <AppHeader title="Daily Recommendations" onBackPress={handleGoBack} />
          <View style={styles.noMoreContent}>
            <Icon name="celebration" type="material" size={60} color="#4CAF50" />
            <Text h3 style={styles.noMoreTitle}>All caught up!</Text>
            <Text style={styles.noMoreText}>
              You've seen all available profiles. Check back later for new matches!
            </Text>
            <Button
              title="Refresh"
              icon={<Icon name="refresh" type="material" size={20} color="#58ba6c" />}
              buttonStyle={styles.refreshButton}
              onPress={handleRefresh}
            />
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient 
      colors={mainGradientColors} 
      style={styles.container}
      locations={mainGradientLocations}
      start={mainGradientStart}
      end={mainGradientEnd}
    >
      <StatusBar barStyle="light-content" backgroundColor="#43C6AC" />
      <SafeAreaView style={styles.safeArea}>
        <AppHeader title="Daily Recommendations" onBackPress={handleGoBack} />

        <View style={styles.swiperContainer}>
          <Swiper {...swiperProps} />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
});

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 20 
  },
  safeArea: {
    flex: 1,
  },
  swiperContainer: {
    flex: 1,
    paddingTop: 10,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    height: height * 0.65,
    width: width * 0.85,
    alignSelf: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    marginTop: 10,
    marginBottom: 10,
    overflow: 'hidden',
    padding: 0,
    margin: 0,
  },
  avatarContainer: {
    width: '100%',
    height: '100%',
  },
  imageWrapper: {
    height: '60%',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 0,
  },
  image: { 
    width: '100%',
    height: '100%',
  },
  cardContent: { 
    height: '40%',
    padding: 12,
    justifyContent: 'space-between',
    flex: 0,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  tagRow: { 
    flexDirection: 'row', 
    marginBottom: 6,
    alignItems: 'center',
  },
  tagVerified: {
    color: '#1976D2',
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 8,
  },
  tagPremium: {
    color: '#9C27B0',
    fontSize: 12,
    fontWeight: 'bold',
  },
  name: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginBottom: 4,
    lineHeight: 20,
  },
  details: { 
    fontSize: 13, 
    color: '#666',
    lineHeight: 18,
    flex: 1,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingVertical: 0,
    marginTop: 'auto',
  },
  shortlistButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 4,
  },
  actionText: { 
    fontSize: 13, 
    color: '#444' 
  },
  likeText: { 
    fontSize: 13, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rejectBtn: {
    backgroundColor: '#ccc',
    borderRadius: 20,
    padding: 8,
  },
  tickBtn: {
    backgroundColor: '#FF9500',
    borderRadius: 20,
    padding: 8,
  },
  loadingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  noMoreContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingTitle: {
    color: '#000',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  loadingSubtext: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  errorTitle: {
    color: '#000',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  errorText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  retryButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  noMoreTitle: {
    color: '#000',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  noMoreText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  refreshButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
});

export default DailyRecommendation;
