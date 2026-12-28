import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSettings } from '../context/SettingsContext';

const MAIN_COLOR = '#2E7D6B';

export default function ContactScreen() {
  const { isDark } = useSettings();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [successText, setSuccessText] = useState('');

  const handleSend = () => {
    const cleanPhone = phone.trim();
    if (!name.trim() || !cleanPhone || !message.trim()) {
      setSuccessText('');
      setErrorText('Please fill in your name, phone number, and message.');
      return;
    }
    if (!/^0\d{8,9}$/.test(cleanPhone)) {
      setSuccessText('');
      setErrorText('Phone number must start with 0 and have 9 to 10 digits.');
      return;
    }
    setErrorText('');
    setName('');
    setPhone('');
    setMessage('');
    setSuccessText('Thank you! We will contact you soon.');
  };

  return (
    <ScrollView
      style={[styles.container, isDark && { backgroundColor: '#121816' }]}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Contact Us</Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Phone</Text>
        <Pressable onPress={() => Linking.openURL('tel:0974581205')}>
          <Text style={styles.linkText}>0974581205 (Tap to call)</Text>
        </Pressable>

        <Text style={styles.label}>Telegram</Text>
        <Text style={styles.valueText}>@Cheansoraneth</Text>

        <Text style={styles.label}>Address</Text>
        <Text style={styles.valueText}>
          Street 271, Toul Kork, Phnom Penh, Cambodia
        </Text>

        <Text style={styles.label}>Opening Hours</Text>
        <Text style={styles.valueText}>Daily: 8:30 AM – 8:30 PM</Text>

        <Pressable
          style={styles.mapButton}
          onPress={() =>
            Linking.openURL('https://maps.google.com/?q=Phnom+Penh+Cambodia')
          }
        >
          <Text style={styles.mapButtonText}>Open in Google Maps</Text>
        </Pressable>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Send Us a Message</Text>

        <Text style={styles.inputLabel}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.inputLabel}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="Your phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.inputLabel}>Message</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="How can we help your skin?"
          multiline
          numberOfLines={3}
          value={message}
          onChangeText={setMessage}
        />

        {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
        {successText ? <Text style={styles.successText}>{successText}</Text> : null}

        <Pressable style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send Message</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: MAIN_COLOR,
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#F7FBF9',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#DCEAE4',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: MAIN_COLOR,
    textTransform: 'uppercase',
    marginTop: 8,
  },
  valueText: {
    fontSize: 15,
    color: '#1F2D29',
    marginTop: 2,
  },
  linkText: {
    fontSize: 15,
    color: MAIN_COLOR,
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: 2,
  },
  mapButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  mapButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2D29',
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5E58',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD8D3',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 12,
    backgroundColor: '#FAFCFB',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#C62828',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  successText: {
    color: MAIN_COLOR,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
  },
  sendButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
