import GenericListScreen from './GenericListScreen';
import { ModalField } from '../PortwiseAdmiralsLedgerComponents/GenericModal';
import { wiseLedgerPortFontsAdmiral as admiralFonts } from '../wiseLedgerPortFontsAdmiral';
import React from 'react';
import VesselDetailsPort from '../PortwiseAdmiralsLedgerComponents/VesselDetailsPort';
import { View as PortContainerwiseAdmiral, Text as LedgerTextwise, Dimensions as LedgerDimensions } from 'react-native';

const CrewInspectorModal: React.FC<{ visible: boolean; item: any; onClose: () => void }> = ({
  visible,
  item,
  onClose,
}) => {
  return <VesselDetailsPort visible={visible} vessel={item} onClose={onClose} />;
};

const renderCrewCardContent = (crewMember: any) => {
  const { width: admiralW, height: admiralH } = LedgerDimensions.get('window');

  return (
    <PortContainerwiseAdmiral>
      <LedgerTextwise
        style={{
          fontFamily: admiralFonts.portAdmiralPoppsReg,
          fontSize: admiralH * 0.018,
          marginBottom: admiralH * 0.015,
          color: '#fff',
        }}
      >
        {crewMember.notes ?? 'Additional details, maintenance remarks, or observations'}
      </LedgerTextwise>

      <PortContainerwiseAdmiral
        style={{
          marginVertical: admiralH * 0.015,
          height: 1,
          backgroundColor: '#ffffff33',
        }}
      />

      <PortContainerwiseAdmiral
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <PortContainerwiseAdmiral>
          <LedgerTextwise
            style={{
              color: '#FFFFFF',
              fontSize: admiralH * 0.025,
              fontFamily: admiralFonts.portAdmiralPoppsM,
            }}
          >
            {crewMember.vessel ?? 'Aurora Dawn'}
          </LedgerTextwise>

          <LedgerTextwise
            style={{
              color: '#FBC101',
              fontSize: admiralH * 0.018,
              fontFamily: admiralFonts.portAdmiralPoppsReg,
            }}
          >
            {crewMember.vesselType ?? 'Cargo Ship'}
          </LedgerTextwise>
        </PortContainerwiseAdmiral>

        <PortContainerwiseAdmiral style={{ flexDirection: 'row', alignItems: 'center' }}>
          <PortContainerwiseAdmiral
            style={{
              paddingVertical: admiralH * 0.008,
              marginRight: admiralW * 0.02,
              backgroundColor: '#7CF8B2',
              borderRadius: admiralH * 0.025,
              paddingHorizontal: admiralW * 0.04,
            }}
          >
            <LedgerTextwise
              style={{
                color: '#003679',
                fontSize: admiralH * 0.017,
                fontFamily: admiralFonts.portAdmiralPoppsM,
              }}
            >
              Active
            </LedgerTextwise>
          </PortContainerwiseAdmiral>
        </PortContainerwiseAdmiral>
      </PortContainerwiseAdmiral>
    </PortContainerwiseAdmiral>
  );
};

const CrewAndRolesScreen: React.FC = () => {
  const roleOptions = [
    'Admin',
    'Master (Captain role)',
    'Engineer (maintenance role)',
    'Planner (assignments)',
    'Viewer',
    'Guest/Client',
    'Captain / Master',
    'Chief Officer',
    'Second Officer',
    'Chief Engineer',
    'Second Engineer',
    'Bosun',
    'Able Seaman',
    'Motorman / Oiler',
    'Cook / Steward',
    'Electro-Technical Officer',
    'Pilot (external)',
    'Surveyor (external)',
  ];

  const crewModalFields: ModalField[] = [
    {
      type: 'text',
      required: true,
      label: 'Name',
      key: 'name',
      placeholder: 'Enter name',
    },
    {
      type: 'select',
      label: 'Role / Rank',
      options: roleOptions,
      placeholder: 'Select role',
      required: true,
      key: 'role',
    },
    {
      key: 'vessel',
      required: true,
      label: 'Vessel',
      type: 'select',
      placeholder: 'Select vessel',
      dynamicOptions: {
        storageKey: 'portwiseAdmiralVessels',
        labelField: 'name',
      },
    },
    {
      key: 'vesselType',
      label: 'Vessel Type',
      type: 'text',
      placeholder: 'e.g., Cargo Ship, Tanker, etc.',
      required: false,
    },
    {
      options: ['Active', 'On Leave', 'Standby', 'Training'],
      required: false,
      label: 'Status',
      type: 'select',
      placeholder: 'Select status',
      key: 'status',
    },
    {
      type: 'textarea',
      label: 'Notes',
      placeholder: 'Additional details, maintenance remarks, or observations',
      key: 'notes',
      required: false,
    },
  ];

  const config = {
    renderCustomCardContent: renderCrewCardContent,
    storageKey: 'portwiseAdmiralCrew',
    emptyStateMessage: 'No names in your log yet\nAdd your first crew member',
    detailsComponent: CrewInspectorModal,
    emptyStateIcon: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/crewAndRoles.png'),
    modalTitle: 'Add Person',
    modalFields: crewModalFields,
    screenType: 'crew' as const,
    addButtonText: 'Add Person',
    getCardProps: (crew: any) => {
      const getRole = (role: string) => {
        if (!role) return role;
        if (role.includes('Engineer')) return 'Engineer';
        if (role.includes('Captain') || role.includes('Master')) return 'Captain';
        if (role.includes('Officer')) return 'Deck Officer';
        return role;
      };

      return {
        title: crew.name,
        subtitle: null,
        description: null,
        status: getRole(crew.role || ''),
        tags: [],
      };
    },
  };

  return <GenericListScreen config={config} />;
};

export default CrewAndRolesScreen;