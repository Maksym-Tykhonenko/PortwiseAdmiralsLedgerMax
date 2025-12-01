import React from 'react';
import {
    Image,
    Modal,
    Text,
    TouchableOpacity,
    Dimensions,
    Share,
    ScrollView,
    SafeAreaView,
    View,
} from 'react-native';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';

const { width: ledgerW, height: ledgerH } = Dimensions.get('window');
const statusColors = {
    'Active': { bg: '#7CF8B2', text: '#003679' },
    'Anchored': { bg: '#FBC101', text: '#003679' },
    'Under Maintenance': { bg: '#F47B6A', text: '#fff' },
};

// Common styles
const headerRow = {
    paddingHorizontal: ledgerW * 0.019,
    alignItems: 'center',
    width: '100%',
    borderRadius: ledgerW * 0.1,
    backgroundColor: '#003679',
    height: ledgerH * 0.061,
    flexDirection: 'row',
    marginBottom: ledgerH * 0.02,
};
const iconBtn = {
    backgroundColor: '#FBC101',
    justifyContent: 'center',
    width: ledgerH * 0.04,
    height: ledgerH * 0.04,
    alignItems: 'center',
    borderRadius: ledgerH * 0.1,
};
const labelStyle = {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    fontSize: ledgerH * 0.016,
    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
    marginBottom: ledgerH * 0.008,
    borderRadius: ledgerH * 0.1,
    paddingHorizontal: ledgerW * 0.02,
    paddingVertical: ledgerH * 0.004,
    color: 'black',
};
const valueStyle = {
    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
    fontSize: ledgerH * 0.019,
    backgroundColor: '#003679',
    color: '#fff',
    flex: 1,
    paddingVertical: ledgerH * 0.012,
    paddingHorizontal: ledgerW * 0.04,
    borderRadius: ledgerH * 0.018,
};
const sectionTitle = {
    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
    color: '#fff',
    fontWeight: '600',
    fontSize: ledgerH * 0.021,
    marginBottom: ledgerH * 0.012,
};
const tagStyle = {
    marginBottom: ledgerH * 0.008,
    marginRight: ledgerW * 0.02,
    flexDirection: 'row',
    backgroundColor: 'rgba(75, 155, 255, 1)',
    alignItems: 'center',
    paddingHorizontal: ledgerW * 0.03,
    borderRadius: ledgerH * 0.018,
    paddingVertical: ledgerH * 0.008,
};
const tagTextStyle = {
    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
    fontSize: ledgerH * 0.017,
    color: '#002656',
};

interface VesselDetailsPortProps {
    visible: boolean;
    vessel: any;
    onClose: () => void;
}

const LabelValue = ({
    color = '#fff',
    label,
    style = {},
    unit,
    value,
}: {
    style?: any;
    value: string;
    unit?: string;
    label: string;
    color?: string;
}) => (
    <View style={{ marginBottom: ledgerH * 0.012 }}>
        <Text style={labelStyle}>{label}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ ...valueStyle, color, ...style }}>{value}</Text>
            {unit && (
                <Text style={{
                    color,
                    fontSize: ledgerH * 0.019,
                    marginLeft: ledgerW * 0.02,
                }}>{unit}</Text>
            )}
        </View>
    </View>
);

const VesselDetailsPort: React.FC<VesselDetailsPortProps> = ({ visible, vessel, onClose }) => {
    if (!vessel) return null;

    return (
        <Modal
            animationType="slide"
            visible={visible}
            onRequestClose={onClose}
            transparent
        >
            <View style={{
                alignItems: 'center',
                backgroundColor: 'rgba(0,0,0,0.3)',
                flex: 1,
                justifyContent: 'center',
            }}>
                <View style={{
                    justifyContent: 'flex-start',
                    width: ledgerW,
                    backgroundColor: '#002656',
                    padding: ledgerH * 0.025,
                    borderRadius: ledgerH * 0.03,
                    height: ledgerH,
                    alignItems: 'center',
                }}>
                    <SafeAreaView />
                    {/* Header */}
                    <View style={headerRow}>
                        <TouchableOpacity
                            onPress={onClose}
                            style={{
                                width: ledgerH * 0.04,
                                padding: ledgerH * 0.008,
                                alignItems: 'center',
                                height: ledgerH * 0.04,
                                borderRadius: ledgerH * 0.1,
                                justifyContent: 'center',
                                marginRight: ledgerW * 0.02,
                                backgroundColor: '#002656',
                            }}
                        >
                            <Image
                                source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portLeftArrowAdmiral.png')}
                                style={{
                                    width: ledgerH * 0.019,
                                    height: ledgerH * 0.019,
                                    tintColor: '#fff',
                                }}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>
                        <Text style={{
                            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                            flex: 1,
                            fontSize: ledgerH * 0.022,
                            color: '#fff',
                        }}>
                            Details
                        </Text>
                        {/* Share button */}
                        <TouchableOpacity style={iconBtn} onPress={() => {
                            Share.share({
                                message: `Vessel Details:
Name: ${vessel.name}
Status: ${vessel.status}
Type: ${vessel.type}
Notes: ${vessel.notes}
Length (LOA): ${vessel.length} m
Beam (Width): ${vessel.beam} m
Draft (Depth): ${vessel.draft} m
Engine Model: ${vessel.engineModel}
Cruising Speed: ${vessel.cruiseSpeed} kn
Max Speed: ${vessel.maxSpeed} kn
Number of Anchors: ${vessel.anchors}
Chain Length: ${vessel.chainLength}
Tags: ${vessel.tags?.join(', ') || 'None'}
`,
                            })
                        }}>
                            <Image
                                source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portShareAdmiral.png')}
                                style={{
                                    width: ledgerH * 0.022,
                                    height: ledgerH * 0.022,
                                    tintColor: 'black',
                                }}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>
                    </View>
                    <ScrollView showsVerticalScrollIndicator={false} style={{ width: '100%' }}>
                        {/* Name & Status */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: ledgerH * 0.01 }}>
                            <Text style={{
                                color: '#fff',
                                flex: 1,
                                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralManropeSemiBold,
                                fontSize: ledgerH * 0.025,
                            }}>
                                {vessel.name}
                            </Text>
                            <View style={{
                                paddingHorizontal: ledgerW * 0.04,
                                backgroundColor: statusColors[vessel.status]?.bg || '#fff2',
                                paddingVertical: ledgerH * 0.008,
                                borderRadius: ledgerH * 0.018,
                            }}>
                                <Text style={{
                                    color: '#002656',
                                    fontSize: ledgerH * 0.016,
                                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                                }}>
                                    {vessel.status}
                                </Text>
                            </View>
                        </View>
                        {/* Type */}
                        <View style={{ marginBottom: ledgerH * 0.012 }}>
                            <Text style={{
                                fontSize: ledgerH * 0.019,
                                paddingVertical: ledgerH * 0.012,
                                color: '#FBC101',
                                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                                backgroundColor: '#003679',
                                borderRadius: ledgerH * 0.018,
                                paddingHorizontal: ledgerW * 0.03,
                            }}>
                                {vessel.type}
                            </Text>
                        </View>
                        {/* Notes */}
                        <View style={{ marginBottom: ledgerH * 0.012 }}>
                            <Text style={{
                                paddingHorizontal: ledgerW * 0.03,
                                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                                color: '#fff',
                                backgroundColor: '#003679',
                                paddingVertical: ledgerH * 0.022,
                                borderRadius: ledgerH * 0.018,
                                fontSize: ledgerH * 0.018,
                            }}>
                                {vessel.notes}
                            </Text>
                        </View>
                        {/* Tags */}
                        {vessel.tags?.length > 0 && (
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: ledgerH * 0.012 }}>
                                {vessel.tags.map((tag: string, i: number) => (
                                    <View key={tag + i} style={tagStyle}>
                                        <Text style={tagTextStyle}>{tag}</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                        {/* Dimensions & Capacity */}
                        <Text style={sectionTitle}>Dimensions & Capacity</Text>
                        <LabelValue label="Length (LOA)" value={vessel.length} unit="m" />
                        <LabelValue label="Beam (Width)" value={vessel.beam} unit="m" />
                        <LabelValue label="Draft (Depth)" value={vessel.draft} unit="m" />
                        {/* Engine & Speed */}
                        <Text style={sectionTitle}>Engine & Speed</Text>
                        <LabelValue label="Engine Model" value={vessel.engineModel} />
                        <LabelValue label="Cruising Speed" value={vessel.cruiseSpeed} unit="kn" />
                        <LabelValue label="Max Speed" value={vessel.maxSpeed} unit="kn" />
                        {/* Anchors */}
                        <Text style={sectionTitle}>Anchors</Text>
                        <View style={{ flexDirection: 'row', gap: ledgerW * 0.04, marginBottom: ledgerH * 0.012 }}>
                            <View style={{ flex: 1 }}>
                                <LabelValue label="Number of Anchors" value={vessel.anchors} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <LabelValue label="Chain Length" value={vessel.chainLength} />
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

export default VesselDetailsPort;