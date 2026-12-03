import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme, View } from 'react-native';

import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/styles/global-styles';

const RootLayout = () => {
  const dark = useColorScheme() === 'dark';
  const [loaded, fontError] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded && !fontError) return null;

  return (
    <View style={[globalStyles.background, { backgroundColor: Colors[dark ? 'dark' : 'light'].background }]}>
      <Slot />
      <StatusBar style={dark ? 'light' : 'dark'} />
    </View>
  );
};

export default RootLayout;
