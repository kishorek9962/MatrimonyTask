import React, { useEffect, useState, useRef } from "react";
import { View, FlatList, Dimensions, StyleSheet, TouchableOpacity, StatusBar, Modal } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, Card, Header, Badge, Avatar, Icon } from "react-native-elements";
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { RootStackParamList } from '../navigation/StackNavigator';
import { RootState, AppDispatch } from '../store/store';
import { fetchProfiles, setSelectedProfile } from '../store/profileSlice';
import { selectProfiles, selectLoading, selectError } from '../store/selectors';
import LinearGradient from "react-native-linear-gradient";
import { AppHeader } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'MyMatches'>;

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

const MatchCard = ({ item, navigation, dispatch }: any) => (
  <View style={styles.cardWrapper}>
    <View style={styles.card}>
      <TouchableOpacity 
        onPress={() => {
          dispatch(setSelectedProfile(item));
          navigation.navigate('ProfileView', { profileId: item.id });
        }}
        activeOpacity={0.9}
      >
        <Card.Image
          source={{ uri: item.images?.[0] || item.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </TouchableOpacity>
      
      <View style={styles.cardDivider} />
      
      <View style={styles.cardContent}>
        <TouchableOpacity 
          onPress={() => {
            dispatch(setSelectedProfile(item));
            navigation.navigate('ProfileView', { profileId: item.id });
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
            {item.name}
          </Text>
          <Text style={styles.details} numberOfLines={4} ellipsizeMode="tail">
            {item.age} Yrs, 5 ft 2 in, {item.occupation}, {item.location}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.btnRow}>
          <Button
            title="Yes"
            icon={<Icon name="check" type="material" size={16} color="#fff" />}
            buttonStyle={styles.yesBtn}
            titleStyle={styles.yesBtnText}
            containerStyle={styles.yesBtnContainer}
            onPress={() => {
              dispatch(setSelectedProfile(item));
              navigation.navigate('ProfileView', { profileId: item.id });
            }}
          />
          <Button
            title="No"
            icon={<Icon name="close" type="material" size={16} color="#666" />}
            type="outline"
            buttonStyle={styles.noBtn}
            titleStyle={styles.noBtnText}
            containerStyle={styles.noBtnContainer}
          />
        </View>
      </View>
    </View>
  </View>
);

export default function MyMatches() {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const [showMenu, setShowMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const menuButtonRef = useRef<any>(null);
  const { width } = Dimensions.get('window');
  
  const profiles = useSelector(selectProfiles);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchProfiles());
  }, [dispatch]);

  const handleMenuPress = () => {
    if (menuButtonRef.current) {
      menuButtonRef.current.measure((fx: number, fy: number, width: number, height: number, px: number, py: number) => {
        setMenuPosition({
          x: px - 200, 
          y: py + height + 5, 
        });
        setShowMenu(true);
      });
    }
  };

  const handleNavigateToDailyRecommendation = () => {
    setShowMenu(false);
    navigation.navigate('DailyRecommendation');
  };

  const handleGoBack = () => {
    navigation.navigate('WelcomeScreen');
  };

  if (loading) {
    return (
      <LinearGradient colors={['#4AB6F8', '#1976D2']} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <AppHeader 
            title="Loading Matches..." 
            showBackButton={false}
          />
          <View style={styles.loadingContainer}>
            <Icon name="favorite" type="material" size={60} color="#fff" />
            <Text h3 style={styles.loadingTitle}>Finding your perfect matches...</Text>
            <Text style={styles.loadingSubtext}>Please wait while we load profiles for you...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient colors={['#4AB6F8', '#1976D2']} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <AppHeader 
            title="Error Loading Matches" 
            showBackButton={true}
            onBackPress={handleGoBack}
          />
          <View style={styles.errorContainer}>
            <Icon name="error-outline" type="material" size={60} color="#fff" />
            <Text h3 style={styles.errorTitle}>Oops! Something went wrong</Text>
            <Text style={styles.errorText}>{error}</Text>
            <Button
              title="Try Again"
              icon={<Icon name="refresh" type="material" size={20} color="#4AB6F8" />}
              buttonStyle={styles.retryButton}
              onPress={() => dispatch(fetchProfiles())}
            />
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#4AB6F8', '#1976D2']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#4AB6F8" />
      <SafeAreaView style={styles.safeArea}>
        <AppHeader 
          title="My Matches" 
          showBackButton={true}
          onBackPress={handleGoBack}
          rightComponent={
            <TouchableOpacity ref={menuButtonRef} onPress={handleMenuPress}>
              <MaterialIcon name="more-vert" size={24} color="#fff" />
            </TouchableOpacity>
          }
        />
        <View style={styles.headerContainer}>
          <View style={styles.profileCountContainer}>
            <Text style={styles.profileCount}>{profiles.length} Profiles pending with me</Text>
            <Badge
              value="5 NEW"
              badgeStyle={styles.newBadge}
              textStyle={styles.newBadgeText}
            />
          </View>
        </View>
        
        <FlatList
          data={profiles}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <MatchCard item={item} navigation={navigation} dispatch={dispatch} />
          )}
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        />

        {profiles.length > 1 && (
          <View style={styles.swipeHintContainer}>
            <Icon name="swipe" type="material" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.swipeHintText}>Swipe right to see more profiles</Text>
          </View>
        )}

        <Modal
          visible={showMenu}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowMenu(false)}
        >
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setShowMenu(false)}
          >
            <View 
              style={[
                styles.menuDropdown, 
                { 
                  top: menuPosition.y, 
                  right: width - menuPosition.x - 220 
                }
              ]}
            >
              <TouchableOpacity style={styles.menuItem} onPress={handleNavigateToDailyRecommendation}>
                <Icon name="favorite" size={20} color="#4A90E2" style={styles.menuIcon} />
                <Text style={styles.menuText}>Daily Recommendations</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#4AB6F8",
  },
  safeArea: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  profileCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCount: { 
    fontSize: 20, 
    fontWeight: "bold", 
    color: '#fff',
    marginRight: 10,
  },
  newBadge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderColor: '#fff',
    borderWidth: 1,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  loadingHeader: {
    fontSize: 18, 
    fontWeight: "600", 
    color: '#fff',
    textAlign: 'center',
  },
  flatListContainer: {
    paddingVertical: 20,
  },
  cardWrapper: {
    width: width * 0.75,
    marginHorizontal: width * 0.125,
    height: '80%',            
    alignSelf: 'center',
  },
  card: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: '#fff',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  image: {
    height: height * 0.4,       
    width: '100%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 0,
  },
  cardContent: {
    minHeight: 140,   
    // maxHeight: 160,
    padding: 12,
    paddingBottom: 22, 
    // backgroundColor: '#fff',
    justifyContent: 'space-between',
    flex: 1,
    // backgroundColor:'red',
  },
  name: { 
    fontSize: 16, 
    fontWeight: "bold", 
    color: '#333',
    marginBottom: 4,
    lineHeight: 20,
  },
  details: { 
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
    marginBottom: 8,
    minHeight: 54, 
  },
  textContent: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  btnRow: { 
    flexDirection: "row", 
    gap: 8,
    marginTop: 'auto', 
    marginBottom: 0,
  },
  
  yesBtn: { 
    backgroundColor: "#FF9500",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 16,
    height: 36,
  },
  noBtn: { 
    borderColor: "#ccc",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
    height: 36,
  },
  yesBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  yesBtnContainer: { flex: 1, marginRight: 4 },
  noBtnContainer: { flex: 1, marginLeft: 4 },

  noBtnText: {
    color: '#666',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  loadingTitle: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  loadingSubtext: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  errorTitle: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  menuDropdown: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 0,
    minWidth: 220,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  menuIcon: {
    marginRight: 15,
  },
  menuText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 20,
  },
  swipeHintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  swipeHintText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
    textAlign: 'center',
  },
});
