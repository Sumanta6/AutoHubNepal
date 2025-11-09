//layout

import React from "react";
import { View, StyleSheet } from "react-native";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
  active: string;
  onNavigate: (screen: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, active, onNavigate }) => {
  return (
    <View style={styles.wrapper}>
      <Header active={active} onNavigate={onNavigate} />
      <View style={styles.content}>{children}</View>
      <Footer />
    </View>
  );
};
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
  },
});

export default Layout;
