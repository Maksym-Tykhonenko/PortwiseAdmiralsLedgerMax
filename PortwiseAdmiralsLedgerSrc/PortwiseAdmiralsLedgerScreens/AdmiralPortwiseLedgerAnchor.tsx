import React, { useState as useStaPortte, 
    useEffect } from 'react';
import {
    Image as Imgrals,
    Dimensions as AdmiralsFrameLedgerPort,
    View as WisePortView,
    Text as Textwise,
    TouchableOpacity as AdmiralPressedOpacity,
    Alert,
    TextInput as InputOfTextLedgerwise,
    Modal as ModalPort,
    ScrollView,
} from 'react-native';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';
import AddPortVeselModal from '../PortwiseAdmiralsLedgerComponents/AddPortVeselModal';
import VesselDetailsPort from '../PortwiseAdmiralsLedgerComponents/VesselDetailsPort';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AdmiralPortwiseLedgerAnchorProps {
    admiralScene: string;
}

const statusColors: Record<string, { bg: string; text: string }> = {
    'Active': { bg: '#7CF8B2', text: '#003679' },
    'Anchored': { bg: '#FBC101', text: '#003679' },
    'Under Maintenance': { bg: '#F47B6A', text: '#fff' },
};

const AdmiralPortwiseLedgerAnchor: React.FC<AdmiralPortwiseLedgerAnchorProps> = ({ admiralScene }) => {
    const { width: ledgerW, height: ledgerH } = AdmiralsFrameLedgerPort.get('window');
    const [modalVisible, setModalVisible] = useStaPortte(false);
    const [selectedVessel, setSelectedVessel] = useStaPortte<any | null>(null);
    const [vessels, setVessels] = useStaPortte<any[]>([]);
    const [deletedModal, setDeletedModal] = useStaPortte(false);
    const [detailsModalVisible, setDetailsModalVisible] = useStaPortte(false);
    const [searchQuery, setSearchQuery] = useStaPortte('');

    // Fetch vessels from AsyncStorage
    const fetchVessels = async () => {
        try {
            const key = 'portwiseAdmiralVessels';
            const existing = await AsyncStorage.getItem(key);
            if (existing) {
                setVessels(JSON.parse(existing));
            } else {
                setVessels([]);
            }
        } catch (e) {
            setVessels([]);
        }
    };

    // Delete vessel by id
    const deleteVessel = async (id: string) => {
        try {
            const key = 'portwiseAdmiralVessels';
            const existing = await AsyncStorage.getItem(key);
            let vesselsArr = [];
            if (existing) {
                vesselsArr = JSON.parse(existing);
            }
            const filtered = vesselsArr.filter((v: any) => v.id !== id);
            await AsyncStorage.setItem(key, JSON.stringify(filtered));
            setVessels(filtered);
            setDeletedModal(true);
            setTimeout(() => setDeletedModal(false), 1500);
        } catch (e) {
            // handle error if needed
        }
    };

    useEffect(() => {
        fetchVessels();
    }, []);

    useEffect(() => {
        if (!modalVisible) fetchVessels();
    }, [modalVisible]);

    // Filter vessels by name based on searchQuery
    const filteredVessels = vessels.filter(
        vessel => vessel.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Update config to include the correct screenType for proper card functionality
    const config = {
        screenType: 'vessels' as const, // Explicitly set as vessels to enable card details
        // ...rest of config...
    };

    return (
        <WisePortView
            style={{
                backgroundColor: 'transparent',
                alignItems: 'center',
                flex: 1,
                justifyContent: 'flex-start',
                height: ledgerH,
                width: ledgerW,
            }}
        >
            {/* Search Bar */}
            <WisePortView
                style={{
                    flexDirection: 'row',
                    width: ledgerW * 0.92,
                    marginBottom: ledgerH * 0.04,
                    borderRadius: ledgerH * 0.0325,
                    backgroundColor: '#003679',
                    alignItems: 'center',
                    paddingHorizontal: ledgerW * 0.04,
                    height: ledgerH * 0.065,
                }}
            >
                <InputOfTextLedgerwise
                    placeholder="Search by name ..."
                    placeholderTextColor="#B8C6E3"
                    style={{
                        fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                        color: '#fff',
                        flex: 1,
                        fontSize: ledgerH * 0.02,
                    }}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {/* Search Icon (Magnifier) */}
                <WisePortView
                    style={{
                        width: ledgerH * 0.048,
                        alignItems: 'center',
                        backgroundColor: '#002656',
                        justifyContent: 'center',
                        borderRadius: ledgerH * 0.175,
                        height: ledgerH * 0.048,
                        marginLeft: ledgerW * 0.02,
                    }}
                >
                    <Imgrals 
                        source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/searchIconAdmiral.png')}
                        style={{
                            width: ledgerH * 0.025,
                            height: ledgerH * 0.025,
                        }}
                        resizeMode='contain'
                    />
                </WisePortView>
            </WisePortView>

            {/* If vessels exist, show Add Vessel button at the top */}
            {vessels.length > 0 && !(searchQuery && filteredVessels.length === 0) && (
                <AdmiralPressedOpacity
                    style={{
                        height: ledgerH * 0.061,
                        borderRadius: ledgerH * 0.035,
                        flexDirection: 'row',
                        marginBottom: ledgerH * 0.03,
                        backgroundColor: '#FBC101',
                        justifyContent: 'center',
                        width: ledgerW * 0.92,
                        alignItems: 'center',
                    }}
                    onPress={() => setModalVisible(true)}
                    activeOpacity={0.8}
                >
                    <Textwise
                        style={{
                            fontSize: ledgerH * 0.025,
                            marginRight: ledgerW * 0.02,
                            fontWeight: '600',
                            color: '#000000',
                        }}
                    >+</Textwise>
                    <Textwise
                        style={{
                            color: '#000000',
                            fontSize: ledgerH * 0.019,
                            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                        }}
                    >Add Vessel</Textwise>
                </AdmiralPressedOpacity>
            )}

            {/* Vessel Cards or Empty State */}
            {(vessels.length === 0 || filteredVessels.length === 0) ? (
                <>
                    <WisePortView
                        style={{
                            backgroundColor: '#003679',
                            width: ledgerW * 0.92,
                            marginBottom: ledgerH * 0.04,
                            alignItems: 'center',
                            paddingVertical: ledgerH * 0.04,
                            borderRadius: ledgerH * 0.04,
                        }}
                    >
                        {/* Anchor Icon */}
                        <WisePortView
                            style={{
                                marginBottom: ledgerH * 0.02,
                                justifyContent: 'center',
                                borderRadius: ledgerH * 0.03,
                                width: ledgerH * 0.06,
                                backgroundColor: '#FBC101',
                                height: ledgerH * 0.06,
                                alignItems: 'center',
                            }}
                        >
                            <Imgrals
                                source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/anchor.png')}
                                style={{
                                    width: ledgerH * 0.03,
                                    height: ledgerH * 0.03,
                                    tintColor: '#000',
                                }}
                                resizeMode='contain'
                            />
                        </WisePortView>
                        {/* Message */}
                        <Textwise
                            style={{
                                fontWeight: '500',
                                color: '#fff',
                                marginBottom: ledgerH * 0.01,
                                textAlign: 'center',
                                fontSize: ledgerH * 0.022,
                            }}
                        >
                            {vessels.length === 0
                                ? 'No vessels logged yet, Admiral.\nAdd your first ship'
                                : 'No vessels found.'}
                        </Textwise>
                    </WisePortView>
                    {/* Add Vessel Button below empty view */}
                    <AdmiralPressedOpacity
                        style={{
                            flexDirection: 'row',
                            backgroundColor: '#FBC101',
                            width: ledgerW * 0.92,
                            borderRadius: ledgerH * 0.035,
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: ledgerH * 0.061,
                        }}
                        onPress={() => setModalVisible(true)}
                        activeOpacity={0.8}
                    >
                        <Textwise
                            style={{
                                fontWeight: '600',
                                color: '#000000',
                                marginRight: ledgerW * 0.02,
                                fontSize: ledgerH * 0.025,
                            }}
                        >+</Textwise>
                        <Textwise
                            style={{
                                color: '#000000',
                                fontSize: ledgerH * 0.019,
                                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                            }}
                        >Add Vessel</Textwise>
                    </AdmiralPressedOpacity>
                </>
            ) : (
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: ledgerH * 0.19 }}>
                    {filteredVessels.map((vessel, idx) => (
                        <AdmiralPressedOpacity
                            key={vessel.id || idx}
                            style={{
                                paddingHorizontal: ledgerW * 0.04,
                                borderRadius: ledgerH * 0.04,
                                marginBottom: ledgerH * 0.03,
                                backgroundColor: '#003679',
                                paddingVertical: ledgerH * 0.03,
                                width: ledgerW * 0.92,
                            }}
                            activeOpacity={0.831235435}
                            onLongPress={() => {
                                Alert.alert(
                                    'Delete Vessel',
                                    `You’re about to remove  "${vessel.name}" from the Admiral’s Ledger. This action deletes its records`,
                                    [
                                        { text: 'Cancel', style: 'cancel' },
                                        { text: 'Delete', style: 'destructive', onPress: () => deleteVessel(vessel.id) },
                                    ]
                                );
                            }}
                            onPress={() => {
                                setSelectedVessel(vessel);
                                setDetailsModalVisible(true);
                            }}
                        >
                            {/* Header: Name, Status */}
                            <WisePortView style={{ flexDirection: 'row', alignItems: 'center', marginBottom: ledgerH * 0.005 }}>
                                <Textwise
                                    style={{
                                        color: '#fff',
                                        fontSize: ledgerH * 0.025,
                                        fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralManropeSemiBold,
                                        flex: 1,
                                    }}
                                >
                                    {vessel.name}
                                </Textwise>
                                <WisePortView
                                    style={{
                                        paddingHorizontal: ledgerW * 0.04,
                                        borderRadius: ledgerH * 0.018,
                                        paddingVertical: ledgerH * 0.004,
                                        backgroundColor: statusColors[vessel.status]?.bg || '#fff2',
                                    }}
                                >
                                    <Textwise
                                        style={{
                                            color: '#002656',
                                            fontWeight: '600',
                                            fontSize: ledgerH * 0.018,
                                        }}
                                    >
                                        {vessel.status}
                                    </Textwise>
                                </WisePortView>
                            </WisePortView>
                            {/* Type */}
                            <Textwise
                                style={{
                                    fontSize: ledgerH * 0.016,
                                    marginBottom: ledgerH * 0.008,
                                    color: '#FBC101',
                                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                                }}
                            >
                                {vessel.type}
                            </Textwise>
                            {/* Notes */}
                            <Textwise
                                style={{
                                    color: '#fff',
                                    fontSize: ledgerH * 0.018,
                                    marginBottom: ledgerH * 0.018,
                                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                                }}
                            >
                                {vessel.notes}
                            </Textwise>
                            {/* Tags */}
                            <WisePortView style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                {vessel.tags?.map((tag: string, i: number) => (
                                    <WisePortView
                                        key={tag + i}
                                        style={{
                                            marginRight: ledgerW * 0.02,
                                            alignItems: 'center',
                                            borderRadius: ledgerH * 0.018,
                                            marginBottom: ledgerH * 0.008,
                                            flexDirection: 'row',
                                            paddingVertical: ledgerH * 0.008,
                                            paddingHorizontal: ledgerW * 0.03,
                                            backgroundColor: 'rgba(75, 155, 255, 1)',
                                        }}
                                    >
                                        <Textwise style={{
                                            color: '#002656',
                                            fontSize: ledgerH * 0.017,
                                            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                                        }}>
                                            {tag}
                                        </Textwise>
                                    </WisePortView>
                                ))}
                            </WisePortView>
                        </AdmiralPressedOpacity>
                    ))}
                </ScrollView>
            )}

            {/* Custom modal for deletion */}
            {deletedModal && (
                <ModalPort
                    visible={true}
                    transparent
                    animationType="fade"
                >
                    <WisePortView
                        style={{
                            flex: 1,
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor: 'rgba(0,0,0,0.25)',
                        }}
                    >
                        <WisePortView
                            style={{
                                alignItems: 'center',
                                backgroundColor: '#003679',
                                minWidth: ledgerW * 0.6,
                                padding: ledgerH * 0.03,
                                borderRadius: ledgerH * 0.03,
                            }}
                        >
                            <Imgrals
                                source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/anchor.png')}
                                style={{
                                    width: ledgerH * 0.04,
                                    marginBottom: ledgerH * 0.01,
                                    height: ledgerH * 0.04,
                                    tintColor: '#FBC101',
                                }}
                                resizeMode='contain'
                            />
                            <Textwise
                                style={{
                                    color: '#fff',
                                    fontSize: ledgerH * 0.022,
                                    fontWeight: '700',
                                    textAlign: 'center',
                                }}
                            >
                                Vessel deleted
                            </Textwise>
                        </WisePortView>
                    </WisePortView>
                </ModalPort>
            )}

            {/* Vessel Details Modal */}
            <VesselDetailsPort
                visible={detailsModalVisible}
                onClose={() => setDetailsModalVisible(false)}
                vessel={selectedVessel}
            />

            {/* Modal */}
            <AddPortVeselModal

                onClose={() => setModalVisible(false)}

                visible={modalVisible}

            />
        </WisePortView>
    );
};

export default AdmiralPortwiseLedgerAnchor;