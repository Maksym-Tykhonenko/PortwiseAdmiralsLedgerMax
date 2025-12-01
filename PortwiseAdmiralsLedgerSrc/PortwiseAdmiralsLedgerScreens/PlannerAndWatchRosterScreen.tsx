import { wiseLedgerPortFontsAdmiral as admiralFonts } from '../wiseLedgerPortFontsAdmiral';
import { ModalField } from '../PortwiseAdmiralsLedgerComponents/GenericModal';
import GenericListScreen from './GenericListScreen';
import { View as PortView, Text as LedgerText, Dimensions as LedgerDimensions } from 'react-native';
import React from 'react';
import VesselDetailsPort from '../PortwiseAdmiralsLedgerComponents/VesselDetailsPort';

const VesselModalViewer: React.FC<{ visible: boolean; item: any; onClose: () => void }> = ({
  visible,
  item,
  onClose,
}) => {
  return <VesselDetailsPort visible={visible} vessel={item} onClose={onClose} />;
};

const buildBadge = (label: string | undefined, dims: { w: number; h: number }) => (
  <PortView
    style={{
      paddingVertical: dims.h * 0.01,
      borderRadius: dims.h * 0.025,
      paddingHorizontal: dims.w * 0.035,
      backgroundColor: '#4B9BFF',
    }}
  >
    <LedgerText
      style={{
        fontFamily: admiralFonts.portAdmiralPoppsReg,
        fontSize: dims.h * 0.018,
        color: '#003679',
      }}
    >
      {label}
    </LedgerText>
  </PortView>
);

const renderWatchLedgerCard = (assignment: any) => {
  const { width: winW, height: winH } = LedgerDimensions.get('window');
  const dims = { w: winW, h: winH };

  return (
    <PortView>
      <LedgerText
        style={{
          fontFamily: admiralFonts.portAdmiralPoppsReg,
          marginBottom: dims.h * 0.02,
          fontSize: dims.h * 0.02,
          color: '#fff',
        }}
      >
        {assignment.notes ?? 'Morning harbor maneuver watch'}
      </LedgerText>

      <PortView
        style={{
          justifyContent: 'space-between',
          flexDirection: 'row',
          paddingRight: dims.w * 0.1,
          marginBottom: dims.h * 0.02,
        }}
      >
        {buildBadge(`${assignment.startDate ?? '2025-10-09'} · ${assignment.startTime ?? '08:00'}`, dims)}
        {buildBadge(`${assignment.endDate ?? '2025-10-09'} · ${assignment.endTime ?? '16:00'}`, dims)}
      </PortView>

      <PortView
        style={{
          height: 1,
          backgroundColor: '#ffffff33',
          marginBottom: dims.h * 0.02,
        }}
      />

      <PortView
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
        }}
      >
        <PortView>
          <LedgerText
            style={{
              color: '#FFFFFF',
              fontSize: dims.h * 0.025,
              fontFamily: admiralFonts.portAdmiralPoppsM,
            }}
          >
            {assignment.vessel ?? 'Aurora Dawn'}
          </LedgerText>

          <LedgerText
            style={{
              color: '#FBC101',
              fontSize: dims.h * 0.018,
              fontFamily: admiralFonts.portAdmiralPoppsReg,
            }}
          >
            {assignment.vesselType ?? 'Cargo Ship'}
          </LedgerText>
        </PortView>

        <PortView style={{ flexDirection: 'row', alignItems: 'center' }}>
          <PortView
            style={{
              borderRadius: dims.h * 0.025,
              paddingHorizontal: dims.w * 0.04,
              marginRight: dims.w * 0.02,
              paddingVertical: dims.h * 0.008,
              backgroundColor: '#7CF8B2',
            }}
          >
            <LedgerText
              style={{
                color: '#003679',
                fontSize: dims.h * 0.017,
                fontFamily: admiralFonts.portAdmiralPoppsM,
              }}
            >
              {assignment.status ?? 'Active'}
            </LedgerText>
          </PortView>
        </PortView>
      </PortView>
    </PortView>
  );
};

const PlannerAndWatchRosterScreen: React.FC = () => {
  const rosterModalFields: ModalField[] = [
    {
      key: 'crewMember',
      label: 'Crew Member',
      type: 'select',
      placeholder: 'Select crew member',
      required: true,
      dynamicOptions: {
        storageKey: 'portwiseAdmiralCrew',
        labelField: 'name',
      },
    },
    {
      placeholder: 'Select vessel',
      key: 'vessel',
      type: 'select',
      label: 'Vessel',
      required: true,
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
      key: 'notes',
      label: 'Assignment Description',
      type: 'text',
      placeholder: 'e.g., Morning harbor maneuver watch',
      required: true,
    },
    {
      key: 'startDate',
      label: 'Start Date',
      type: 'date',
      placeholder: 'DD.MM.YYYY',
      required: true,
    },
    {
      key: 'startTime',
      label: 'Start Time',
      type: 'time',
      placeholder: 'HH:MM',
      required: true,
    },
    {
      label: 'End Date',
      required: true,
      type: 'date',
      placeholder: 'DD.MM.YYYY',
      key: 'endDate',
      relatedField: {
        key: 'startDate',
        relation: 'after',
        errorMessage: 'End date must be after start date',
      },
    },
    {
      key: 'endTime',
      label: 'End Time',
      type: 'time',
      placeholder: 'HH:MM',
      required: true,
      relatedField: {
        key: 'startTime',
        relation: 'after',
        errorMessage: 'End time must be after start time',
      },
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      placeholder: 'Select status',
      options: ['Active', 'Inactive', 'Completed', 'Pending'],
      required: false,
    },
  ];

  const listConfig = {
    screenType: 'planner' as const,
    storageKey: 'portwiseAdmiralWatchRoster',
    emptyStateMessage:
      "No watch assignments yet, Admiral.\nStart planning your fleet's duty schedule",
    emptyStateIcon: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/calendar.png'),
    modalTitle: 'Add Assignment',
    detailsComponent: VesselModalViewer,
    modalFields: rosterModalFields,
    addButtonText: 'Add Assignment',
    renderCustomCardContent: renderWatchLedgerCard,
    getCardProps: (assignment: any) => ({
      title: assignment.crewMember ?? 'John',
      subtitle: null,
      description: null,
      status: assignment.role ?? 'Engineer',
      tags: [],
    }),
  };

  return <GenericListScreen config={listConfig} />;
};

export default PlannerAndWatchRosterScreen;