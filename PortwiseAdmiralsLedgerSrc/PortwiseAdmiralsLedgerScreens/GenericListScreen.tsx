import { wiseLedgerPortFontsAdmiral as admiralFonts } from '../wiseLedgerPortFontsAdmiral';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EmptyStateView from '../PortwiseAdmiralsLedgerComponents/EmptyStateView';
import ItemCard from '../PortwiseAdmiralsLedgerComponents/ItemCard';
import React, { useEffect as useLedgerEffect, 
  useState as useLedgerState,  } from 'react';
import {
  Text as LedgerText,
  TextInput as LedgerTextInput,
  ScrollView as LedgerScroll,
  ImageSourcePropType as LedgerImageSourcePropType,
  Dimensions as LedgerDimensions,
  Modal as LedgerModal,
  Image as LedgerImage,
  View as PortView,
} from 'react-native';
import GenericModal, { ModalField } from '../PortwiseAdmiralsLedgerComponents/GenericModal';

export interface GenericListScreenConfig {
  screenType: 'vessels' | 'crew' | 'maintenance' | 'planner';
  addButtonText: string;
  emptyStateMessage: string;
  emptyStateIcon: LedgerImageSourcePropType;
  modalFields: ModalField[];
  modalTitle: string;
  storageKey: string;
  detailsComponent: React.ComponentType<{
    visible: boolean;
    item: any;
    onClose: () => void;
  }>;
  renderCustomCardContent?: (item: any) => React.ReactNode;
  getCardProps: (item: any) => {
    title: string;
    subtitle?: string;
    description?: string;
    status?: string;
    tags?: string[];
  };
}

const GenericListScreen: React.FC<{ config: GenericListScreenConfig }> = ({ config }) => {
  const { width: admiralW, height: admiralH } = LedgerDimensions.get('window');
  const [manifest, setManifest] = useLedgerState<any[]>([]);
  const [visibleManifest, setVisibleManifest] = useLedgerState<any[]>([]);
  const [inspectorOpen, setInspectorOpen] = useLedgerState(false);
  const [showDeletedToast, setShowDeletedToast] = useLedgerState(false);
  const [activeItem, setActiveItem] = useLedgerState<any | null>(null);
  const [rosterQuery, setRosterQuery] = useLedgerState('');
  const [addModalOpen, setAddModalOpen] = useLedgerState(false);

  const isCardClickDisabled = config.screenType !== 'vessels';

  const fetchManifest = async () => {
    try {
      const raw = await AsyncStorage.getItem(config.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        setManifest(parsed);
        setVisibleManifest(parsed);
      } else {
        setManifest([]);
        setVisibleManifest([]);
      }
    } catch (err) {
      console.error('GenericListScreen fetchManifest error:', err);
      setManifest([]);
      setVisibleManifest([]);
    }
  };

  const removeItemById = async (id: string) => {
    try {
      const remaining = manifest.filter(entry => entry.id !== id);
      await AsyncStorage.setItem(config.storageKey, JSON.stringify(remaining));
      setManifest(remaining);
      setVisibleManifest(filterWithQuery(remaining, rosterQuery));
      setShowDeletedToast(true);
      setTimeout(() => setShowDeletedToast(false), 1500);
    } catch (err) {
      console.error('GenericListScreen removeItemById error:', err);
    }
  };

  const filterWithQuery = (list: any[], query: string) => {
    if (!query) return list;
    const q = query.toLowerCase();
    return list.filter(item =>
      (item.name?.toString().toLowerCase().includes(q)) ||
      (item.title?.toString().toLowerCase().includes(q))
    );
  };

  const handleRosterSearch = (text: string) => {
    setRosterQuery(text);
    setVisibleManifest(filterWithQuery(manifest, text));
  };

  useLedgerEffect(() => {
    fetchManifest();
  }, []);

  useLedgerEffect(() => {
    if (!addModalOpen) {
      fetchManifest();
    }
  }, [addModalOpen]);

  const DetailsComponent = config.detailsComponent;

  return (
    <PortView
      style={{
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flex: 1,
        width: admiralW,
      }}
    >
      <PortView
        style={{
          marginBottom: admiralH * 0.04,
          alignItems: 'center',
          height: admiralH * 0.065,
          backgroundColor: '#003679',
          flexDirection: 'row',
          borderRadius: admiralH * 0.0325,
          paddingHorizontal: admiralW * 0.04,
          width: admiralW * 0.92,
        }}
      >
        <LedgerTextInput
          value={rosterQuery}
          placeholderTextColor="#B8C6E3"
          onChangeText={handleRosterSearch}
          placeholder="Search by name ..."
          style={{
            fontSize: admiralH * 0.02,
            color: '#fff',
            flex: 1,
            fontFamily: admiralFonts.portAdmiralPoppsReg,
          }}
        />
        <PortView
          style={{
            borderRadius: admiralH * 0.175,
            height: admiralH * 0.048,
            backgroundColor: '#002656',
            marginLeft: admiralW * 0.02,
            alignItems: 'center',
            width: admiralH * 0.048,
            justifyContent: 'center',
          }}
        >
          <LedgerImage
            source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/searchIconAdmiral.png')}
            style={{
              width: admiralH * 0.025,
              height: admiralH * 0.025,
            }}
            resizeMode="contain"
          />
        </PortView>
      </PortView>

      {(manifest.length > 0 && (!rosterQuery || (rosterQuery && visibleManifest.length > 0))) && (
        <PortView
          style={{
            justifyContent: 'center',
            width: admiralW * 0.92,
            marginBottom: admiralH * 0.03,
            height: admiralH * 0.061,
            alignItems: 'center',
            backgroundColor: '#FBC101',
            flexDirection: 'row',
            borderRadius: admiralH * 0.035,
          }}
          onTouchEnd={() => setAddModalOpen(true)}
        >
          <LedgerText
            style={{
              fontWeight: '600',
              marginRight: admiralW * 0.02,
              color: '#000000',
              fontSize: admiralH * 0.025,
            }}
          >
            +
          </LedgerText>
          <LedgerText
            style={{
              fontFamily: admiralFonts.portAdmiralPoppsM,
              fontSize: admiralH * 0.019,
              color: '#000000',
            }}
          >
            {config.addButtonText}
          </LedgerText>
        </PortView>
      )}

      {visibleManifest.length === 0 ? (
        <EmptyStateView
          message={config.emptyStateMessage}
          iconSource={config.emptyStateIcon}
          onAddPress={() => setAddModalOpen(true)}
          addButtonText={config.addButtonText}
        />
      ) : (
        <LedgerScroll
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: admiralH * 0.19 }}
        >
          {visibleManifest.map(entry => {
            const cardProps = config.getCardProps(entry);

            return (
              <ItemCard
                description={cardProps.description}
                id={entry.id}
                subtitle={cardProps.subtitle}
                title={cardProps.title}
                key={entry.id}
                status={cardProps.status}
                tags={cardProps.tags}
                onClick={() => {
                  setActiveItem(entry);
                  setInspectorOpen(true);
                }}
                additionalData={entry}
                onDelete={removeItemById}
                renderCustomContent={
                  config.renderCustomCardContent
                    ? () => config.renderCustomCardContent!(entry)
                    : undefined
                }
                disableClick={isCardClickDisabled}
              />
            );
          })}
        </LedgerScroll>
      )}

      {showDeletedToast && (
        <LedgerModal visible transparent animationType="fade">
          <PortView
            style={{
              backgroundColor: 'rgba(0,0,0,0.25)',
              alignItems: 'center',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            <PortView
              style={{
                minWidth: admiralW * 0.6,
                alignItems: 'center',
                borderRadius: admiralH * 0.03,
                padding: admiralH * 0.03,
                backgroundColor: '#003679',
              }}
            >
              <LedgerImage
                source={config.emptyStateIcon}
                style={{
                  marginBottom: admiralH * 0.01,
                  tintColor: '#FBC101',
                  height: admiralH * 0.04,
                  width: admiralH * 0.04,
                }}
                resizeMode="contain"
              />
              <LedgerText
                style={{
                  fontWeight: '700',
                  textAlign: 'center',
                  fontSize: admiralH * 0.022,
                  color: '#fff',
                }}
              >
                Item deleted
              </LedgerText>
            </PortView>
          </PortView>
        </LedgerModal>
      )}

      <GenericModal
        entityName={config.screenType}
        visible={addModalOpen}
        storageKey={config.storageKey}
        title={config.modalTitle}
        fields={config.modalFields}
        onClose={() => setAddModalOpen(false)}
      />

      {!isCardClickDisabled && activeItem && (
        <DetailsComponent
          item={activeItem}
          onClose={() => setInspectorOpen(false)}
          visible={inspectorOpen}
        />
      )}
    </PortView>
  );
};

export default GenericListScreen;