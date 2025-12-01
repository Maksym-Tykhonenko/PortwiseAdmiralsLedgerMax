export interface CardProps {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  status?: string;
  tags?: string[];
  onClick: () => void;
  onDelete: (id: string) => void;
  additionalData?: Record<string, any>;
  renderCustomContent?: () => React.ReactNode;
  disableClick?: boolean;
}
import React from 'react';

import {
  View as PortwiseDockView,
  Alert as PortwiseAlert,
  TouchableOpacity as PortwisePress,
  Dimensions as PortwiseDimensions,
  Text as WiseAdmiralTextPort,
} from 'react-native';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';


const ledgerStatusPalette: Record<string, { bg: string; text: string }> = {
  Active: { bg: '#7CF8B2', text: '#003679' },
  Anchored: { bg: '#FBC101', text: '#003679' },
  'Under Maintenance': { bg: '#F47B6A', text: '#fff' },
  Pending: { bg: '#F47B6A', text: '#fff' },
  Completed: { bg: '#7CF8B2', text: '#003679' },
  Low: { bg: '#7CF8B2', text: '#003679' },
  Medium: { bg: '#FBC101', text: '#003679' },
  High: { bg: '#F47B6A', text: '#fff' },
  Engineer: { bg: '#4B9BFF', text: '#002656' },
  Captain: { bg: '#FBC101', text: '#002656' },
  'Deck Officer': { bg: '#7CF8B2', text: '#002656' },
};

const ItemCard: React.FC<CardProps> = ({
  additionalData,
  id,
  disableClick = false,
  subtitle,
  description,
  status,
  tags,
  onClick,
  onDelete,
  renderCustomContent,
  title,
}) => {
  const { width: portWidth, height: portHeight } = PortwiseDimensions.get('window');

  const promptShipDeletion = () =>
    PortwiseAlert.alert(
      'Delete Item',
      `You're about to remove "${title}". This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(id) },
      ]
    );

  const handleActivation = () => {
    if (!disableClick) {
      onClick();
    }
  };

  const renderTagPill = (tag: string, idx: number) => (
    <PortwiseDockView
      key={tag + idx}
      style={{
        marginBottom: portHeight * 0.008,
        borderRadius: portHeight * 0.018,
        backgroundColor: 'rgba(75, 155, 255, 1)',
        alignItems: 'center',
        paddingHorizontal: portWidth * 0.03,
        marginRight: portWidth * 0.02,
        paddingVertical: portHeight * 0.008,
        flexDirection: 'row',
      }}
    >
      <WiseAdmiralTextPort
        style={{
          fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
          color: '#002656',
          fontSize: portHeight * 0.017,
        }}
      >
        {tag}
      </WiseAdmiralTextPort>
    </PortwiseDockView>
  );

  return (
    <PortwisePress
      style={{
        backgroundColor: '#003679',
        borderRadius: portHeight * 0.04,
        paddingHorizontal: portWidth * 0.04,
        paddingVertical: portHeight * 0.03,
        marginBottom: portHeight * 0.03,
        width: portWidth * 0.92,
      }}
      onPress={handleActivation}
      onLongPress={promptShipDeletion}
      activeOpacity={disableClick ? 0.95 : 0.8}
    >
      <PortwiseDockView style={{ flexDirection: 'row', alignItems: 'center', marginBottom: portHeight * 0.005 }}>
        <WiseAdmiralTextPort
          style={{
            color: '#fff',
            fontSize: portHeight * 0.025,
            flex: 1,
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralManropeSemiBold,
          }}
        >
          {title}
        </WiseAdmiralTextPort>

        {status && (
          <PortwiseDockView
            style={{
              paddingHorizontal: portWidth * 0.04,
              paddingVertical: portHeight * 0.004,
              borderRadius: portHeight * 0.018,
              backgroundColor: ledgerStatusPalette[status]?.bg || '#fff2',
            }}
          >
            <WiseAdmiralTextPort
              style={{
                color: ledgerStatusPalette[status]?.text || '#002656',
                fontWeight: '600',
                fontSize: portHeight * 0.018,
              }}
            >
              {status}
            </WiseAdmiralTextPort>
          </PortwiseDockView>
        )}
      </PortwiseDockView>

      {subtitle && (
        <WiseAdmiralTextPort
          style={{
            fontSize: portHeight * 0.016,
            marginBottom: portHeight * 0.008,
            color: '#FBC101',
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
          }}
        >
          {subtitle}
        </WiseAdmiralTextPort>
      )}

      {description && (
        <WiseAdmiralTextPort
          style={{
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
            color: '#fff',
            fontSize: portHeight * 0.018,
            marginBottom: portHeight * 0.018,
          }}
        >
          {description}
        </WiseAdmiralTextPort>
      )}

      {renderCustomContent && renderCustomContent()}

      {tags && tags.length > 0 && <PortwiseDockView style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{tags.map(renderTagPill)}</PortwiseDockView>}
    </PortwisePress>
  );
};

export default ItemCard;