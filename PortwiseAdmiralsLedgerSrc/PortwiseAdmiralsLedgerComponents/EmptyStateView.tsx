import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';
import React from 'react';
import {
  TouchableOpacity as PortwiseTouch,
  View as PortwiseQuayView,
  Text as AdmiraltyCopyText,
  Dimensions as PortwiseDimensions,
  Image as AdmiraltyIconImage,
  ImageSourcePropType as PortwiseImageSourcePropType,
} from 'react-native';

interface EmptyStateViewProps {
  addButtonText: string;
  iconSource?: PortwiseImageSourcePropType;
  onAddPress: () => void;
  message: string;
}

const EmptyStateView: React.FC<EmptyStateViewProps> = ({
  message,
  iconSource = require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/anchor.png'),
  onAddPress,
  addButtonText,
}) => {
  const { width: quayW, height: quayH } = PortwiseDimensions.get('window');

  return (
    <>
      <PortwiseQuayView
        style={{
          alignItems: 'center',
          borderRadius: quayH * 0.04,
          marginBottom: quayH * 0.04,
          backgroundColor: '#003679',
          paddingVertical: quayH * 0.04,
          width: quayW * 0.92,
        }}
      >
        <PortwiseQuayView
          style={{
            justifyContent: 'center',
            marginBottom: quayH * 0.02,
            height: quayH * 0.06,
            width: quayH * 0.06,
            backgroundColor: '#FBC101',
            alignItems: 'center',
            borderRadius: quayH * 0.03,
          }}
        >
          <AdmiraltyIconImage
            source={iconSource}
            style={{
              tintColor: '#000',
              height: quayH * 0.03,
              width: quayH * 0.03,
            }}
            resizeMode="contain"
          />
        </PortwiseQuayView>

        <AdmiraltyCopyText
          style={{
            marginBottom: quayH * 0.01,
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
            textAlign: 'center',
            fontSize: quayH * 0.022,
            fontWeight: '500',
            color: '#fff',
          }}
        >
          {message}
        </AdmiraltyCopyText>
      </PortwiseQuayView>

      <PortwiseTouch
        style={{
          borderRadius: quayH * 0.035,
          alignItems: 'center',
          height: quayH * 0.061,
          width: quayW * 0.92,
          backgroundColor: '#FBC101',
          justifyContent: 'center',
          flexDirection: 'row',
        }}
        onPress={onAddPress}
        activeOpacity={0.8}
      >
        <AdmiraltyCopyText
          style={{
            marginRight: quayW * 0.02,
            fontSize: quayH * 0.025,
            fontWeight: '600',
            color: '#000000',
          }}
        >
          +
        </AdmiraltyCopyText>
        <AdmiraltyCopyText
          style={{
            fontSize: quayH * 0.019,
            color: '#000000',
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
          }}
        >
          {addButtonText}
        </AdmiraltyCopyText>
      </PortwiseTouch>
    </>
  );
};

export default EmptyStateView;