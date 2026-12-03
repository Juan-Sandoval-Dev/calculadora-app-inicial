import { StyleSheet } from 'react-native';

const keyGap = 10;

export const globalStyles = StyleSheet.create({
  background: {
    flex: 1,
  },
  calculatorContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 14,
    gap: keyGap,
  },
  calculatorWidth: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  calculatorHeader: {
    gap: 16,
    marginBottom: 16 - keyGap,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  display: {
    minHeight: 126,
    justifyContent: 'flex-end',
    gap: 2,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 20,
  },
  mainResult: {
    fontSize: 46,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  subResult: {
    fontSize: 16,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  message: {
    fontSize: 15,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    gap: keyGap,
  },
  button: {
    flex: 1,
    minWidth: 44,
    minHeight: 54,
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 16,
    justifyContent: 'center',
  },
  tallButton: {
    minHeight: 68,
  },
  wideButton: {
    flexGrow: 2,
    flexBasis: keyGap,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 25,
    fontWeight: '600',
  },
});
