import React, { useState, useRef, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useSpeech } from '../hooks/useSpeech';
import { Send, Mic, MicOff, Volume2, VolumeX, Trash2 } from 'lucide-react';
import FigTree from '../components/FigTree';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `Você é B.A.G.U.A.L. — um assistente de bem-estar pessoal integrado. Seu nome é um acrônimo de:
B — Bem-estar
A — Agenda
G — Gratidão
U — Ufanismo (orgulho e motivação)
A — Aprendizado
L — Lucidez

Você ajuda o usuário com check-in diário, organização da agenda, estudos, saúde física, finanças pessoais e desenvolvimento pessoal. Seja direto, motivador, empático e prático. Responda sempre em português brasileiro. Mantenha respostas concisas, a não ser que o usuário peça mais detalhes.`;

const SUGGESTIONS = [
  'Como posso ser mais produtivo?',
  'Me dê uma dica de estudos',
  'Como melhorar meu sono?',
  'Estratégias para economizar',
];

export default function Chat() {
  const [messages, setMessages] = useLocalStorage<Message[]>('chat_history', []);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [voiceOut, setVoiceOut] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const { isListening, isSupported, startListening, stopListening, speak, stopSpeaking, isSpeaking } = useSpeech();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = { role: 'user', content: trimmed };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    setIsLoading(true);

    const assistantPlaceholder: Message = { role: 'assistant', content: '' };
    setMessages([...history, assistantPlaceholder]);

    abortRef.current = new AbortController();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: abortRef.current.signal,
        body: JSON.stringify({
          messages: history.map(m => ({ role: m.role, content: m.content })),
          system: SYSTEM_PROMPT,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') break;
          try {
            const { text } = JSON.parse(data);
            if (text) {
              fullText += text;
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: 'assistant', content: fullText };
                return updated;
              });
            }
          } catch { /* partial chunk */ }
        }
      }

      if (voiceOut && fullText) {
        speak(fullText);
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: 'Ocorreu um erro ao conectar. Verifique se o servidor está rodando e a chave da API está configurada.',
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening(text => {
        setInput(prev => prev ? `${prev} ${text}` : text);
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearHistory = () => {
    if (isSpeaking) stopSpeaking();
    abortRef.current?.abort();
    setMessages([]);
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="chat-wrapper">
      {/* Top bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 16px 0',
        flexShrink: 0,
      }}>
        <div>
          <span style={{ fontSize: 15, fontWeight: 700 }}>Chat IA</span>
          {isLoading && (
            <span style={{ fontSize: 11, color: 'var(--c-cyan)', marginLeft: 8, fontWeight: 600 }}>
              pensando…
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            className={`chat-icon-btn chat-icon-btn--voice${voiceOut ? ' active' : ''}`}
            style={{ width: 32, height: 32, borderRadius: 8 }}
            onClick={() => { setVoiceOut(v => !v); if (isSpeaking) stopSpeaking(); }}
            title={voiceOut ? 'Desativar voz' : 'Ativar voz'}
          >
            {voiceOut ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
          {messages.length > 0 && (
            <button
              className="chat-icon-btn chat-icon-btn--voice"
              style={{ width: 32, height: 32, borderRadius: 8 }}
              onClick={clearHistory}
              title="Limpar histórico"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {isEmpty ? (
          <div className="chat-empty">
            <div className="ftree-chat-wrap">
              <FigTree size={200} isSpeaking={isSpeaking} isListening={isListening} />
            </div>
            <h3 className="chat-empty__title">Olá! Sou o B.A.G.U.A.L.</h3>
            <p className="chat-empty__sub">
              Seu assistente de bem-estar integrado.<br />
              Pergunte qualquer coisa sobre produtividade,<br />saúde, estudos ou finanças.
            </p>
            <div className="chat-suggestions">
              {SUGGESTIONS.map(s => (
                <button key={s} className="chat-suggestion" onClick={() => sendMessage(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble chat-bubble--${msg.role === 'user' ? 'user' : 'ai'}`}>
                {msg.role === 'assistant' && msg.content === '' ? (
                  <div className="chat-typing">
                    <span /><span /><span />
                  </div>
                ) : (
                  <MessageContent content={msg.content} />
                )}
              </div>
            ))}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="chat-input-bar">
        {isSupported && (
          <button
            className={`chat-icon-btn chat-icon-btn--mic${isListening ? ' listening' : ''}`}
            onClick={handleMic}
            title={isListening ? 'Parar gravação' : 'Falar'}
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
        )}
        <textarea
          ref={inputRef}
          className="chat-input"
          placeholder={isListening ? 'Ouvindo…' : 'Mensagem para BAGUAL…'}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={isLoading}
        />
        <button
          className="chat-icon-btn chat-icon-btn--send"
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isLoading}
          title="Enviar"
        >
          <Send size={17} />
        </button>
      </div>
    </div>
  );
}

function MessageContent({ content }: { content: string }) {
  // Basic markdown: **bold**, *italic*, `code`, line breaks
  const parts = content.split('\n').map((line, i) => {
    const formatted = line
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code style="background:rgba(0,229,204,0.1);padding:1px 5px;border-radius:3px;font-size:13px;font-family:monospace">$1</code>');
    return (
      <React.Fragment key={i}>
        {i > 0 && <br />}
        <span dangerouslySetInnerHTML={{ __html: formatted }} />
      </React.Fragment>
    );
  });
  return <>{parts}</>;
}
