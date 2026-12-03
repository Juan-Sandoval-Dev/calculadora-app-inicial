import { useState } from 'react';

enum Operator {
  add = '+',
  subtract = '-',
  multiply = 'x',
  divide = '÷',
}

type Operation = { left: string; operator: Operator };
type Calculation = { value: number } | { error: string };
type CalculatorState =
  | { kind: 'entry'; value: string; pending?: Operation }
  | { kind: 'waiting'; pending: Operation }
  | { kind: 'result'; value: string; expression: string }
  | { kind: 'error'; message: string; expression: string };

const initialState: CalculatorState = { kind: 'entry', value: '0' };
const maxEntryDigits = 15;

function getExpression({ left, operator }: Operation, value = '') {
  return value ? `${left} ${operator} ${value}` : `${left} ${operator}`;
}

function calculate({ left, operator }: Operation, right: string): Calculation {
  const first = Number(left);
  const second = Number(right);
  let value: number;

  switch (operator) {
    case Operator.add:
      value = first + second;
      break;
    case Operator.subtract:
      value = first - second;
      break;
    case Operator.multiply:
      value = first * second;
      break;
    case Operator.divide:
      if (second === 0) return { error: 'No se puede dividir entre cero.' };
      value = first / second;
      break;
  }

  if (!Number.isFinite(value)) return { error: 'Resultado fuera de rango.' };

  // Quita el ruido de coma flotante sin redondear diferencias mayores.
  const rounded = Number(value.toPrecision(15));
  if (!Number.isSafeInteger(value) && Math.abs(value - rounded) <= Math.abs(value) * Number.EPSILON) {
    return { value: rounded };
  }
  return { value };
}

function appendKey(current: string, key: string) {
  if (key === '.') return current.includes('.') ? current : current + key;
  if (current === '0') return key;
  if (current === '-0') return '-' + key;
  if (current.replace(/[^0-9]/g, '').length >= maxEntryDigits) return current;
  return current + key;
}

export const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>(initialState);

  const numero = state.kind === 'entry' || state.kind === 'result' ? state.value : '0';
  const pending = state.kind === 'entry' || state.kind === 'waiting' ? state.pending : undefined;
  const partial = state.kind === 'entry' && pending ? calculate(pending, numero) : undefined;
  const subtotal = partial && 'value' in partial ? String(partial.value) : undefined;
  const prevNumero = subtotal ?? (partial ? '0' : pending?.left ?? numero);
  const error = state.kind === 'error' ? state.message : undefined;
  const formula = error
    ? 'Error'
    : pending ? getExpression(pending, state.kind === 'entry' ? numero : '') : numero;
  const expression = state.kind === 'error' || state.kind === 'result'
    ? state.expression
    : pending ? getExpression(pending, state.kind === 'entry' ? numero : '') : '';

  const limpiar = () => setState(initialState);

  const construirNumero = (key: string) => {
    if (!/^[0-9.]$/.test(key)) return;

    setState((current) => {
      if (current.kind === 'entry') {
        return { ...current, value: appendKey(current.value, key) };
      }

      return {
        kind: 'entry',
        value: appendKey('0', key),
        pending: current.kind === 'waiting' ? current.pending : undefined,
      };
    });
  };

  const invertirSigno = () => {
    setState((current) => {
      if (current.kind === 'error') return initialState;
      if (current.kind === 'waiting') return { ...current, kind: 'entry', value: '-0' };
      const value = current.value.startsWith('-') ? current.value.slice(1) : '-' + current.value;
      return { ...current, value };
    });
  };

  const borrarUltimo = () => {
    setState((current) => {
      if (current.kind === 'waiting') return current;
      if (current.kind !== 'entry') return initialState;
      const value = current.value.slice(0, -1);
      return { ...current, value: value && value !== '-' ? value : '0' };
    });
  };

  const selectOperator = (operator: Operator) => {
    setState((current) => {
      if (current.kind === 'error') return current;
      if (current.kind === 'waiting') {
        return { ...current, pending: { ...current.pending, operator } };
      }

      let left = String(Number(current.value));
      if (current.kind === 'entry' && current.pending) {
        const calculation = calculate(current.pending, current.value);
        if ('error' in calculation) {
          return {
            kind: 'error',
            message: calculation.error,
            expression: getExpression(current.pending, current.value),
          };
        }
        left = String(calculation.value);
      }
      return { kind: 'waiting', pending: { left, operator } };
    });
  };

  const calcularSubResultado = () => Number(prevNumero);

  const calcularResultado = () => {
    setState((current) => {
      if (current.kind !== 'entry' || !current.pending) return current;

      const calculation = calculate(current.pending, current.value);
      const completedExpression = getExpression(current.pending, current.value);
      return 'error' in calculation
        ? { kind: 'error', message: calculation.error, expression: completedExpression }
        : { kind: 'result', value: String(calculation.value), expression: completedExpression };
    });
  };

  return {
    formula,
    numero,
    prevNumero,
    expression,
    error,
    subtotal,
    waiting: state.kind === 'waiting',
    resultReady: state.kind === 'result',
    construirNumero,
    limpiar,
    invertirSigno,
    borrarUltimo,
    dividirOperation: () => selectOperator(Operator.divide),
    multiplicarOperation: () => selectOperator(Operator.multiply),
    restarOperation: () => selectOperator(Operator.subtract),
    sumarOperation: () => selectOperator(Operator.add),
    calcularSubResultado,
    calcularResultado,
  };
};
