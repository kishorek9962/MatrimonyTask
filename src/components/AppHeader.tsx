import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-elements';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

interface AppHeaderProps {
  title: string;
  onBackPress?: () => void;
  showBackButton?: boolean;
  rightComponent?: React.ReactNode;
}

const AppHeader: React.FC<AppHeaderProps> = ({ 
  title, 
  onBackPress, 
  showBackButton = true,
  rightComponent
}) => {
  return (
    <View style={styles.headerContainer}>
      {showBackButton && onBackPress ? (
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <MaterialIcon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      ) : (
        <View style={styles.leftSpacer} />
      )}
      <Text style={styles.header}>{title}</Text>
      {rightComponent || <View style={styles.rightSpacer} />}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 16,
  },
  backButton: {
    padding: 4,
    marginRight: 8,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'left',
    marginLeft: 4,
    flex: 1,
  },
  leftSpacer: {
    width: 16, 
  },
  rightSpacer: {
    width: 24, 
  },
});

export default AppHeader;
