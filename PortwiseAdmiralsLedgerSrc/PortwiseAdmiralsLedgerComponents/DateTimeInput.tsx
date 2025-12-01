import {
  Text as PortwiseLogText,
  TextInput as AdmiraltyDateField,
  Dimensions as PortwiseDimensions,
  View as PortwiseBerthView,
} from 'react-native';
interface DateTimeInputProps {
  type: 'date' | 'time' | 'datetime';
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  referenceDatetime?: string;
  compareMode?: 'before' | 'after';
  errorMessage?: string;
}
import React, { useState, useEffect } from 'react';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';


const DateTimeInput: React.FC<DateTimeInputProps> = ({
  type,
  compareMode,
  value,
  placeholder,
  onChange,
  referenceDatetime,
  errorMessage,
}) => {
  const [isValidFlag, setIsValidFlag] = useState(true);
  const [validationError, setValidationError] = useState('');
  const { width: marinaWidth, height: marinaHeight } = PortwiseDimensions.get('window');
  const [displayValue, setDisplayValue] = useState('');

  const normalizeDateInput = (input: string): string => {
    const digits = input.replace(/\D/g, '');

    if (digits.length <= 2) {
      return digits;
    } else if (digits.length <= 4) {
      return `${digits.slice(0, 2)}.${digits.slice(2)}`;
    } else {
      return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)}`;
    }
  };

  const normalizeTimeInput = (input: string): string => {
    const digits = input.replace(/\D/g, '');
    if (digits.length <= 2) {
      return digits;
    } else {
      return `${digits.slice(0, 2)}:${digits.slice(2, 4)}`;
    }
  };

  const isDateStringValid = (dateStr: string): boolean => {
    const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/;
    const match = dateStr.match(dateRegex);
    if (!match) return false;

    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);

    if (month < 1 || month > 12) return false;
    if (day < 1) return false;

    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) return false;

    return true;
  };

  const isTimeStringValid = (timeStr: string): boolean => {
    const timeRegex = /^(\d{2}):(\d{2})$/;
    const match = timeStr.match(timeRegex);
    if (!match) return false;

    const hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);

    if (hours < 0 || hours > 23) return false;
    if (minutes < 0 || minutes > 59) return false;

    return true;
  };

  const compareTwoDates = (left: string, right: string, mode: 'before' | 'after'): boolean => {
    if (!isDateStringValid(left) || !isDateStringValid(right)) return true;

    const [d1, m1, y1] = left.split('.').map((s) => parseInt(s, 10));
    const [d2, m2, y2] = right.split('.').map((s) => parseInt(s, 10));

    const date1 = new Date(y1, m1 - 1, d1);
    const date2 = new Date(y2, m2 - 1, d2);

    if (mode === 'after') return date1 > date2;
    return date1 < date2;
  };

  const compareTwoTimes = (left: string, right: string, mode: 'before' | 'after'): boolean => {
    if (!isTimeStringValid(left) || !isTimeStringValid(right)) return true;

    const [h1, min1] = left.split(':').map((s) => parseInt(s, 10));
    const [h2, min2] = right.split(':').map((s) => parseInt(s, 10));

    const total1 = h1 * 60 + min1;
    const total2 = h2 * 60 + min2;

    if (mode === 'after') return total1 > total2;
    return total1 < total2;
  };

  const handleInput = (text: string) => {
    let formatted = '';
    let ok = true;
    let err = '';

    if (type === 'date') {
      formatted = normalizeDateInput(text);

      if (formatted.length === 10) {
        ok = isDateStringValid(formatted);
        if (!ok) {
          err = 'Invalid date. Use DD.MM.YYYY format';
        }

        if (ok && referenceDatetime && compareMode) {
          const cmp = compareTwoDates(formatted, referenceDatetime, compareMode);
          if (!cmp) {
            ok = false;
            err = errorMessage || `Date must be ${compareMode} reference date`;
          }
        }
      }
    } else if (type === 'time') {
      formatted = normalizeTimeInput(text);

      if (formatted.length === 5) {
        ok = isTimeStringValid(formatted);
        if (!ok) {
          err = 'Invalid time. Use HH:MM format (24h)';
        }

        if (ok && referenceDatetime && compareMode) {
          const cmp = compareTwoTimes(formatted, referenceDatetime, compareMode);
          if (!cmp) {
            ok = false;
            err = errorMessage || `Time must be ${compareMode} reference time`;
          }
        }
      }
    } else if (type === 'datetime') {
      formatted = text;
    }

    setDisplayValue(formatted);
    setIsValidFlag(ok);
    setValidationError(err);
    onChange(formatted);
  };

  useEffect(() => {
    if (value) {
      if (type === 'date') {
        setDisplayValue(normalizeDateInput(value));
      } else if (type === 'time') {
        setDisplayValue(normalizeTimeInput(value));
      } else {
        setDisplayValue(value);
      }
    } else {
      setDisplayValue('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, type]);

  return (
    <PortwiseBerthView style={{ width: '100%' }}>
      <AdmiraltyDateField
        placeholderTextColor="#B8C6E3"
        onChangeText={handleInput}
        placeholder={placeholder}
        keyboardType="numeric"
        maxLength={type === 'date' ? 10 : type === 'time' ? 5 : undefined}
        value={displayValue}
        style={{
          fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
          height: marinaHeight * 0.06,
          paddingHorizontal: marinaWidth * 0.04,
          backgroundColor: '#002656',
          borderRadius: marinaHeight * 0.03,
          width: '100%',
          color: 'white',
        }}
      />
      {!isValidFlag && validationError ? (
        <PortwiseLogText
          style={{
            color: '#F47B6A',
            marginTop: 5,
            fontSize: marinaHeight * 0.016,
          }}
        >
          {validationError}
        </PortwiseLogText>
      ) : null}
    </PortwiseBerthView>
  );
};

export default DateTimeInput;