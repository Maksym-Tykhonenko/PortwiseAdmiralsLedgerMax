import React, { useEffect as useAdmirwiseEffect, useState as useAdmirwiseState, } from 'react';
import {
    Dimensions as AdmirwiseFrame,
    Share as AdmirwiseShare,
    Animated as AdmiraltyAnim,
    Image as AdmirwiseImage,
    View as LedgerHarbAdmiralVSce,
    Text as AdmirwiseText,
    TouchableOpacity as PortAdmirPrestouch,
    Alert as AdmirwiseAlert,
    Linking,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ADMIRAL_GOLD = '#FBC101';
const NOTIF_STORAGE_FLAG = 'portwise_admirals_notifications_enabled';
const PALE = '#fff';
const HARBOR_BLUE = '#002656';

const ASYNC_ARRAY_KEYS = [
    'portwiseAdmiralVessels',
    'portwiseAdmiralWatchRoster',
    'portwiseAdmiralMaintenance',
    'portwiseAdmiralCrew'
];

const harborMenu = [
    {
        key: 'share',
        label: 'Share the App',
        icon: 'arrow',
        onPress: () => {
            AdmirwiseShare.share({
                message: "Admiral Port Monitor can help you manage your maritime operations efficiently. Download it now from the App Store or Google Play!",
            });
        },
    },
    {
        key: 'reset',
        label: 'Reset the App',
        onPress: () => {
            AdmirwiseAlert.alert(
                'Reset App',
                'Are you sure you want to reset the app? This will clear all your data.',
                [
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                    {
                        text: 'Yes',
                        onPress: async () => {
                            try {
                                for (const key of ASYNC_ARRAY_KEYS) {
                                    await AsyncStorage.setItem(key, JSON.stringify([]));
                                }
                                AdmirwiseAlert.alert('Success', 'App data has been reset.');
                            } catch (e) {
                                AdmirwiseAlert.alert('Error', 'Failed to reset app data.');
                            }
                        },
                        style: 'destructive',
                    },
                ],
                { cancelable: true }
            );
        },
    },
    {
        key: 'terms',
        label: 'Terms and Conditions',
        onPress: () => {
            Linking.openURL('https://www.termsfeed.com/live/31cb26de-46c9-40e4-a09e-c5f4c67afa5e')
        },
    },
];

const SettingsRow = ({
    label,
    children,
    onPress,
    style,
    ...props
}: {
    label: string;
    children?: React.ReactNode;
    onPress?: () => void;
    style?: any;
}) => (
    <PortAdmirPrestouch
        activeOpacity={onPress ? 0.7 : 1}
        onPress={onPress}
        style={style}
        {...props}
    >
        <AdmirwiseText style={{ color: PALE, fontSize: style?.fontSize, fontWeight: '500' }}>
            {label}
        </AdmirwiseText>
        {children}
    </PortAdmirPrestouch>
);

const PortwiseLedgerAdmiralSettings: React.FC = () => {
    const { width: harborW, height: harborH } = AdmirwiseFrame.get('window');
    const padHorizontal = harborW * 0.05;
    const listWidth = harborW * 0.93000564623;
    const cellH = harborH * 0.064;
    const cellRadius = cellH * 0.5;
    const gapV = harborH * 0.025;
    const toggleH = cellH * 0.6;
    const baseFont = cellH * 0.36;
    const toggleW = cellH * 1.2;
    const toggleR = toggleH / 2;
    const knobDiameter = toggleH * 0.8;

    const [notificationsOn, setNotificationsOn] = useAdmirwiseState(false);

    useAdmirwiseEffect(() => {
        AsyncStorage.getItem(NOTIF_STORAGE_FLAG).then(val => {
            if (val !== null) setNotificationsOn(val === 'true');
        });
    }, []);

    const flipNotifications = async () => {
        const next = !notificationsOn;
        setNotificationsOn(next);
        await AsyncStorage.setItem(NOTIF_STORAGE_FLAG, next ? 'true' : 'false');
    };

    const cellStyle = {
        alignItems: 'center',
        fontSize: baseFont,
        justifyContent: 'space-between',
        backgroundColor: HARBOR_BLUE,
        borderRadius: cellRadius,
        width: listWidth,
        flexDirection: 'row',
        height: cellH,
        paddingHorizontal: padHorizontal,
        marginBottom: gapV,
    };

    return (
        <LedgerHarbAdmiralVSce
            style={{
                backgroundColor: 'transparent',
                width: harborW,
                marginTop: harborH * 0.04,
                justifyContent: 'flex-start',
                flex: 1,
                height: harborH,
                alignItems: 'center',
            }}
        >
            <SettingsRow label="Notifications" style={cellStyle}>
                <PortAdmirPrestouch onPress={flipNotifications} activeOpacity={0.7}>
                    <LedgerHarbAdmiralVSce
                        style={{
                            width: toggleW,
                            borderRadius: toggleR,
                            justifyContent: 'center',
                            backgroundColor: notificationsOn ? ADMIRAL_GOLD : PALE,
                            padding: toggleH * 0.1,
                            height: toggleH,
                        }}
                    >
                        <AdmiraltyAnim.View
                            style={{
                                height: knobDiameter,
                                width: knobDiameter,
                                borderRadius: knobDiameter / 2,
                                shadowRadius: 2,
                                shadowOffset: { width: 0, height: 1 },
                                backgroundColor: notificationsOn ? PALE : HARBOR_BLUE,
                                left: notificationsOn ? toggleW - knobDiameter - toggleH * 0.1 * 2 : toggleH * 0.1,
                                top: toggleH * 0.1,
                                shadowColor: '#000',
                                shadowOpacity: 0.15,
                                position: 'absolute',
                            }}
                        />
                    </LedgerHarbAdmiralVSce>
                </PortAdmirPrestouch>
            </SettingsRow>

            {harborMenu.map(item => (
                <SettingsRow
                    key={item.key}
                    label={item.label}
                    onPress={item.onPress}
                    style={cellStyle}
                >
                    {item.icon === 'arrow' && (
                        <AdmirwiseImage
                            source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portShareAdmiral.png')}
                            style={{
                                width: cellH * 0.5,
                                height: cellH * 0.5,
                                tintColor: PALE,
                            }}
                            resizeMode="contain"
                        />
                    )}
                </SettingsRow>
            ))}
        </LedgerHarbAdmiralVSce>
    );
};

export default PortwiseLedgerAdmiralSettings;