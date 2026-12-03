import * as Haptics from 'expo-haptics';
import { Pressable, Text } from 'react-native';

import { globalStyles } from '@/styles/global-styles';

interface Props {
  label: string;
  accessibilityLabel?: string;
  backgroundColor: string;
  textColor: string;
  doubleSize?: boolean;
  tall?: boolean;
  onPress: () => void;
}

const CalculatorButton = ({
  label,
  accessibilityLabel = label,
  backgroundColor,
  textColor,
  doubleSize = false,
  tall = false,
  onPress,
}: Props) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    style={({ pressed }) => [
      globalStyles.button,
      doubleSize && globalStyles.wideButton,
      tall && globalStyles.tallButton,
      { backgroundColor, opacity: pressed ? 0.76 : 1 },
    ]}
    onPress={() => {
      onPress();
      void Haptics.selectionAsync().catch(() => {
        // La respuesta táctil es opcional y varía según el dispositivo.
      });
    }}
  >
    <Text
      style={[globalStyles.buttonText, { color: textColor }]}
      numberOfLines={1}
      adjustsFontSizeToFit
    >
      {label}
    </Text>
  </Pressable>
);

export default CalculatorButton;
