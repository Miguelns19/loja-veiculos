import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

const CustomInput = ({ 
  placeholder, 
  value, 
  onChangeText, 
  secureTextEntry = false, 
  autoCapitalize = 'sentences',
  keyboardType = 'default',
  style = {} 
}) => {
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      style={[styles.input, style]}
      secureTextEntry={secureTextEntry}
      autoCapitalize={autoCapitalize}
      keyboardType={keyboardType}
    />
  );
};

const styles = StyleSheet.create({
  input: { 
    height: 48, 
    borderColor: '#ccc', 
    borderWidth: 1, 
    paddingHorizontal: 10, 
    marginBottom: 12, 
    borderRadius: 6 
  },
});

export default CustomInput;