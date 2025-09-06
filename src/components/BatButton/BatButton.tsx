import React, { useState } from 'react';
import {  Pressable, Text, TextInput } from 'react-native';

import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [ pass, setPass ] = useState('');
    const [ passwordLength, setLengthPassword] = useState('8');

    function handlePasswordLength(passwordLength: string){
        setLengthPassword(passwordLength);
    }

    function handleGeneratePasswordButton(){
        const generatedToken = generatePass(parseInt(passwordLength));

        setPass(generatedToken);
    }

    async function handleCopyButton(): Promise<null>{
        await Clipboard.setStringAsync(pass);

        return null;
    }

  return (
    <>
        <BatTextInput pass={pass} handlePasswordLength={ (passLength) => handlePasswordLength(passLength) } />

        <Pressable style={ styles.button } onPress={ handleGeneratePasswordButton }>
            <Text style={ styles.text }>GENERATE</Text>
        </Pressable>

        <Pressable style={ styles.button } onPress={ handleCopyButton }>
            <Text style={ styles.text }>⚡ COPY</Text>
        </Pressable>
    </>
  );
}