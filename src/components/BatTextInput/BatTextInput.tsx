import React, { useState } from 'react';
import { TextInput } from 'react-native';

import { styles } from './BatTextInputStyles';

interface BatTextInputProps {
    pass: string,
    handlePasswordLength(passwordLength: string): void
}

export function BatTextInput(props: BatTextInputProps) {
    return (
        <>
            <TextInput placeholder='password length' style={styles.inputer} onChangeText={ (lengthPassword) => props.handlePasswordLength(lengthPassword) }
                editable={true} keyboardType='numeric'/>
            <TextInput placeholder='pass' style={styles.inputer} value={ props.pass }
                editable={false} selectTextOnFocus={false} />
        </>
    );
}