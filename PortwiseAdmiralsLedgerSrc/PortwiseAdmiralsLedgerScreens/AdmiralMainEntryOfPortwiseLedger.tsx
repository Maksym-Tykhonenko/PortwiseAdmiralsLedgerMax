const portwiseLedgerNodes = [
    {
        portTitleLedger: 'Fleet Overview',
        ledIco: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/anchor.png'),
        armiralPageLedger: 'Admiral Portwise Ledger Anchor',
    },
    {
        portTitleLedger: 'Crew & Roles',
        ledIco: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/crewAndRoles.png'),
        armiralPageLedger: 'Crew and Roles',
    },
    {
        ledIco: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/calendar.png'),
        portTitleLedger: 'Planner & Watch Roster',
        armiralPageLedger: 'Planner & Watch Roster',
    },
    {
        armiralPageLedger: 'Maintenance',
        ledIco: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/maintenance.png'),
        portTitleLedger: 'Maintenance',
    },
    {
        ledIco: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBottomLedger/portSettings.png'),
        armiralPageLedger: 'Port Settings',
        portTitleLedger: 'Settings',
    },
];
import MaintenanceScreen from './MaintenanceScreen';
import PlannerAndWatchRosterScreen from './PlannerAndWatchRosterScreen';
import CrewAndRolesScreen from './CrewAndRolesScreen';
import AdmiralPortwiseLedgerAnchor from './AdmiralPortwiseLedgerAnchor';
import PortwiseLedgerAdmiralSettings from './PortwiseLedgerAdmiralSettings';
type PortwiseAdmiralPagesLedger =
    | 'Admiral Portwise Ledger Anchor'
    | 'Crew and Roles'
    | 'Planner & Watch Roster'
    | 'Maintenance'
    | 'Port Settings';
import React, { useState as useAdmiralState } from 'react';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';
import {
    TouchableWithoutFeedback,
    TouchableOpacity as AdmiralTouchPort,
    Platform as LedgerDevicePlatform,
    Keyboard,
    SafeAreaView,
    Dimensions as HarborDimensions,
    Text as LedgerWiseText,
    Image as AnchorImg,
    View as AdmiralPortView,
    ImageBackground as PortIBackgroundAdmiral,
} from 'react-native';

const { width: admiralScreenW, height: admiralScreenH } = HarborDimensions.get('window');





const AdmiralMainEntryOfPortwiseLedger: React.FC = () => {
    const [ledgerFrame, setLedgerFrame] = useAdmiralState({ width: admiralScreenW, height: admiralScreenH });
    const [activeHarborScene, setActiveHarborScene] = useAdmiralState<PortwiseAdmiralPagesLedger>('Admiral Portwise Ledger Anchor');

    const PortwiseSafe = SafeAreaView;
    const PortwiseImg = AnchorImg;
    const PortwisePress = AdmiralTouchPort;
    const PortwiseBackground = PortIBackgroundAdmiral;
    const PortwiseView = AdmiralPortView;
    const LedgerText = LedgerWiseText;

    const deviceIsAndroid = LedgerDevicePlatform.OS === 'android';

    const deriveLedgerMetrics = (factor = 1) => ({
        tiny: ledgerFrame.height * 0.0125 * factor,
        small: ledgerFrame.height * 0.025 * factor,
        medium: ledgerFrame.height * 0.05 * factor,
        roundCorner: ledgerFrame.height * 0.07 * factor,
    });

    const displayHarborScene = () => {
        switch (activeHarborScene) {
            case 'Admiral Portwise Ledger Anchor':
                return <AdmiralPortwiseLedgerAnchor admiralScene={activeHarborScene} />;
            case 'Crew and Roles':
                return <CrewAndRolesScreen />;
            case 'Planner & Watch Roster':
                return <PlannerAndWatchRosterScreen />;
            case 'Maintenance':
                return <MaintenanceScreen />;
            case 'Port Settings':
                return <PortwiseLedgerAdmiralSettings />;
            default:
                return (
                    <PortwiseView>
                        <LedgerText style={{ color: 'white' }}>Under development</LedgerText>
                    </PortwiseView>
                );
        }
    };

    const renderBadgeSymbol = ({ currentConfig }: { currentConfig: any }) => {
        const m = deriveLedgerMetrics();
        return (
            <PortwiseView
                style={{
                    backgroundColor: '#0A2A5A',
                    borderRadius: m.roundCorner,
                    height: m.medium,
                    alignItems: 'center',
                    width: m.medium,
                    justifyContent: 'center',
                }}
            >
                <PortwiseImg
                    source={currentConfig.ledIco}
                    style={{
                        resizeMode: 'contain',
                        width: m.small,
                        tintColor: 'white',
                        height: m.small,
                    }}
                />
            </PortwiseView>
        );
    };

    return (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <PortwiseView
                style={{
                    width: ledgerFrame.width,
                    flex: 1,
                    height: ledgerFrame.height,
                }}
            >
                <PortwiseBackground
                    source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portBackAdmirals.png')}
                    style={{
                        flex: 1,
                        height: ledgerFrame.height,
                        position: 'absolute',
                        width: ledgerFrame.width,
                    }}
                />

                {deviceIsAndroid && (
                    <PortwiseView style={{ paddingTop: ledgerFrame.height * 0.0412 }} />
                )}

                <PortwiseSafe />

                {(() => {
                    const currentConfig = portwiseLedgerNodes.find(n => n.armiralPageLedger === activeHarborScene);
                    if (!currentConfig) return null;
                    return (
                        <PortwiseView
                            style={{
                                alignItems: 'center',
                                backgroundColor: '#14387A',
                                paddingHorizontal: ledgerFrame.width * 0.019,
                                borderRadius: ledgerFrame.height * 0.1,
                                flexDirection: 'row',
                                width: ledgerFrame.width * 0.93,
                                marginVertical: ledgerFrame.height * 0.01,
                                alignSelf: 'center',
                                justifyContent: 'space-between',
                                height: ledgerFrame.height * 0.064,
                            }}
                        >
                            {renderBadgeSymbol({ currentConfig })}
                            <LedgerText
                                style={{
                                    fontSize: ledgerFrame.height * 0.025,
                                    color: 'white',
                                    flex: 1,
                                    maxWidth: ledgerFrame.width * 0.6,
                                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                                    textAlign: 'center',
                                }}
                                numberOfLines={1}
                                adjustsFontSizeToFit
                            >
                                {currentConfig.portTitleLedger}
                            </LedgerText>
                            {renderBadgeSymbol({ currentConfig })}
                        </PortwiseView>
                    );
                })()}

                {displayHarborScene()}

                <PortwiseView
                    style={{
                        height: ledgerFrame.height * 0.068,
                        borderRadius: ledgerFrame.height * 0.1,
                        flexDirection: 'row',
                        backgroundColor: '#002656',
                        paddingHorizontal: ledgerFrame.width * 0.005,
                        width: ledgerFrame.width * 0.8,
                        justifyContent: 'space-between',
                        alignSelf: 'center',
                        alignItems: 'center',
                        bottom: ledgerFrame.height * 0.04,
                        position: 'absolute',
                    }}
                >
                    {portwiseLedgerNodes.map((node, ix) => (
                        <PortwisePress
                            style={{
                                width: ledgerFrame.height * 0.06,
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: ledgerFrame.height * 0.1,
                                backgroundColor: activeHarborScene === node.armiralPageLedger ? '#FBC101' : 'transparent',
                                height: ledgerFrame.height * 0.06,
                            }}
                            key={ix}
                            onPress={() => {
                                if (node.armiralPageLedger) {
                                    setActiveHarborScene(node.armiralPageLedger as PortwiseAdmiralPagesLedger);
                                }
                            }}
                        >
                            <PortwiseImg
                                source={node.ledIco}
                                style={{
                                    height: ledgerFrame.height * 0.031,
                                    tintColor: activeHarborScene === node.armiralPageLedger ? 'black' : 'white',
                                    width: ledgerFrame.height * 0.031,
                                    resizeMode: 'contain',
                                }}
                            />
                        </PortwisePress>
                    ))}
                </PortwiseView>
            </PortwiseView>
        </TouchableWithoutFeedback>
    );
};

export default AdmiralMainEntryOfPortwiseLedger;