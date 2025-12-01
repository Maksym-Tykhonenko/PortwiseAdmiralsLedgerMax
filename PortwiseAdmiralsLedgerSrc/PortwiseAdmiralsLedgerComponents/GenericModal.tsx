import React, { useState, useEffect } from 'react';
import {
  ScrollView as PortwiseScroll,
  View as PortwiseQuayView,
  Modal as PortwiseModal,
  TouchableOpacity as PortwiseTouch,
  Dimensions as PortwiseDimensions,
  TextInput as PortwiseTextInput,
  FlatList as PortwiseFlatList,
  Text as AdmiraltyCopyText,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';
import DateTimeInput from './DateTimeInput';

export interface ModalField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'time' | 'datetime' | 'textarea';
  placeholder: string;
  options?: string[];
  dynamicOptions?: {
    storageKey: string;
    labelField: string;
  };
  required?: boolean;
  relatedField?: {
    key: string;
    relation: 'before' | 'after';
    errorMessage?: string;
  };
}

interface GenericModalProps {
  storageKey: string;
  onClose: () => void;
  fields: ModalField[];
  title: string;
  visible: boolean;
  entityName: string;
}

const statusPlaceholder = {}; // reserved for possible reuse

const GenericModal: React.FC<GenericModalProps> = ({
  visible,
  onClose,
  title,
  fields,
  storageKey,
  entityName,
}) => {
  const { width: bayWidth, height: bayHeight } = PortwiseDimensions.get('window');
  const [formState, setFormState] = useState<Record<string, any>>({});
  const [errorState, setErrorState] = useState<Record<string, string>>({});
  const [selectShownKey, setSelectShownKey] = useState<string | null>(null);
  const [dynamicChoices, setDynamicChoices] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (visible) {
      const seed: Record<string, any> = {};
      fields.forEach((f) => {
        seed[f.key] = '';
      });
      setFormState(seed);
      setErrorState({});
      fetchDynamicChoices();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, fields]);

  const fetchDynamicChoices = async () => {
    const loaded: Record<string, string[]> = {};
    for (const fld of fields) {
      if (fld.dynamicOptions) {
        try {
          const { storageKey: sk, labelField } = fld.dynamicOptions;
          const raw = await AsyncStorage.getItem(sk);
          if (raw) {
            const arr = JSON.parse(raw);
            loaded[fld.key] = Array.isArray(arr) ? arr.map((it: any) => it[labelField] ?? '') : [];
          } else {
            loaded[fld.key] = [];
          }
        } catch (err) {
          // keep empty array on error
          // console.error(`dyn opts load ${fld.key}`, err);
          loaded[fld.key] = [];
        }
      }
    }
    setDynamicChoices(loaded);
  };

  const changeFieldValue = (key: string, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    if (errorState[key]) {
      setErrorState((prev) => ({ ...prev, [key]: '' }));
    }

    const related = fields.find((f) => f.relatedField?.key === key);
    if (related && formState[related.key]) {
      checkRelatedConstraint(related, value);
    }
  };

  const checkRelatedConstraint = (field: ModalField, referenceValue: string) => {
    const relation = field.relatedField?.relation;
    if (!relation) return;

    const currentValue = formState[field.key];
    let ok = true;

    if (field.type === 'date' && relation) {
      // Actual date comparison is handled by DateTimeInput; placeholder here
      // keep ok true unless DateTimeInput reports otherwise via formState/errors
    } else if (field.type === 'time' && relation) {
      // As above, handled in DateTimeInput component
    }

    if (!ok) {
      setErrorState((prev) => ({
        ...prev,
        [field.key]: field.relatedField?.errorMessage || `Invalid ${field.label}`,
      }));
    }
  };

  const runValidation = () => {
    const newErrs: Record<string, string> = {};
    let ok = true;

    fields.forEach((field) => {
      if (field.required && !formState[field.key]) {
        newErrs[field.key] = `${field.label} is required`;
        ok = false;
      }

      if (field.type === 'date' && formState[field.key]) {
        const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/;
        if (!dateRegex.test(formState[field.key])) {
          newErrs[field.key] = `Invalid date format. Use DD.MM.YYYY`;
          ok = false;
        }
      }

      if (field.type === 'time' && formState[field.key]) {
        const timeRegex = /^(\d{2}):(\d{2})$/;
        if (!timeRegex.test(formState[field.key])) {
          newErrs[field.key] = `Invalid time format. Use HH:MM`;
          ok = false;
        }
      }

      if (field.relatedField && formState[field.relatedField.key]) {
        // For date/time related checks rely on DateTimeInput to set proper errors
      }
    });

    setErrorState(newErrs);
    return ok;
  };

  const mkNonceId = (): string => {
    const ts = new Date().getTime();
    const rnd = Math.floor(Math.random() * 10000);
    return `${ts}_${rnd}`;
  };

  const submitEntry = async () => {
    if (!runValidation()) return;

    try {
      const existing = await AsyncStorage.getItem(storageKey);
      let items = existing ? JSON.parse(existing) : [];

      const newItem = {
        ...formState,
        id: mkNonceId(),
        createdAt: new Date().toISOString(),
      };

      items.unshift(newItem);
      await AsyncStorage.setItem(storageKey, JSON.stringify(items));
      onClose();
    } catch (err) {
      // console.error('save error', err);
    }
  };

  const isFormIncomplete = fields.some((f) => f.required && !formState[f.key]);

  const renderSelectOptions = (field: ModalField) => {
    const opts = field.dynamicOptions ? dynamicChoices[field.key] || [] : field.options || [];

    return (
      <PortwiseQuayView
        style={{
          zIndex: 10,
          top: 0,
          justifyContent: 'center',
          alignItems: 'center',
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          position: 'absolute',
          left: 0,
        }}
      >
        <PortwiseQuayView
          style={{
            width: bayWidth * 0.9,
            maxHeight: bayHeight * 0.7,
            backgroundColor: '#003679',
            borderRadius: 10,
            padding: 15,
          }}
        >
          <AdmiraltyCopyText
            style={{
              marginBottom: 15,
              textAlign: 'center',
              fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
              color: 'white',
              fontSize: bayHeight * 0.024,
            }}
          >
            Select {field.label}
          </AdmiraltyCopyText>

          <PortwiseFlatList
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={{ paddingBottom: 15 }}
            data={opts}
            renderItem={({ item }) => (
              <PortwiseTouch
                style={{
                  borderBottomColor: '#002656',
                  borderBottomWidth: 1,
                  padding: 15,
                }}
                onPress={() => {
                  changeFieldValue(field.key, item);
                  setSelectShownKey(null);
                }}
              >
                <AdmiraltyCopyText
                  style={{
                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                    color: 'white',
                    fontSize: bayHeight * 0.02,
                  }}
                >
                  {item}
                </AdmiraltyCopyText>
              </PortwiseTouch>
            )}
            ListEmptyComponent={
              <AdmiraltyCopyText
                style={{
                  textAlign: 'center',
                  fontSize: bayHeight * 0.018,
                  padding: 20,
                  color: '#B8C6E3',
                  fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                }}
              >
                No options available
              </AdmiraltyCopyText>
            }
          />

          <PortwiseTouch
            style={{
              alignItems: 'center',
              borderRadius: 8,
              marginTop: 15,
              padding: 12,
              backgroundColor: '#FBC101',
            }}
            onPress={() => setSelectShownKey(null)}
          >
            <AdmiraltyCopyText
              style={{
                fontSize: bayHeight * 0.018,
                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                color: '#002656',
              }}
            >
              Cancel
            </AdmiraltyCopyText>
          </PortwiseTouch>
        </PortwiseQuayView>
      </PortwiseQuayView>
    );
  };

  const renderField = (field: ModalField) => {
    switch (field.type) {
      case 'textarea':
        return (
          <PortwiseTextInput
            placeholderTextColor="#B8C6E3"
            onChangeText={(t) => changeFieldValue(field.key, t)}
            value={formState[field.key] || ''}
            placeholder={field.placeholder}
            style={{
              fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
              height: bayHeight * 0.12,
              width: '100%',
              textAlignVertical: 'top',
              backgroundColor: '#002656',
              color: 'white',
              paddingHorizontal: bayWidth * 0.04,
              paddingTop: bayHeight * 0.015,
              paddingBottom: bayHeight * 0.015,
              borderRadius: bayHeight * 0.015,
            }}
            multiline={true}
          />
        );

      case 'select':
        return (
          <PortwiseTouch
            style={{
              justifyContent: 'space-between',
              paddingHorizontal: bayWidth * 0.04,
              width: '100%',
              height: bayHeight * 0.06,
              backgroundColor: '#002656',
              flexDirection: 'row',
              alignItems: 'center',
              borderRadius: bayHeight * 0.03,
            }}
            onPress={() => setSelectShownKey(field.key)}
          >
            <AdmiraltyCopyText
              style={{
                color: formState[field.key] ? 'white' : '#B8C6E3',
                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
              }}
            >
              {formState[field.key] || field.placeholder}
            </AdmiraltyCopyText>
            <PortwiseQuayView
              style={{
                borderTopWidth: bayHeight * 0.015,
                height: 0,
                backgroundColor: 'transparent',
                borderTopColor: 'white',
                borderStyle: 'solid',
                borderLeftWidth: bayWidth * 0.02,
                borderRightWidth: bayWidth * 0.02,
                width: 0,
                borderLeftColor: 'transparent',
                borderRightColor: 'transparent',
              }}
            />
          </PortwiseTouch>
        );

      case 'date':
      case 'time':
        return (
          <DateTimeInput
            compareMode={field.relatedField?.relation}
            type={field.type}
            onChange={(value) => changeFieldValue(field.key, value)}
            placeholder={field.placeholder}
            value={formState[field.key] || ''}
            referenceDatetime={field.relatedField ? formState[field.relatedField.key] : undefined}
            errorMessage={field.relatedField?.errorMessage}
          />
        );

      case 'datetime':
        return (
          <PortwiseTouch
            style={{
              alignItems: 'center',
              height: bayHeight * 0.06,
              justifyContent: 'space-between',
              borderRadius: bayHeight * 0.03,
              flexDirection: 'row',
              width: '100%',
              paddingHorizontal: bayWidth * 0.04,
              backgroundColor: '#002656',
            }}
          >
            <AdmiraltyCopyText
              style={{
                color: formState[field.key] ? 'white' : '#B8C6E3',
                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
              }}
            >
              {formState[field.key] || field.placeholder}
            </AdmiraltyCopyText>
            <PortwiseQuayView style={{ width: bayHeight * 0.025, height: bayHeight * 0.025 }} />
          </PortwiseTouch>
        );

      default:
        return (
          <PortwiseTextInput
            value={formState[field.key] || ''}
            placeholderTextColor="#B8C6E3"
            onChangeText={(t) => changeFieldValue(field.key, t)}
            placeholder={field.placeholder}
            style={{
              fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
              backgroundColor: '#002656',
              height: bayHeight * 0.06,
              borderRadius: bayHeight * 0.03,
              color: 'white',
              paddingHorizontal: bayWidth * 0.04,
              width: '100%',
            }}
          />
        );
    }
  };

  return (
    <PortwiseModal
      onRequestClose={onClose}
      visible={visible}
      animationType="slide"
      statusBarTranslucent
      transparent={false}
    >
      <PortwiseQuayView style={{ flex: 1, backgroundColor: '#003679' }}>
        <PortwiseQuayView
          style={{
            marginTop: bayHeight * 0.04,
            alignItems: 'center',
            borderBottomColor: '#002656',
            padding: bayHeight * 0.02,
            borderBottomWidth: 1,
            flexDirection: 'row',
          }}
        >
          <PortwiseTouch onPress={onClose} style={{ padding: 10 }}>
            <AdmiraltyCopyText style={{ color: 'white', fontSize: bayHeight * 0.022 }}>←</AdmiraltyCopyText>
          </PortwiseTouch>

          <AdmiraltyCopyText
            style={{
              textAlign: 'center',
              color: 'white',
              fontSize: bayHeight * 0.022,
              flex: 1,
              fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
            }}
          >
            {title}
          </AdmiraltyCopyText>

          <PortwiseTouch
            onPress={submitEntry}
            style={{
              borderRadius: bayHeight * 0.02,
              paddingHorizontal: bayWidth * 0.06,
              paddingVertical: bayHeight * 0.01,
              backgroundColor: isFormIncomplete ? '#A3A3A3' : '#FBC101',
            }}
            disabled={isFormIncomplete}
          >
            <AdmiraltyCopyText
              style={{
                color: '#003679',
                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
              }}
            >
              Save
            </AdmiraltyCopyText>
          </PortwiseTouch>
        </PortwiseQuayView>

        <PortwiseScroll contentContainerStyle={{ padding: bayWidth * 0.05 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {fields.map((field) => (
            <PortwiseQuayView key={field.key} style={{ marginBottom: bayHeight * 0.025 }}>
              <PortwiseQuayView
                style={{
                  paddingVertical: bayHeight * 0.003,
                  alignSelf: 'flex-start',
                  marginBottom: bayHeight * 0.01,
                  paddingHorizontal: bayWidth * 0.025,
                  borderRadius: bayHeight * 0.01,
                  backgroundColor: '#FBC101',
                }}
              >
                <AdmiraltyCopyText
                  style={{
                    fontSize: bayHeight * 0.016,
                    color: '#003679',
                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                  }}
                >
                  {field.label}
                </AdmiraltyCopyText>
              </PortwiseQuayView>

              {renderField(field)}

              {errorState[field.key] ? (
                <AdmiraltyCopyText style={{ color: '#F47B6A', marginTop: 5, fontSize: bayHeight * 0.016 }}>
                  {errorState[field.key]}
                </AdmiraltyCopyText>
              ) : null}
            </PortwiseQuayView>
          ))}
        </PortwiseScroll>

        {selectShownKey && renderSelectOptions(fields.find((f) => f.key === selectShownKey)!)}
      </PortwiseQuayView>
    </PortwiseModal>
  );
};

export default GenericModal;