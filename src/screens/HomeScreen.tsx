import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Image,
} from "react-native";

const { width } = Dimensions.get("window");

const HomeScreen = () => {
  const [location, setLocation] = useState("");
  const [serviceType, setServiceType] = useState("");

  const garages = [
    { id: 1, name: "Autofocus Garage", distance: "5.3 km", driving: "17 min", location: "Baneshwor", rating: "4.8", reviews: "120" },
    { id: 2, name: "AutoHub Service", distance: "6.1 km", driving: "20 min", location: "Koteshwor", rating: "4.7", reviews: "98" },
  ];

  const services = [
    { id: 1, name: "Bike Servicing", price: "From Rs. 1500", icon: "https://cdn-icons-png.flaticon.com/512/188/188987.png" },
    { id: 2, name: "Car Wash", price: "From Rs. 1000", icon: "https://cdn-icons-png.flaticon.com/512/3076/3076320.png" },
  ];

  // Lubricant brands as per your photo (grid layout)
  const brands = [
    { id: 1, name: "Castrol", desc: "Premium Lubricants", icon: "https://upload.wikimedia.org/wikipedia/en/0/0b/Castrol_logo.png" },
    { id: 2, name: "Mobil", desc: "Engine Oils", icon: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Mobil_logo.svg" },
    { id: 3, name: "Shell", desc: "Fuels & Lubricants", icon: "https://upload.wikimedia.org/wikipedia/en/6/6a/Shell_logo.svg" },
    { id: 4, name: "Valvoline", desc: "High Performance", icon: "https://upload.wikimedia.org/wikipedia/en/4/4a/Valvoline_logo.svg" },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* FIND GARAGE SECTION */}
      <View style={styles.findContainer}>
        <Text style={styles.findTitle}>Find Your Nearest Auto Garage</Text>
        <Text style={styles.findDesc}>
          Discover trusted auto repair and bike servicing centers near you.
        </Text>

        <TextInput
          placeholder="Enter your location"
          style={styles.input}
          value={location}
          onChangeText={setLocation}
        />

        <TextInput
          placeholder="Select Service Type"
          style={styles.input}
          value={serviceType}
          onChangeText={setServiceType}
        />

        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* NEARBY GARAGES */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Auto Garages</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        {garages.map((garage) => (
          <View key={garage.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{garage.name}</Text>
              <Text style={styles.distance}>{garage.distance}</Text>
            </View>
            <Text style={styles.detail}>📍 {garage.location}</Text>
            <Text style={styles.detail}>⏱ {garage.driving}</Text>
            <Text style={styles.detail}>⭐ {garage.rating} ({garage.reviews} reviews)</Text>

            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>Get Directions</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* TRUSTED LUBRICANT BRANDS (As per your screenshot) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Trusted Lubricant Brands</Text>
        <View style={styles.brandGrid}>
          {brands.map((brand) => (
            <View key={brand.id} style={styles.brandCard}>
              <View style={styles.brandCircle}>
                <Image
                  source={{ uri: brand.icon }}
                  style={styles.brandImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandName}>{brand.name}</Text>
              <Text style={styles.brandDesc}>{brand.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* FEATURED SERVICES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Services</Text>
        <View style={styles.servicesContainer}>
          {services.map((service) => (
            <View key={service.id} style={styles.serviceBox}>
              <Image
                source={{ uri: service.icon }}
                style={styles.serviceIcon}
                resizeMode="contain"
              />
              <Text style={styles.serviceName}>{service.name}</Text>
              <Text style={styles.servicePrice}>{service.price}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* HOW IT WORKS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How It Works</Text>
        <View style={styles.stepsContainer}>
          {[
            { step: "1", title: "Enter Location", desc: "Tell us where you are" },
            { step: "2", title: "Select Service", desc: "Choose what you need" },
            { step: "3", title: "Browse Garages", desc: "Compare trusted garages" },
            { step: "4", title: "Book & Repair", desc: "Schedule your service" },
          ].map((item) => (
            <View key={item.step} style={styles.stepBox}>
              <View style={styles.stepCircle}>
                <Text style={styles.stepNum}>{item.step}</Text>
              </View>
              <Text style={styles.stepTitle}>{item.title}</Text>
              <Text style={styles.stepDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // FIND GARAGE
  findContainer: {
    backgroundColor: "#F4F9FF",
    padding: 20,
    borderRadius: 12,
    margin: 15,
  },
  findTitle: { fontSize: 22, fontWeight: "bold", color: "#111" },
  findDesc: { color: "#666", marginVertical: 10 },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginVertical: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchButton: {
    backgroundColor: "#0066CC",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginTop: 10,
  },
  searchText: { color: "#fff", fontWeight: "bold" },

  // SECTIONS
  section: { padding: 20 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  seeAll: { color: "#0066CC", fontWeight: "600" },

  // GARAGE CARD
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between" },
  cardTitle: { fontWeight: "bold", fontSize: 16 },
  distance: { color: "#666" },
  detail: { color: "#444", marginTop: 3, fontSize: 13 },
  btn: {
    backgroundColor: "#0066CC",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: { color: "#fff", fontWeight: "600" },

  // LUBRICANT BRANDS GRID (Matches your photo)
  brandGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  brandCard: {
    width: width * 0.42,
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: "#eee",
  },
  brandCircle: {
    backgroundColor: "#F0F7FF",
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  brandImage: { width: 50, height: 50 },
  brandName: { fontWeight: "bold", color: "#111", fontSize: 14 },
  brandDesc: { color: "#777", fontSize: 12, textAlign: "center" },

  // FEATURED SERVICES
  servicesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  serviceBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    width: width * 0.42,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 15,
  },
  serviceIcon: { width: 50, height: 50, marginBottom: 10 },
  serviceName: { fontWeight: "bold", color: "#111" },
  servicePrice: { color: "#0066CC", fontWeight: "500" },

  // HOW IT WORKS
  stepsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  stepBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    width: width * 0.42,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 15,
  },
  stepCircle: {
    width: 35,
    height: 35,
    backgroundColor: "#0066CC",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  stepNum: { color: "#fff", fontWeight: "bold" },
  stepTitle: { fontWeight: "bold", color: "#111", marginBottom: 5 },
  stepDesc: { color: "#777", fontSize: 12, textAlign: "center" },
});

export default HomeScreen;
