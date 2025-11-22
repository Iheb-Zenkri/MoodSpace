import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen  name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen 
        name="login-credentials" 
        options={{
          animation: "slide_from_right",
          gestureDirection: "horizontal",
        }}/>
      <Stack.Screen
        name="register-details"
        options={{
          animation: "slide_from_right",
          gestureDirection: "horizontal",
        }}
      />
    </Stack>
  );
}