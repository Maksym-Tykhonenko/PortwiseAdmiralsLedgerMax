const FIRST_LAUNCH_EVENT = 'portwise_admirals_ledger_first_launch';
import React, { useLayoutEffect as useAdmiralLayout } from 'react';
const USER_ARCHIVE_KEY = 'portwise_admirals_ledger_user';
import { useNavigation as useAdmiralNav } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Video from 'react-native-video';
import {
    Dimensions as AdmiralScreen,
    View as AdmiralWrap,
    Alert,
    Image as LedgerAdmirImage
} from 'react-native';

const PortwiseAdmiralsLedgerLoading: React.FC = () => {
    const { width: admiralWidthLedger, height: admiralHeightLedger } = AdmiralScreen.get('window');
    const admiralNav = useAdmiralNav();

    useAdmiralLayout(() => {
        let shouldPresentOnboard = false;

        const bootstrapAdmiralApp = async () => {
            try {
                const [firstFlag, savedProfile] = await Promise.all([
                    AsyncStorage.getItem(FIRST_LAUNCH_EVENT),
                    AsyncStorage.getItem(USER_ARCHIVE_KEY),
                ]);

                if (!firstFlag && !savedProfile) {
                    shouldPresentOnboard = true;
                    await AsyncStorage.setItem(FIRST_LAUNCH_EVENT, 'true');
                }
            } catch (err) {
                if (__DEV__) console.warn('PortwiseAdmiralsLedgerLoading init:', err);
            }

            setTimeout(() => {
                admiralNav.replace(
                    shouldPresentOnboard
                        ? 'PortwiseAdmiralsLedgerOnboarding'
                        : 'AdmiralMainEntryOfPortwiseLedger',
                );
            }, 2100);
        };

        bootstrapAdmiralApp();
    }, [admiralNav, admiralWidthLedger]);

    return (
        <AdmiralWrap
            style={{
                width: admiralWidthLedger,
                height: admiralHeightLedger,
                alignItems: 'center',
                flex: 1,
                backgroundColor: '#0B0B0B',
                justifyContent: 'center',
            }}
        >
            <Video
                style={{
                    left: 0,
                    height: admiralHeightLedger,
                    top: 0,
                    position: 'absolute',
                    width: admiralWidthLedger,
                }}
                controls={false}
                resizeMode="cover"
                repeat
                muted
                source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/loader.mp4')}
                paused={false}
            />

            <LedgerAdmirImage
                source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/logo-admiral.png')}
                style={{
                    width: admiralWidthLedger * 0.8,
                    height: admiralWidthLedger * 0.8,
                    alignSelf: 'center',
                }}
                resizeMode='contain'
            />
        </AdmiralWrap>
    );
};

export default PortwiseAdmiralsLedgerLoading;