import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// WhatsApp-inspired colors
const WHATSAPP_GREEN = '#25D366';
const WHATSAPP_DARK_GREEN = '#128C7E';
const WHATSAPP_BACKGROUND = '#F0F2F5';
const WHATSAPP_HEADER_BG = '#128C7E';
const WHATSAPP_WHITE = '#FFFFFF';
const WHATSAPP_LIGHT_GREEN = '#DCF8C6';
const TEXT_PRIMARY = '#111B21';
const TEXT_SECONDARY = '#667781';
const BORDER_COLOR = '#E9EDEF';

interface Message {
  id: number;
  text: string;
  time: string;
  isSent: boolean;
}

export default function ChatScreen() {
  const params = useLocalSearchParams();
  const chatName = (params.name as string) || 'Chat';
  const chatId = (params.id as string) || '1';
  
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hey! How are you?', time: '10:30 AM', isSent: false },
    { id: 2, text: "I'm doing great, thanks for asking!", time: '10:32 AM', isSent: true },
    { id: 3, text: 'That\'s awesome! Want to grab coffee later?', time: '10:33 AM', isSent: false },
    { id: 4, text: 'Sure, sounds good!', time: '10:35 AM', isSent: true },
  ]);
  
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: message.trim(),
      time: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      isSent: true,
    };

    setMessages([...messages, newMessage]);
    setMessage('');
    
    // Auto-scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={WHATSAPP_WHITE} />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <View style={styles.headerAvatar}>
              <ThemedText style={styles.headerAvatarText}>
                {getInitials(chatName)}
              </ThemedText>
            </View>
            <View style={styles.headerInfo}>
              <ThemedText style={styles.headerName}>{chatName}</ThemedText>
              <ThemedText style={styles.headerStatus}>online</ThemedText>
            </View>
          </View>
          
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="videocam-outline" size={24} color={WHATSAPP_WHITE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="call-outline" size={24} color={WHATSAPP_WHITE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="ellipsis-vertical" size={24} color={WHATSAPP_WHITE} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageWrapper,
                msg.isSent ? styles.messageWrapperSent : styles.messageWrapperReceived,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  msg.isSent ? styles.messageBubbleSent : styles.messageBubbleReceived,
                ]}
              >
                <ThemedText style={styles.messageText}>{msg.text}</ThemedText>
                <View style={styles.messageFooter}>
                  <ThemedText style={styles.messageTime}>{msg.time}</ThemedText>
                  {msg.isSent && (
                    <Ionicons
                      name="checkmark-done"
                      size={16}
                      color={msg.isSent ? WHATSAPP_DARK_GREEN : TEXT_SECONDARY}
                      style={styles.messageCheck}
                    />
                  )}
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.inputIcon}>
            <Ionicons name="happy-outline" size={24} color={TEXT_SECONDARY} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inputIcon}>
            <Ionicons name="attach-outline" size={24} color={TEXT_SECONDARY} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message"
            placeholderTextColor={TEXT_SECONDARY}
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={1000}
          />
          {message.trim() ? (
            <TouchableOpacity
              style={styles.sendButton}
              onPress={handleSend}
              activeOpacity={0.7}
            >
              <Ionicons name="send" size={20} color={WHATSAPP_WHITE} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.inputIcon}>
              <Ionicons name="mic-outline" size={24} color={TEXT_SECONDARY} />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHATSAPP_BACKGROUND,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WHATSAPP_HEADER_BG,
    paddingHorizontal: 8,
    paddingVertical: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
    marginRight: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: WHATSAPP_WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerAvatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: WHATSAPP_HEADER_BG,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '600',
    color: WHATSAPP_WHITE,
    marginBottom: 2,
  },
  headerStatus: {
    fontSize: 13,
    color: WHATSAPP_WHITE,
    opacity: 0.8,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIcon: {
    padding: 8,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  messageWrapper: {
    marginBottom: 8,
    maxWidth: '75%',
  },
  messageWrapperSent: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  messageWrapperReceived: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  messageBubble: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  messageBubbleSent: {
    backgroundColor: WHATSAPP_LIGHT_GREEN,
    borderTopRightRadius: 2,
  },
  messageBubbleReceived: {
    backgroundColor: WHATSAPP_WHITE,
    borderTopLeftRadius: 2,
  },
  messageText: {
    fontSize: 15,
    color: TEXT_PRIMARY,
    lineHeight: 20,
    marginBottom: 4,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  messageTime: {
    fontSize: 11,
    color: TEXT_SECONDARY,
  },
  messageCheck: {
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: WHATSAPP_WHITE,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: BORDER_COLOR,
  },
  inputIcon: {
    padding: 8,
    marginHorizontal: 4,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    backgroundColor: WHATSAPP_BACKGROUND,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 15,
    color: TEXT_PRIMARY,
    marginHorizontal: 4,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: WHATSAPP_GREEN,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
});

