import { FlatList, Text, useColorScheme, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CalculatorButton from '@/components/CalculatorButton';
import ThemeText from '@/components/ThemeText';
import { Colors } from '@/constants/Colors';
import { useCalculator } from '@/hooks/useCalculator';
import { globalStyles } from '@/styles/global-styles';

type Key = {
  label: string;
  name?: string;
  tone?: 'utility' | 'operator' | 'accent';
  wide?: boolean;
  onPress: () => void;
};

const CalculatorApp = () => {
  const colors = Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const { height } = useWindowDimensions();
  const {
    numero,
    prevNumero,
    expression,
    error,
    subtotal,
    waiting,
    resultReady,
    construirNumero,
    limpiar,
    invertirSigno,
    borrarUltimo,
    dividirOperation,
    multiplicarOperation,
    restarOperation,
    sumarOperation,
    calcularResultado,
  } = useCalculator();

  const digit = (label: string): Key => ({
    label,
    name: label === '.' ? 'Punto decimal' : undefined,
    wide: label === '0',
    onPress: () => construirNumero(label),
  });
  const keys: Key[][] = [
    [
      { label: 'C', name: 'Limpiar', tone: 'utility', onPress: limpiar },
      { label: '±', name: 'Cambiar signo', tone: 'utility', onPress: invertirSigno },
      { label: '⌫', name: 'Borrar último carácter', tone: 'utility', onPress: borrarUltimo },
      { label: '÷', name: 'Dividir', tone: 'operator', onPress: dividirOperation },
    ],
    [
      digit('7'), digit('8'), digit('9'),
      { label: '×', name: 'Multiplicar', tone: 'operator', onPress: multiplicarOperation },
    ],
    [
      digit('4'), digit('5'), digit('6'),
      { label: '−', name: 'Restar', tone: 'operator', onPress: restarOperation },
    ],
    [
      digit('1'), digit('2'), digit('3'),
      { label: '+', name: 'Sumar', tone: 'operator', onPress: sumarOperation },
    ],
    [
      digit('0'), digit('.'),
      { label: '=', name: 'Calcular resultado', tone: 'accent', onPress: calcularResultado },
    ],
  ];
  const display = error ? 'Error' : waiting ? prevNumero : numero;
  const displayExpression = expression.replace(/ x /g, ' × ').replace(/ - /g, ' − ');

  return (
    <SafeAreaView style={globalStyles.background}>
      <FlatList
        contentContainerStyle={globalStyles.calculatorContainer}
        data={keys}
        keyExtractor={(row) => row[0].label}
        ListHeaderComponentStyle={[globalStyles.calculatorWidth, globalStyles.calculatorHeader]}
        ListHeaderComponent={
          <>
            <Text accessibilityRole="header" style={[globalStyles.title, { color: colors.text }]}>
              Calculadora
            </Text>

            <View style={[globalStyles.display, { backgroundColor: colors.display, borderColor: colors.border }]}>
              {!!displayExpression && (
                <ThemeText variant="h2" style={{ color: colors.muted }}>
                  {displayExpression}{resultReady ? ' =' : ''}
                </ThemeText>
              )}
              <ThemeText
                accessibilityLabel={resultReady ? `Resultado: ${display}` : undefined}
                accessibilityLiveRegion={resultReady ? 'polite' : 'none'}
                style={{ color: error ? colors.error : colors.text }}
              >
                {display}
              </ThemeText>
              {subtotal !== undefined && (
                <ThemeText variant="h2" style={{ color: colors.muted }}>
                  Parcial: {subtotal}
                </ThemeText>
              )}
              {!!error && (
                <Text
                  accessibilityLiveRegion="polite"
                  accessibilityRole="alert"
                  style={[globalStyles.message, { color: colors.error }]}
                >
                  {error}
                </Text>
              )}
            </View>
          </>
        }
        renderItem={({ item: row }) => (
          <View style={[globalStyles.calculatorWidth, globalStyles.row]}>
            {row.map(({ label, name, tone, wide, onPress }) => (
              <CalculatorButton
                key={label}
                label={label}
                accessibilityLabel={name}
                backgroundColor={colors[tone ?? 'digit']}
                textColor={tone === 'accent' ? colors.accentText : colors.text}
                doubleSize={wide}
                tall={height >= 680}
                onPress={onPress}
              />
            ))}
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default CalculatorApp;
