import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-elements';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

interface OverlayHeaderProps {
  title: string;
  onBackPress: () => void;
  rightComponent?: React.ReactNode;
}

const OverlayHeader: React.FC<OverlayHeaderProps> = ({ 
  title, 
  onBackPress,
  rightComponent
}) => {
  return (
    <View style={styles.overlayHeader}>
      <View style={styles.leftHeaderSection}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <MaterialIcon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      {rightComponent || <View style={styles.placeholder} />}
    </View>
  );
};

const styles = StyleSheet.create({
  overlayHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 20, 
    zIndex: 10,
  },
  leftHeaderSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  headerTitle: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  placeholder: {
    width: 24,
  },
});

export default OverlayHeader;
