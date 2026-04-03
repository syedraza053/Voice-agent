import React, { useState, useEffect, useRef } from 'react';
import { sendChatMessage, checkServerHealth } from '../services/api';
import './VoiceAgent.css';

const VoiceAgent = () => {
  // State management
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState('');
  const [browserSupported, setBrowserSupported] = useState(true);
  const [serverOnline, setServerOnline] = useState(true);
  const [aiServiceOnline, setAiServiceOnline] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [processingStatus, setProcessingStatus] = useState(''); // 'listening' | 'thinking' | 'speaking' | ''
  
  // Refs for speech recognition and synthesis
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);
  const sessionIdRef = useRef(`session_${Date.now()}`);
  const finalTranscriptRef = useRef(''); // Store accumulated final transcript
  
  /**
   * Initialize Speech Recognition on component mount
   */
  useEffect(() => {
    // Check browser support for Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setBrowserSupported(false);
      setError('Speech Recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return;
    }
    
    // Initialize Speech Recognition
    const recognition = new SpeechRecognition();
    recognition.continuous = true; // Keep listening until stopped
    recognition.interimResults = true; // Get results while speaking
    recognition.lang = 'en-US'; // Set language
    
    // Event: When speech is recognized
    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';
      
      // Process all results
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPiece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptPiece + ' ';
        } else {
          interimTranscript += transcriptPiece;
        }
      }
      
      // Update final transcript if we have final results
      if (finalTranscript) {
        finalTranscriptRef.current += finalTranscript;
      }
      
      // Display: final transcript + current interim (without duplicating interim)
      setTranscript(finalTranscriptRef.current + interimTranscript);
    };
    
    // Event: When recognition ends
    recognition.onend = () => {
      setIsListening(false);
    };
    
    // Event: On error
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setError(`Speech recognition error: ${event.error}`);
      setIsListening(false);
    };
    
    recognitionRef.current = recognition;
    
    // Check server health on mount
    checkServerHealth().then(healthStatus => {
      setServerOnline(healthStatus.isHealthy);
      setAiServiceOnline(healthStatus.aiServiceHealthy);
      
      if (!healthStatus.isHealthy) {
        setError('Backend server is not running. Please start the server.');
      } else if (!healthStatus.aiServiceHealthy) {
        setError('AI service is not configured. Please add your OpenAI API key to the server .env file.');
      }
    }).catch(() => {
      setServerOnline(false);
      setAiServiceOnline(false);
      setError('Cannot connect to backend server.');
    });
    
    // Cleanup on unmount
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current.speaking) {
        synthRef.current.cancel();
      }
    };
  }, []);
  
  /**
   * Toggle voice recording on/off
   */
  const toggleListening = () => {
    if (!browserSupported) {
      return;
    }
    
    if (isListening) {
      // Stop listening
      recognitionRef.current.stop();
      setIsListening(false);
      setProcessingStatus('');
      
      // Process the transcript if there's content
      const finalText = finalTranscriptRef.current.trim();
      if (finalText) {
        handleSendMessage(finalText);
      }
    } else {
      // Stop any ongoing speech before starting to listen
      if (synthRef.current.speaking) {
        synthRef.current.cancel();
        setIsSpeaking(false);
      }
      
      // Start listening - reset transcripts
      setError('');
      setTranscript('');
      finalTranscriptRef.current = ''; // Reset accumulated transcript
      recognitionRef.current.start();
      setIsListening(true);
      setProcessingStatus('listening');
    }
  };
  
  /**
   * Send message to AI and process response
   */
  const handleSendMessage = async (message) => {
    setIsProcessing(true);
    setProcessingStatus('thinking');
    setError('');
    
    try {
      // Add user message to conversation history
      const userMessage = {
        role: 'user',
        content: message,
        timestamp: new Date().toISOString()
      };
      setConversationHistory(prev => [...prev, userMessage]);
      
      console.log('📤 Sending message to AI:', message);
      
      // Send to backend with AI integration
      const data = await sendChatMessage(message, sessionIdRef.current);
      
      if (data.success) {
        console.log('📥 Received AI response:', data.response);
        
        setResponse(data.response);
        
        // Add assistant response to conversation history
        const assistantMessage = {
          role: 'assistant',
          content: data.response,
          timestamp: data.timestamp
        };
        setConversationHistory(prev => [...prev, assistantMessage]);
        
        // Log AI metadata if available
        if (data.metadata) {
          console.log(`🤖 AI Model: ${data.metadata.model}, Tokens: ${data.metadata.tokensUsed}`);
        }
        
        // Speak the response if auto-speak is enabled
        if (autoSpeak) {
          setProcessingStatus('speaking');
          speakResponse(data.response);
        } else {
          setProcessingStatus('');
        }
      } else {
        throw new Error(data.error || 'Failed to get AI response');
      }
    } catch (err) {
      console.error('❌ Error:', err);
      
      // User-friendly error messages
      let errorMessage = 'Failed to get AI response. ';
      
      if (err.message.includes('AI service is not properly configured')) {
        errorMessage = 'AI service is not configured. Please add your OpenAI API key to the server.';
        setAiServiceOnline(false);
      } else if (err.message.includes('rate limit')) {
        errorMessage = 'Rate limit exceeded. Please wait a moment and try again.';
      } else {
        errorMessage += err.message;
      }
      
      setError(errorMessage);
      setProcessingStatus('');
    } finally {
      setIsProcessing(false);
    }
  };
  
  /**
   * Use Speech Synthesis to speak the response
   */
  const speakResponse = (text) => {
    // Cancel any ongoing speech
    synthRef.current.cancel();
    setIsSpeaking(true);
    
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0; // Speed
    utterance.pitch = 1.0; // Pitch
    utterance.volume = 1.0; // Volume
    
    // Event listeners
    utterance.onend = () => {
      setIsSpeaking(false);
      setProcessingStatus('');
    };
    
    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsSpeaking(false);
      setProcessingStatus('');
    };
    
    // Speak
    synthRef.current.speak(utterance);
  };
  
  /**
   * Clear conversation
   */
  const handleClearConversation = () => {
    setConversationHistory([]);
    setTranscript('');
    setResponse('');
    setError('');
    sessionIdRef.current = `session_${Date.now()}`;
  };
  
  /**
   * Stop speech synthesis
   */
  const handleStopSpeaking = () => {
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }
  };
  
  return (
    <div className="voice-agent-container">
      <div className="voice-agent-card">
        {/* Header */}
        <header className="header">
          <h1>🎙️ Voice Agent</h1>
          <p className="subtitle">Speak naturally and get AI-powered responses</p>
          <div className="status-indicators">
            <span className={`status-badge ${serverOnline ? 'online' : 'offline'}`}>
              {serverOnline ? '🟢 Server Online' : '🔴 Server Offline'}
            </span>
            <span className={`status-badge ${aiServiceOnline ? 'online' : 'offline'}`}>
              {aiServiceOnline ? '🟢 AI Ready' : '🔴 AI Not Configured'}
            </span>
            <span className={`status-badge ${browserSupported ? 'online' : 'offline'}`}>
              {browserSupported ? '🟢 Browser Supported' : '🔴 Browser Not Supported'}
            </span>
          </div>
        </header>
        
        {/* Error Display */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}
        
        {/* Recording Button */}
        <div className="recording-section">
          <button
            className={`record-button ${isListening ? 'recording' : ''} ${isProcessing ? 'processing' : ''}`}
            onClick={toggleListening}
            disabled={!browserSupported || !serverOnline || isProcessing}
            title={isProcessing ? 'Processing your request...' : isListening ? 'Click to stop recording' : 'Click to start recording'}
          >
            {isListening ? (
              <>
                <span className="pulse"></span>
                <span className="mic-icon">🎤</span>
                <span className="button-text">Stop Recording</span>
              </>
            ) : isProcessing ? (
              <>
                <span className="spinner"></span>
                <span className="button-text">Processing...</span>
              </>
            ) : (
              <>
                <span className="mic-icon">🎤</span>
                <span className="button-text">Start Recording</span>
              </>
            )}
          </button>
          
          {/* Dynamic status indicators */}
          {processingStatus === 'listening' && (
            <p className="listening-indicator">
              🔴 Listening... Speak now
            </p>
          )}
          
          {processingStatus === 'thinking' && (
            <p className="processing-indicator">
              🤔 Thinking... Getting AI response
            </p>
          )}
          
          {processingStatus === 'speaking' && (
            <p className="speaking-indicator">
              🔊 Speaking... {isSpeaking ? 'Playing response' : ''}
            </p>
          )}
        </div>
        
        {/* Transcript Display */}
        <div className="transcript-section">
          <h3>📝 Your Speech:</h3>
          <div className="transcript-box">
            {transcript || <span className="placeholder">Your transcribed speech will appear here...</span>}
          </div>
        </div>
        
        {/* Response Display */}
        <div className="response-section">
          <div className="response-header">
            <h3>🤖 AI Response:</h3>
            {response && (
              <div className="response-controls">
                <button
                  className="control-button"
                  onClick={() => speakResponse(response)}
                  title="Speak response"
                >
                  🔊
                </button>
                <button
                  className="control-button"
                  onClick={handleStopSpeaking}
                  title="Stop speaking"
                >
                  🔇
                </button>
              </div>
            )}
          </div>
          <div className="response-box">
            {response || <span className="placeholder">AI response will appear here...</span>}
          </div>
        </div>
        
        {/* Conversation History */}
        {conversationHistory.length > 0 && (
          <div className="history-section">
            <div className="history-header">
              <h3>💬 Conversation History:</h3>
              <button className="clear-button" onClick={handleClearConversation}>
                Clear
              </button>
            </div>
            <div className="history-box">
              {conversationHistory.map((msg, index) => (
                <div key={index} className={`message ${msg.role}`}>
                  <span className="role-label">
                    {msg.role === 'user' ? '👤 You:' : '🤖 AI:'}
                  </span>
                  <span className="message-content">{msg.content}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Settings */}
        <div className="settings-section">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={autoSpeak}
              onChange={(e) => setAutoSpeak(e.target.checked)}
            />
            <span>Auto-speak responses</span>
          </label>
        </div>
        
        {/* Footer */}
        <footer className="footer">
          <p>💡 Tip: Click "Start Recording", speak your message, then click "Stop Recording"</p>
        </footer>
      </div>
    </div>
  );
};

export default VoiceAgent;
