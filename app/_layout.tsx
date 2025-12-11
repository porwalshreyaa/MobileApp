import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
// import { StyleSheet} from 'react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: "#0F0F0F",
        borderTopColor: 'dimgray',
        borderTopWidth: 2
      },
      tabBarActiveTintColor: "#F87217",
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => {
            return <Ionicons size={28} name="home" color={color} />
          }
        }}
      />

      <Tabs.Screen
        name="challenge"
        options={{
          title: 'Challenge',
          tabBarIcon: ({ color, focused }) => {
            const iconName = focused ? 'trophy': 'trophy-outline';
            return <Ionicons size={28} name={iconName} color={color} />;
          }
        }} />

      <Tabs.Screen
        name="problems"
        options={{
          title: 'Problems',
          tabBarIcon: ({ color, focused }) => {
            return <Ionicons size={28} name="code-slash" color={color} />;
          }
        }} />

      <Tabs.Screen
        name="quizzes"
        options={{
          title: 'Quizzes',
          tabBarIcon: ({ color, focused }) => {
            const iconName = focused ? 'extension-puzzle' : 'extension-puzzle-outline';
            return <Ionicons size={28} name={iconName} color={color} />;
          }
        }} />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => {
            const iconName = focused ? 'person' : 'person-outline';
            return <Ionicons size={28} name={iconName} color={color} />;
          }
        }} />

    </Tabs>
  );
}

