//header


import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

interface HeaderProps {
  active: string;
  onNavigate: (screen: string) => void;
}

// Map button labels to actual screen names in navigator
// Map button labels to actual screen names in navigator
const screenMap: { [key: string]: string } = {
  Home: "Home",
  About: "AboutUs", // ✅ Fixed this line
  "All Workshop": "AllWorkshop",
  "Register Business": "Register",
  Login: "Login",
  "Add Listing": "Register", // or whatever screen you want for this
};


const Header: React.FC<HeaderProps> = ({ active, onNavigate }) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>
          AutoHub
          <Text style={styles.logoNepal}>Nepal</Text>
        </Text>
      </View>
      <View style={styles.navLinks}>
        {["Home", "About", "All Workshop", "Register Business", "Login"].map(
          (item) => (
            <TouchableOpacity
              key={item}
              onPress={() => onNavigate(screenMap[item])}
            >
              <Text style={[styles.link, active === screenMap[item] && styles.activeLink]}>
                {item}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>
      <TouchableOpacity
        style={styles.addListingButton}
        onPress={() => onNavigate(screenMap["Add Listing"])}
      >
        <Text style={styles.addListingText}>+ADD LISTING</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoContainer: {
    flex: 1,
  },
  logoText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007bff", // blue color for AutoHub
  },
  logoNepal: {
    color: "#ff6600", // orange color for Nepal
  },
  navLinks: {
    flex: 3,
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  link: {
    color: "#000",
    fontWeight: "bold",
  },
  activeLink: {
    borderBottomWidth: 2,
    borderBottomColor: "#f23f58",
  },
  addListingButton: {
    backgroundColor: "#f23f58",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 4,
  },
  addListingText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default Header;
