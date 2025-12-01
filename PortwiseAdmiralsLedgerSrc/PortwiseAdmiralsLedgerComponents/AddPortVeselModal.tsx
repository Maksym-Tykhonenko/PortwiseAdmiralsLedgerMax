import React, { useState } from 'react';
import {
    Modal,
    View as SceneOfLedger,
    Text as PortTxtAdmiral,
    TouchableOpacity as OpacityPresAdmiral,
    TextInput,
    Dimensions,
    ScrollView,
    SafeAreaView,
    Image,
    TouchableWithoutFeedback,
    Keyboard,
} from 'react-native';
import { wiseLedgerPortFontsAdmiral } from '../wiseLedgerPortFontsAdmiral';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width: ledgerW, height: ledgerH } = Dimensions.get('window');

const typeOptions = [
    { label: 'Cargo Ship', group: 0 },
    { label: 'Tugboat', group: 0 },
    { label: 'Fishing Vessel', group: 0 },
    { label: 'Yacht', group: 0 },
    { label: 'Ferry', group: 0 },
    { separator: true, group: 1 },
    { label: 'Patrol Boat', group: 1 },
    { label: 'Research Vessel', group: 1 },
    { label: 'Pilot Boat', group: 1 },
    { label: 'Work Boat', group: 1 },
    { separator: true, group: 2 },
    { label: 'Oil Tanker', group: 2 },
    { label: 'Container Ship', group: 2 },
    { label: 'Bulk Carrier', group: 2 },
    { label: 'Supply Vessel', group: 2 },
    { separator: true, group: 3 },
    { label: 'Rescue Boat', group: 3 },
    { label: 'Survey Vessel', group: 3 },
    { label: 'Training Ship', group: 3 },
    { label: 'Pleasure Craft', group: 3 },
];

const statusOptions = [
    'Active',
    'Anchored',
    'Under Maintenance',
];

interface AddPortVeselModalProps {
    visible: boolean;
    onClose: () => void;
}

const stepTitles = [
    'Identity & Classification',
    'Dimensions & Capacity',
    'Engine & Speed',
    'Anchors',
];

const inputStyle = {
    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
    backgroundColor: '#003679',
    color: '#fff',
    fontSize: ledgerH * 0.019,
    paddingHorizontal: ledgerW * 0.04,
    width: '100%',
    paddingVertical: ledgerH * 0.012,
    borderRadius: ledgerH * 0.018,
};

const labelBoxStyle = {
    borderRadius: ledgerH * 0.012,
    paddingHorizontal: ledgerW * 0.02,
    marginBottom: ledgerH * 0.008,
    paddingVertical: ledgerH * 0.004,
    alignSelf: 'flex-start',
    backgroundColor: '#FBC101',
};

const labelTextStyle = {
    color: '#222',
    fontWeight: '600',
    fontSize: ledgerH * 0.017,
};

const LabeledInput = ({
    label,
    value,
    onChangeText,
    placeholder = '',
    placeholderTextColor = "#B8C6E3",
    multiline = false,
    right = null,
    editable = true,
    keyboardType = 'default',
    style = {},
}) => (
    <>
        <SceneOfLedger style={labelBoxStyle}>
            <PortTxtAdmiral style={labelTextStyle}>{label}</PortTxtAdmiral>
        </SceneOfLedger>
        <SceneOfLedger style={{ flexDirection: 'row', alignItems: 'center', marginBottom: ledgerH * 0.012 }}>
            <TextInput
                placeholderTextColor={placeholderTextColor}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                style={{ ...inputStyle, ...style, flex: 1 }}
                multiline={multiline}
                editable={editable}
                keyboardType={keyboardType}
            />
            {right}
        </SceneOfLedger>
    </>
);

const AddPortVeselModal: React.FC<AddPortVeselModalProps> = ({ visible, onClose }) => {
    const [step, setStep] = useState(0);
    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState('');
    const [typeDropdown, setTypeDropdown] = useState(false);
    const [statusDropdown, setStatusDropdown] = useState(false);
    const [type, setType] = useState('');
    const [status, setStatus] = useState('');
    // Step 0 fields
    const [name, setName] = useState('');
    const [notes, setNotes] = useState('');
    // Step 1 fields
    const [length, setLength] = useState('');
    const [beam, setBeam] = useState('');
    const [draft, setDraft] = useState('');
    // Step 2 fields
    const [engineModel, setEngineModel] = useState('');
    const [cruiseSpeed, setCruiseSpeed] = useState('');
    const [maxSpeed, setMaxSpeed] = useState('');
    // Step 3 fields
    const [anchors, setAnchors] = useState('');
    const [chainLength, setChainLength] = useState('');

    // Validation for Next button
    let isStepValid = false;
    if (step === 0) {
        isStepValid = !!name.trim() && !!type.trim() && !!status.trim() && tags.length > 0 && !!notes.trim();
    } else if (step === 1) {
        isStepValid = !!length.trim() && !!beam.trim() && !!draft.trim();
    } else if (step === 2) {
        isStepValid = !!engineModel.trim() && !!cruiseSpeed.trim() && !!maxSpeed.trim();
    } else if (step === 3) {
        isStepValid = !!anchors.trim() && !!chainLength.trim();
    }

    const nextStep = () => setStep(s => Math.min(s + 1, 3));
    const prevStep = () => setStep(s => Math.max(s - 1, 0));

    const addTag = () => {
        if (
            tagInput.trim() &&
            !tags.includes(tagInput.trim()) &&
            tags.length < 4
        ) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tag: string) => setTags(tags.filter(t => t !== tag));

    // Save vessel to AsyncStorage
    const saveVessel = async () => {
        const vessel = {
            name,
            id: Date.now().toString(),
            type,
            status,
            tags,
            draft,
            notes,
            beam,
            engineModel,
            chainLength,
            cruiseSpeed,
            maxSpeed,
            anchors,
            length,
        };
        try {
            const key = 'portwiseAdmiralVessels';
            const existing = await AsyncStorage.getItem(key);
            let vessels = [];
            if (existing) {
                vessels = JSON.parse(existing);
            }
            vessels.unshift(vessel);
            await AsyncStorage.setItem(key, JSON.stringify(vessels));
        } catch (e) {
            // handle error if needed
        }
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={() => {
                Keyboard.dismiss();
            }}>


                <SceneOfLedger
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(0,0,0,0.3)',
                    }}
                >
                    <SceneOfLedger
                        style={{
                            borderRadius: ledgerH * 0.03,
                            minHeight: ledgerH,
                            alignItems: 'center',
                            backgroundColor: '#002656',
                            padding: ledgerH * 0.025,
                            width: ledgerW,
                            justifyContent: 'flex-start',
                        }}
                    >
                        <SafeAreaView />
                        {/* Header */}
                        <SceneOfLedger style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            width: '100%',
                            marginBottom: ledgerH * 0.02,
                        }}>
                            <OpacityPresAdmiral
                                onPress={step === 0 ? onClose : prevStep}
                                style={{
                                    padding: ledgerH * 0.008,
                                    marginRight: ledgerW * 0.02,
                                }}
                            >
                                <Image
                                    source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/portLeftArrowAdmiral.png')}
                                    style={{
                                        width: ledgerH * 0.028,
                                        height: ledgerH * 0.028,
                                        tintColor: '#fff',
                                    }}
                                    resizeMode="contain"
                                />
                            </OpacityPresAdmiral>
                            <PortTxtAdmiral style={{
                                flex: 1,
                                color: '#fff',
                                fontSize: ledgerH * 0.022,
                                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralManropeM,
                            }}>
                                Add Vessel
                            </PortTxtAdmiral>
                            <SceneOfLedger
                                style={{
                                    paddingHorizontal: ledgerW * 0.04,
                                    backgroundColor: '#fff2',
                                    opacity: 0,
                                    paddingVertical: ledgerH * 0.008,
                                    borderRadius: ledgerH * 0.018,
                                }}
                            >
                                <PortTxtAdmiral style={{
                                    color: '#fff',
                                    fontWeight: '600',
                                    fontSize: ledgerH * 0.018,
                                    opacity: 0.6,
                                }}>
                                    Save
                                </PortTxtAdmiral>
                            </SceneOfLedger>
                        </SceneOfLedger>

                        {/* Title */}
                        <PortTxtAdmiral style={{
                            alignSelf: 'flex-start',
                            fontSize: ledgerH * 0.021,
                            fontWeight: '600',
                            marginBottom: ledgerH * 0.018,
                            color: '#fff',
                            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                        }}>
                            {stepTitles[step]}
                        </PortTxtAdmiral>

                        {/* Step Content */}
                        <SceneOfLedger style={{ flex: 1, width: '100%' }}>
                            {step === 0 && (
                                <SceneOfLedger>
                                    <LabeledInput
                                        placeholderTextColor="#B8C6E3"
                                        onChangeText={setName}
                                        value={name}
                                        label="Name"
                                    />
                                    {/* Type */}
                                    <SceneOfLedger style={labelBoxStyle}>
                                        <PortTxtAdmiral style={labelTextStyle}>Type</PortTxtAdmiral>
                                    </SceneOfLedger>
                                    <OpacityPresAdmiral
                                        activeOpacity={0.8}
                                        onPress={() => setTypeDropdown(!typeDropdown)}
                                        style={{ ...inputStyle, flexDirection: 'row', alignItems: 'center', marginBottom: ledgerH * 0.012 }}
                                    >
                                        <PortTxtAdmiral style={{ color: '#fff', fontSize: ledgerH * 0.019, flex: 1, fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg }}>{type}</PortTxtAdmiral>
                                        <Image
                                            source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/bottomPort.png')}
                                            style={{ width: ledgerH * 0.022, height: ledgerH * 0.022, tintColor: '#FBC101' }}
                                            resizeMode="contain"
                                        />
                                    </OpacityPresAdmiral>
                                    {typeDropdown && (
                                        <SceneOfLedger style={{
                                            maxHeight: ledgerH * 0.35,
                                            top: ledgerH * 0.19,
                                            left: ledgerW * 0.04,
                                            width: ledgerW * 0.84,
                                            position: 'absolute',
                                            backgroundColor: '#003679',
                                            borderRadius: ledgerH * 0.018,
                                            zIndex: 10,
                                            paddingVertical: ledgerH * 0.01,
                                            borderColor: '#FBC101',
                                            borderWidth: 1,
                                        }}>
                                            <ScrollView>
                                                {typeOptions.map((item, idx) =>
                                                    item.separator ? (
                                                        <SceneOfLedger
                                                            key={'sep-' + idx}
                                                            style={{
                                                                height: 1,
                                                                backgroundColor: '#fff2',
                                                                marginVertical: ledgerH * 0.008,
                                                            }}
                                                        />
                                                    ) : (
                                                        <OpacityPresAdmiral
                                                            key={item.label}
                                                            onPress={() => {
                                                                setType(item.label);
                                                                setTypeDropdown(false);
                                                            }}
                                                            style={{
                                                                paddingVertical: ledgerH * 0.012,
                                                                paddingHorizontal: ledgerW * 0.02,
                                                            }}
                                                        >
                                                            <PortTxtAdmiral style={{
                                                                color: '#fff',
                                                                fontSize: ledgerH * 0.019,
                                                                fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                                                            }}>{item.label}</PortTxtAdmiral>
                                                        </OpacityPresAdmiral>
                                                    )
                                                )}
                                            </ScrollView>
                                        </SceneOfLedger>
                                    )}
                                    <SceneOfLedger style={labelBoxStyle}>
                                        <PortTxtAdmiral style={labelTextStyle}>Status</PortTxtAdmiral>
                                    </SceneOfLedger>
                                    <OpacityPresAdmiral
                                        style={{ ...inputStyle, flexDirection: 'row', alignItems: 'center', marginBottom: ledgerH * 0.012 }}
                                        onPress={() => setStatusDropdown(!statusDropdown)}
                                        activeOpacity={0.8}
                                    >
                                        <PortTxtAdmiral style={{ color: '#fff', fontSize: ledgerH * 0.019, flex: 1, fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg }}>{status}</PortTxtAdmiral>
                                        <Image
                                            source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/bottomPort.png')}
                                            style={{ width: ledgerH * 0.022, height: ledgerH * 0.022, tintColor: '#FBC101' }}
                                            resizeMode="contain"
                                        />
                                    </OpacityPresAdmiral>
                                    {statusDropdown && (
                                        <SceneOfLedger style={{
                                            top: ledgerH * 0.28,
                                            width: ledgerW * 0.88,
                                            maxHeight: ledgerH * 0.18,
                                            alignSelf: 'center',
                                            backgroundColor: '#003679',
                                            borderRadius: ledgerH * 0.018,
                                            borderWidth: 1,
                                            borderColor: '#FBC101',
                                            position: 'absolute',
                                            zIndex: 10,
                                        }}>
                                            <ScrollView>
                                                {statusOptions.map(opt => (
                                                    <OpacityPresAdmiral
                                                        key={opt}
                                                        onPress={() => {
                                                            setStatus(opt);
                                                            setStatusDropdown(false);
                                                        }}
                                                        style={{
                                                            paddingVertical: ledgerH * 0.012,
                                                            paddingHorizontal: ledgerW * 0.02,
                                                        }}
                                                    >
                                                        <PortTxtAdmiral style={{
                                                            color: '#fff',
                                                            fontSize: ledgerH * 0.019,
                                                            fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsReg,
                                                        }}>{opt}</PortTxtAdmiral>
                                                    </OpacityPresAdmiral>
                                                ))}
                                            </ScrollView>
                                        </SceneOfLedger>
                                    )}
                                    <LabeledInput
                                        editable={tags.length < 4}
                                        value={tagInput}
                                        onChangeText={setTagInput}
                                        label="Tag"
                                        right={
                                            <OpacityPresAdmiral
                                                onPress={addTag}
                                                disabled={tags.length >= 4}
                                                style={{
                                                    alignItems: 'center',
                                                    backgroundColor: '#FBC101',
                                                    opacity: tags.length >= 4 ? 0.5 : 1,
                                                    borderRadius: ledgerH * 0.018,
                                                    width: ledgerH * 0.036,
                                                    height: ledgerH * 0.036,
                                                    justifyContent: 'center',
                                                    marginLeft: ledgerW * 0.02,
                                                }}
                                            >
                                                <Image
                                                    source={require('../PortwiseAdmiralsLedgerAssets/PortwiseAdmiralsLedgerImages/admiralPlusPort.png')}
                                                    style={{ width: ledgerH * 0.022, height: ledgerH * 0.022, tintColor: '#003679' }}
                                                    resizeMode="contain"
                                                />
                                            </OpacityPresAdmiral>
                                        }
                                    />
                                    {/* Tag List */}
                                    <SceneOfLedger style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: ledgerH * 0.012 }}>
                                        {tags.map(tag => (
                                            <SceneOfLedger
                                                key={tag}
                                                style={{
                                                    marginBottom: ledgerH * 0.008,
                                                    paddingVertical: ledgerH * 0.008,
                                                    borderRadius: ledgerH * 0.018,
                                                    flexDirection: 'row',
                                                    backgroundColor: 'rgba(75, 155, 255, 1)',
                                                    paddingHorizontal: ledgerW * 0.03,
                                                    marginRight: ledgerW * 0.02,
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <PortTxtAdmiral style={{
                                                    color: 'rgba(0, 38, 86, 1)',
                                                    fontSize: ledgerH * 0.017,
                                                    marginRight: ledgerW * 0.01,
                                                }}>{tag}</PortTxtAdmiral>
                                                <OpacityPresAdmiral onPress={() => removeTag(tag)}>
                                                    <PortTxtAdmiral style={{
                                                        color: 'rgba(0, 38, 86, 1)',
                                                        fontSize: ledgerH * 0.017,
                                                        fontWeight: '400',
                                                    }}>×</PortTxtAdmiral>
                                                </OpacityPresAdmiral>
                                            </SceneOfLedger>
                                        ))}
                                    </SceneOfLedger>
                                    <LabeledInput
                                        style={{ paddingVertical: ledgerH * 0.022 }}
                                        value={notes}
                                        multiline
                                        onChangeText={setNotes}
                                        label="Notes"
                                        placeholderTextColor="#B8C6E3"
                                    />
                                </SceneOfLedger>
                            )}
                            {step === 1 && (
                                <SceneOfLedger>
                                    <LabeledInput
                                        label="Length (LOA)"
                                        onChangeText={setLength}
                                        value={length}
                                        right={<PortTxtAdmiral style={{ color: '#FBC101', fontSize: ledgerH * 0.019, marginLeft: ledgerW * 0.02 }}>m</PortTxtAdmiral>}
                                    />
                                    <LabeledInput
                                        onChangeText={setBeam}
                                        value={beam}
                                        right={<PortTxtAdmiral style={{ color: '#FBC101', fontSize: ledgerH * 0.019, marginLeft: ledgerW * 0.02 }}>m</PortTxtAdmiral>}
                                        label="Beam (Width)"
                                    />
                                    <LabeledInput
                                        value={draft}
                                        right={<PortTxtAdmiral style={{ color: '#FBC101', fontSize: ledgerH * 0.019, marginLeft: ledgerW * 0.02 }}>m</PortTxtAdmiral>}
                                        onChangeText={setDraft}
                                        label="Draft (Depth)"
                                    />
                                </SceneOfLedger>
                            )}
                            {step === 2 && (
                                <SceneOfLedger>
                                    <LabeledInput
                                        label="Engine Model"
                                        onChangeText={setEngineModel}
                                        value={engineModel}
                                    />
                                    <LabeledInput
                                        right={<PortTxtAdmiral style={{ color: '#FBC101', fontSize: ledgerH * 0.019, marginLeft: ledgerW * 0.02 }}>kn</PortTxtAdmiral>}
                                        onChangeText={setCruiseSpeed}
                                        value={cruiseSpeed}
                                        label="Cruising Speed"
                                    />
                                    <LabeledInput
                                        label="Max Speed"
                                        right={<PortTxtAdmiral style={{ color: '#FBC101', fontSize: ledgerH * 0.019, marginLeft: ledgerW * 0.02 }}>kn</PortTxtAdmiral>}
                                        onChangeText={setMaxSpeed}
                                        value={maxSpeed}
                                    />
                                </SceneOfLedger>
                            )}
                            {step === 3 && (
                                <SceneOfLedger>
                                    <LabeledInput
                                        label="Number of Anchors"
                                        value={anchors}
                                        onChangeText={setAnchors}
                                    />
                                    <LabeledInput
                                        label="Chain Length"
                                        value={chainLength}
                                        onChangeText={setChainLength}
                                    />
                                </SceneOfLedger>
                            )}
                        </SceneOfLedger>

                        {/* Stepper Dots & Next/Save Button fixed at bottom */}
                        <SceneOfLedger style={{
                            width: '100%',
                            alignSelf: 'center',
                            bottom: ledgerH * 0.025,
                            paddingHorizontal: ledgerW * 0.025,
                            alignItems: 'center',
                            position: 'absolute',
                        }}>
                            <SceneOfLedger style={{
                                justifyContent: 'center',
                                marginBottom: ledgerH * 0.01,
                                alignItems: 'center',
                                flexDirection: 'row',
                                alignSelf: 'center',
                            }}>
                                {[0, 1, 2, 3].map(i => (
                                    <SceneOfLedger
                                        key={i}
                                        style={{
                                            backgroundColor: step === i ? '#FBC101' : '#fff2',
                                            height: ledgerH * 0.012,
                                            borderRadius: ledgerH * 0.006,
                                            marginHorizontal: ledgerW * 0.008,
                                            width: ledgerH * 0.012,
                                        }}
                                    />
                                ))}
                            </SceneOfLedger>
                            <OpacityPresAdmiral
                                style={{
                                    paddingVertical: ledgerH * 0.014,
                                    alignSelf: 'center',
                                    borderRadius: ledgerH * 0.03,
                                    width: '100%',
                                    alignItems: 'center',
                                    backgroundColor: isStepValid ? '#FBC101' : '#A3A3A3',
                                }}
                                onPress={() => {
                                    if (isStepValid) {
                                        if (step < 3) nextStep();
                                        else saveVessel();
                                    }
                                }}
                                disabled={!isStepValid}
                            >
                                <PortTxtAdmiral style={{
                                    fontFamily: wiseLedgerPortFontsAdmiral.portAdmiralPoppsM,
                                    color: isStepValid ? 'black' : '#fff',
                                    fontSize: ledgerH * 0.022,
                                }}>
                                    {step < 3 ? 'Next' : 'Save'}
                                </PortTxtAdmiral>
                            </OpacityPresAdmiral>
                        </SceneOfLedger>
                    </SceneOfLedger>
                </SceneOfLedger>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

export default AddPortVeselModal;