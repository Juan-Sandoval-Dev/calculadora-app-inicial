import { globalStyles } from '@/styles/global-styles';
import { Text, type TextProps } from 'react-native';

interface Props extends TextProps {
  variant?: 'h1' | 'h2';
}

const ThemeText = ({ children, variant = 'h1', style, ...rest }: Props) => (
  <Text
    style={[
      variant === 'h1' ? globalStyles.mainResult : globalStyles.subResult,
      { fontFamily: 'SpaceMono' },
      style,
    ]}
    numberOfLines={1}
    adjustsFontSizeToFit
    {...rest}
  >
    {children}
  </Text>
);

export default ThemeText;
