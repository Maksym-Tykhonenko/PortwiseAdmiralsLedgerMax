import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';
import GenericListScreen from './GenericListScreen';
import React from 'react';
const MaintenanceDetailsModal: React.FC<{ visible: boolean; item: any; onClose: () => void }> = ({
  visible,
  item,
  onClose,
}) => {
  return <VesselDetailsPort visible={visible} vessel={item} onClose={onClose} />;
};
import VesselDetailsPort from '../PortwiseAdmiralsLedgerComponents/VesselDetailsPort';
import { View as WiseViewLedger, Text as LedTextPort, Dimensions as PortDimensionOfAdmirals } from 'react-native';
import { ModalField } from '../PortwiseAdmiralsLedgerComponents/GenericModal';

// Maintenance details modal component

// Custom maintenance card content renderer based on the provided image
const renderMaintenanceCardContent = (task: any) => {
  const { width: ledgerW, height: ledgerH } = PortDimensionOfAdmirals.get('window');
  
  // Get priority color for the status pill
  const getPriorityColor = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'low': return '#7CF8B2'; // Green
      case 'medium': return '#FBC101'; // Yellow
      case 'high': return '#FF6052'; // Red-orange
      case 'critical': return '#FF4040'; // Red
      default: return '#7CF8B2'; // Default to Low/Green
    }
  };
  
  return (
    <WiseViewLedger>
      {/* Description LedTextPort */}
      <LedTextPort
        style={{
          fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
          marginBottom: ledgerH * 0.02,
          fontSize: ledgerH * 0.018,
          color: '#fff',
        }}
      >
        {task.notes || "Inspect filters, replace if needed"}
      </LedTextPort>
      
      {/* Date & Time in blue pill */}
      <WiseViewLedger
        style={{
          borderRadius: ledgerH * 0.04,
          paddingHorizontal: ledgerW * 0.04,
          marginBottom: ledgerH * 0.03,
          paddingVertical: ledgerH * 0.012,
          alignSelf: 'flex-start',
          backgroundColor: '#4B9BFF',
        }}
      >
        <LedTextPort
          style={{
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
            color: '#003679',
            fontSize: ledgerH * 0.018,
          }}
        >
          {task.dueDate || "2025-10-09"} · {task.dueTime || "08:00"}
        </LedTextPort>
      </WiseViewLedger>
      
      {/* Divider line */}
      <WiseViewLedger 
        style={{
          height: 1,
          backgroundColor: '#ffffff33', // Semi-transparent white
          marginBottom: ledgerH * 0.02,
        }}
      />
      
      {/* Vessel section */}
      <WiseViewLedger style={{ 
        marginBottom: ledgerH * 0.02,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
      }}>
        <WiseViewLedger>
          <LedTextPort
            style={{
              fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
              color: '#FFFFFF', // Changed to white instead of gold
              fontSize: ledgerH * 0.025,
            }}
          >
            {task.vessel || "Aurora Dawn"}
          </LedTextPort>
          
          <LedTextPort
            style={{
              fontSize: ledgerH * 0.018,

              fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,

              color: '#FBC101',
            }}
          >
            {task.vesselType || "Cargo Ship"}
          </LedTextPort>
        </WiseViewLedger>
        
        {/* Active status tag and arrow */}
        <WiseViewLedger style={{ flexDirection: 'row', alignItems: 'center' }}>
          <WiseViewLedger
            style={{
              marginRight: ledgerW * 0.02,
              paddingHorizontal: ledgerW * 0.04,
              borderRadius: ledgerH * 0.025,
              paddingVertical: ledgerH * 0.008,
              backgroundColor: getPriorityColor(task.priority), // <-- use function here
            }}
          >
            <LedTextPort
              style={{
                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                fontSize: ledgerH * 0.017,
                color: '#003679',
              }}
            >
              Active
            </LedTextPort>
          </WiseViewLedger>
        </WiseViewLedger>
      </WiseViewLedger>
      
      {/* Status bar at bottom (Pending) */}
      <WiseViewLedger
        style={{
          paddingVertical: ledgerH * 0.01,
          alignItems: 'center',
          backgroundColor: '#FF6052', // Orange/red for Pending
          borderRadius: ledgerH * 0.1,
        }}
      >
        <LedTextPort
          style={{
            color: '#002656',
            fontSize: ledgerH * 0.018,
            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
          }}
        >
          {task.status || "Pending"}
        </LedTextPort>
      </WiseViewLedger>
    </WiseViewLedger>
  );
};

const MaintenanceScreen: React.FC = () => {
  const priorityOptions = ["Low", "Medium", "High", "Critical"];
  const statusOptions = ["Pending", "In Progress", "Completed", "Deferred"];

  const maintenanceModalFields: ModalField[] = [
    {
      label: 'Task Title',
      required: true,
      type: 'LedTextPort',
      key: 'title',
      placeholder: 'Enter task title',
    },
    {
      placeholder: 'Select vessel',
      key: 'vessel',
      type: 'select',
      label: 'Vessel',
      required: true,
      dynamicOptions: {
        storageKey: 'portwiseAdmiralVessels',
        labelField: 'name'
      }
    },
    {
      placeholder: 'e.g., Cargo Ship, Tanker, etc.',
      required: false,
      type: 'LedTextPort',
      key: 'vesselType',
      label: 'Vessel Type',
    },
    {
      key: 'priority',
      label: 'Priority',
      type: 'select',
      placeholder: 'Select priority',
      options: priorityOptions,
      required: true,
    },
    {
      placeholder: 'DD.MM.YYYY',
      label: 'Due Date',
      required: true,
      type: 'date',
      key: 'dueDate',
    },
    {
      placeholder: 'HH:MM',
      label: 'Due Time',
      required: false,
      type: 'time',
      key: 'dueTime',
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      placeholder: 'Select status',
      options: statusOptions,
      required: true,
    },
    {
      placeholder: 'Task details or instructions',
      required: false,
      key: 'notes',
      type: 'textarea',
      label: 'Notes',
    },
  ];

  const config = {
    addButtonText: 'Add New Task',
    storageKey: 'portwiseAdmiralMaintenance',
    modalTitle: 'Add Task',
    emptyStateIcon: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/maintenance.png'),
    screenType: 'maintenance' as const,
    renderCustomCardContent: renderMaintenanceCardContent,
    modalFields: maintenanceModalFields,
    emptyStateMessage: 'No active maintenance tasks\nAdd your first maintenance task',
    detailsComponent: MaintenanceDetailsModal,
    getCardProps: (task: any) => ({
      title: task.title || "Engine oil check",
      subtitle: null, // We use custom renderer for all content
      description: null, // We use custom renderer for all content
      status: task.priority || "Low", // Show priority in the status pill
      tags: [],
    }),
  };

  return <GenericListScreen config={config} />;
};

export default MaintenanceScreen;
