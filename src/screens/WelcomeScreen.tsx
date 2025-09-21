import React from 'react';
import { View, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { Button, Text, Icon, Card } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/StackNavigator';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'WelcomeScreen'>;

const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const handleGetStarted = () => {
    navigation.navigate('MyMatches');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <View style={styles.content}>
        <View style={styles.logoCard}>
          <View style={styles.logoContainer}>
            <Icon
              name="favorite"
              type="material"
              size={60}
              color="#e91e63"
              style={styles.logoIcon}
            />
          </View>
          <Text style={styles.appName}>MyMatrimony</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>Find Your Perfect Match</Text>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.featureCard}>
            <View style={styles.featureContent}>
              <Icon
                name="search"
                type="material"
                size={32}
                color="#4AB6F8"
                style={styles.featureIcon}
              />
            </View>
            <Text style={styles.featureTitle}>Smart Matching</Text>
            <View style={styles.divider} />
            <Text style={styles.featureText}>Find compatible partners</Text>
          </View>
          <View style={styles.featureCard}>
            <View style={styles.featureContent}>
              <Icon
                name="verified-user"
                type="material"
                size={32}
                color="#4AB6F8"
                style={styles.featureIcon}
              />
            </View>
            <Text style={styles.featureTitle}>Verified Profiles</Text>
            <View style={styles.divider} />
            <Text style={styles.featureText}>Trusted and authentic</Text>
          </View>
          <View style={styles.featureCard}>
            <View style={styles.featureContent}>
              <Icon
                name="chat"
                type="material"
                size={32}
                color="#4AB6F8"
                style={styles.featureIcon}
              />
            </View>
            <Text style={styles.featureTitle}>Safe Messaging</Text>
            <View style={styles.divider} />
            <Text style={styles.featureText}>Secure communication</Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <LinearGradient
            colors={['#4AB6F8', '#2196F3']} 
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientButton}
          >
            <Button
              title="Get Started"
              onPress={handleGetStarted}
              buttonStyle={styles.primaryButton}
              titleStyle={styles.primaryButtonText}
              icon={<Icon name="arrow-forward" type="material" size={22} color="#fff" />}
              iconRight
              containerStyle={{ width: '100%' }}
            />
          </LinearGradient>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    justifyContent: 'space-between',
  },
  logoCard: {
    borderRadius: 20,
    marginTop: height * 0.05,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  logoIcon: {
    marginBottom: 15,
  },
  appName: {
    color: '#e91e63',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 24,
  },
  tagline: {
    color: '#6c757d',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 16,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 30,
    width: '100%',
  },
  featureCard: {
    borderRadius: 15,
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 15,
  },
  featureContent: {
    alignItems: 'center',
    marginBottom: 10,
  },
  featureTitle: {
    color: '#4AB6F8',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
  },
  featureIcon: {
    marginBottom: 8,
  },
  featureText: {
    fontSize: 11,
    color: '#6c757d',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e9ecef',
    marginVertical: 10,
    width: '100%',
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 40,
    alignItems: 'center',
  },
  gradientButton: {
    borderRadius: 30,
    width: 220,
    shadowColor: '#4AB6F8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10, 
  },
  primaryButton: {
    backgroundColor: 'transparent', 
    borderRadius: 30,
    paddingVertical: 15,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
});

export default WelcomeScreen;
