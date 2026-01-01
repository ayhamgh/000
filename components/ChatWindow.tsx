
import React, { useState, useRef, useEffect } from 'react';
import { ChatGroup, Message, MessageType } from '../types';
import { 
  ArrowRight, Send, Image as ImageIcon, Video, BellOff, Bell, Search, 
  X, Paperclip, File, Download, MapPin
} from 'lucide-react';

interface ChatWindowProps {
  group: ChatGroup;
  messages: Message[];
  onBack: () => void;
  onSend: (text: string, options?: { type?: MessageType, url?: string, fileName?: string, location?: any }) => void;
  onToggleMute: (id: string) => void;
  currentUserId: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ group, messages, onBack, onSend, onToggleMute, currentUserId }) => {
  const [inputText, setInputText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim()) {
      onSend(inputText);
      setInputText('');
    }
  };

  const filteredMessages = messages.filter(m => 
    m.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white absolute inset-0 z-20">
      <div className="bg-white p-4 flex flex-col shadow-md border-b z-30 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 bg-slate-50 rounded-full transition">
              <ArrowRight className="w-6 h-6 text-black" />
            </button>
            <div className={`w-11 h-11 bg-black text-arkanGold flex items-center justify-center font-black border-2 border-arkanGold ${group.type === 'PRIVATE' ? 'rounded-full' : 'rounded-2xl rotate-45'}`}>
              <span className={group.type === 'PRIVATE' ? '' : '-rotate-45'}>{group.name[0]}</span>
            </div>
            <div>
              <h3 className="font-black text-black text-sm leading-none">{group.name}</h3>
              <p className="text-[8px] text-green-600 font-black uppercase mt-1 tracking-widest">Secure Line</p>
            </div>
          </div>
          <div className="flex gap-1">
            <button onClick={() => setShowSearch(!showSearch)} className="p-2 text-black/20 hover:text-black">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-black/20">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
        {showSearch && (
          <input autoFocus placeholder="بحث في الرسائل..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} className="mt-3 bg-slate-50 p-3 rounded-xl text-xs font-black border border-black/5 outline-none" />
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50">
        {filteredMessages.map(msg => (
          <div key={msg.id} className={`flex ${msg.senderId === currentUserId ? 'justify-start' : 'justify-end'}`}>
            <div className={`p-4 rounded-[2.2rem] max-w-[85%] shadow-sm ${msg.senderId === currentUserId ? 'bg-black text-white rounded-tr-none border-l-4 border-arkanGold' : 'bg-white text-black border border-black/5 rounded-tl-none'}`}>
              <p className={`text-[9px] font-black mb-1 tracking-widest uppercase ${msg.senderId === currentUserId ? 'text-arkanGold' : 'text-black/40'}`}>{msg.senderName}</p>
              <p className="text-sm font-black leading-relaxed">{msg.text}</p>
              <p className="text-[7px] font-black mt-2 opacity-30 text-left">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t flex gap-3 shadow-xl">
        <div className="flex-1 bg-slate-100 rounded-[2rem] flex items-center px-4 border border-black/5">
          <input value={inputText} onChange={e=>setInputText(e.target.value)} placeholder="اكتب رسالة مشفرة..." className="w-full bg-transparent py-3 outline-none font-black text-black text-xs" onKeyDown={e=>e.key==='Enter' && handleSend()} />
          <div className="flex gap-2">
            <Paperclip className="w-4 h-4 text-black/20" />
            <ImageIcon className="w-4 h-4 text-black/20" />
          </div>
        </div>
        <button onClick={handleSend} className="bg-black text-arkanGold p-3.5 rounded-2xl border-b-2 border-arkanGold shadow-lg active:scale-95 transition-all">
          <Send className="rotate-180 w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
