import React from "react";
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import AllWorkshopScreen from "../screens/AllWorkshopScreen";
import WorkshopDetailScreen from "../screens/WorkshopDetailScreen";
import AboutUsScreen from '../screens/AboutUsScreen';
import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";

// Layout and Types
import Layout from "../components/Layout";
import { RootStackParamList } from "./Types";

const Stack = createNativeStackNavigator<RootStackParamList>();
<><Stack.Screen name="Login" component={LoginScreen} /><Stack.Screen name="Register" component={RegisterScreen} /><Stack.Screen name="Home" component={HomeScreen} /><Stack.Screen name="AboutUs" component={AboutUsScreen} /><Stack.Screen name="AllWorkshop" component={AllWorkshopScreen} /><Stack.Screen name="WorkshopDetail" component={WorkshopDetailScreen} /></>

// ----------------------------------------------------------------------
// UNIVERSAL WRAPPER FUNCTION (Higher-Order Component)
// ----------------------------------------------------------------------
const createWrappedScreen =
  (ScreenComponent: React.ComponentType<any>) => (props: any) => {
    const activeScreenName = props.route.name;

    const handleNavigate = (screen: string) => {
      props.navigation.navigate(screen);
    };

    return (
      <Layout active={activeScreenName} onNavigate={handleNavigate}>
        <ScreenComponent {...props} />
      </Layout>
    );
  };

// ----------------------------------------------------------------------
// APP NAVIGATOR
// ----------------------------------------------------------------------
export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
    >
      {/* ✅ New Screens */}
      <Stack.Screen
        name="Home"
        component={createWrappedScreen(HomeScreen)}
      />
      <Stack.Screen
        name="Login"
        component={createWrappedScreen(LoginScreen)}
      />
      <Stack.Screen
        name="Register"
        component={createWrappedScreen(RegisterScreen)}
      />

      {/* Existing Screens */}
      <Stack.Screen
        name="AllWorkshop"
        component={createWrappedScreen(AllWorkshopScreen)}
      />
      <Stack.Screen
        name="WorkshopDetail"
        component={createWrappedScreen(WorkshopDetailScreen)}
      />
      <Stack.Screen
        name="AboutUs"
        component={createWrappedScreen(AboutUsScreen)}
      />
    </Stack.Navigator>
  );
}
