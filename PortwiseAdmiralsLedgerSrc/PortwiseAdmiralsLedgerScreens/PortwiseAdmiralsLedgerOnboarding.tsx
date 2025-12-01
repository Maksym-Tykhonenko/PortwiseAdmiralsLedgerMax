import {
    Pressable as AdmiralsPress,
    Text as AdmiralsText,
    Image as AdmiralsImage,
    useWindowDimensions as useAdmiralViewport,
    View as AdmiralsView,
} from 'react-native';
import { useNavigation as useAdmiralNav } from '@react-navigation/native';
import { wiseLedgerPortFontsAdmiral as admiralFonts } from '../wiseLedgerPortFontsAdmiral';
import React, {
    useEffect as useAdmiralEffect,
    useState as useAdmiralState,
} from 'react';
import { Animated as AdmiraltyAnim} from 'react-native';

const PortwiseAdmiralsLedgerOnboarding: React.FC = () => {
    const { width: admiralWidthLedger, height: admiralHeightLedger } = useAdmiralViewport();
    const [admiralPhase, setAdmiralPhase] = useAdmiralState(0);
    const admiralNav = useAdmiralNav();

    const admiralSlides = [
        {
            heading: 'Command Your Fleet',
            description: `Keep every vessel, officer, and task organized in one clear logbook.
            From small crafts to full fleets — every record stays anchored and precise`,
            admiralImgAsset: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/admiralsOfPortGreeting/helloMan.png'),
        },
        {
            description: `Log inspections, repairs, and tasks in seconds. Track what’s pending, what’s complete, and keep every vessel seaworthy with clarity`,
            admiralImgAsset: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/admiralsOfPortGreeting/portWiseShip.png'),
            heading: `Maintenance Made Simple`,
        },
        {
            heading: 'Lead Your Crew',
            admiralImgAsset: require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/admiralsOfPortGreeting/admiralOfPort.png'),
            description: `Assign officers, manage roles, and plan watches with confidence. The Admiral’s Ledger keeps order so your operations stay steady`,
        },
    ];

    const admiralBirdPositions = [
        admiralWidthLedger * 0.03,
        admiralWidthLedger * 0.5 - admiralWidthLedger * 0.07,
        admiralWidthLedger * 0.94 - admiralWidthLedger * 0.14,
    ];

    const [birdAnim] = useAdmiralState(() => new AdmiraltyAnim.Value(admiralBirdPositions[0]));
    const [lineAnim] = useAdmiralState(() => new AdmiraltyAnim.Value(admiralBirdPositions[0] + admiralWidthLedger * 0.07));

    useAdmiralEffect(() => {
        AdmiraltyAnim.timing(birdAnim, {
            toValue: admiralBirdPositions[admiralPhase],
            duration: 400,
            useNativeDriver: false,
        }).start();
        AdmiraltyAnim.timing(lineAnim, {
            toValue: admiralBirdPositions[admiralPhase] + admiralWidthLedger * 0.07,
            duration: 400,
            useNativeDriver: false,
        }).start();
    }, [admiralPhase, admiralWidthLedger]);

    const proceedAdmiral = () => {
        const lastIndex = admiralSlides.length - 1;
        if (admiralPhase < lastIndex) {
            setAdmiralPhase(prev => prev + 1);
        } else {
            admiralNav.replace?.('AdmiralMainEntryOfPortwiseLedger');
        }
    };

    return (
        <AdmiralsView
            style={{
                width: admiralWidthLedger,
                flex: 1,
                backgroundColor: '#002756',
                height: admiralHeightLedger,
            }}
        >
            <AdmiralsImage
                resizeMode="cover"
                style={{
                    width: admiralWidthLedger,
                    height: admiralHeightLedger * 0.68,
                }}
                source={admiralSlides[admiralPhase].admiralImgAsset}
            />

            <AdmiralsView style={{
                paddingHorizontal: admiralWidthLedger * 0.03,
                position: 'absolute',
                borderTopRightRadius: admiralWidthLedger * 0.05,
                bottom: 0,
                backgroundColor: '#002756',
                width: admiralWidthLedger,
                justifyContent: 'flex-start',
                height: admiralHeightLedger * 0.35,
                paddingTop: admiralHeightLedger * 0.03,
                alignItems: 'center',
                borderTopLeftRadius: admiralWidthLedger * 0.05,
            }}>
                <AdmiralsText
                    style={{
                        textAlign: 'center',
                        fontSize: admiralWidthLedger * 0.075,
                        color: 'white',
                        alignSelf: 'center',
                        width: admiralWidthLedger * 0.97,
                        fontFamily: admiralFonts.portAdmiralPoppsB,
                    }}
                >
                    {admiralSlides[admiralPhase].heading}
                </AdmiralsText>

                <AdmiralsText
                    style={{
                        alignSelf: 'center',
                        marginTop: admiralHeightLedger * 0.01,
                        textAlign: 'center',
                        color: 'white',
                        width: admiralWidthLedger * 0.97,
                        fontFamily: admiralFonts.portAdmiralPoppsReg,
                        fontSize: admiralWidthLedger * 0.035,
                    }}
                >
                    {admiralSlides[admiralPhase].description}
                </AdmiralsText>

                <AdmiralsPress
                    onPress={proceedAdmiral}
                    style={{
                        justifyContent: 'center',
                        height: admiralHeightLedger * 0.05788234,
                        borderRadius: admiralWidthLedger * 0.1,
                        width: '91%',
                        bottom: admiralHeightLedger * 0.03,
                        backgroundColor: '#FBC101',
                        alignItems: 'center',
                        position: 'absolute',
                        marginTop: admiralHeightLedger * 0.019,
                        alignSelf: 'center',
                        overflow: 'hidden',
                    }}
                >
                    <AdmiralsText
                        style={{
                            fontFamily: admiralFonts.portAdmiralPoppsM,
                            color: '#000000',
                            fontSize: admiralWidthLedger * 0.04800654534,
                        }}
                    >
                        {admiralPhase === admiralSlides.length - 1 ? 'Start' : 'Next'}
                    </AdmiralsText>
                </AdmiralsPress>
            </AdmiralsView>

        </AdmiralsView>
    );
};

export default PortwiseAdmiralsLedgerOnboarding;