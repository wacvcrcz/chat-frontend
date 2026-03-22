import { useState } from 'react';

const ChatDashboard = ({ onNavigate, onLogout, isDarkMode, onToggleDarkMode }) => {
  const [activeRoom, setActiveRoom] = useState(null);
  const [rooms] = useState([
    {
      id: 1,
      type: 'private',
      name: 'Elena Rodriguez',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATeUQQRSyZd1KeJebKrVaLrHSHq9ZOcxMK8K1EmfI_4jSTPubfmW0eZAvg4TIKbs8ky5WehcPPThJNhzTAZKbXGZTVJtPkZTGLKMM4hmu4I58NyBP99WpM-DpA1lhxa6QRWnmXvSF-N7eb_Mr0sEfIir10zIkI0qn7-QJkK0SsikITWnzarzJ1LvSHix0kXjyeK9EVy1DBnwYnGOsiHB5Bvl3L8zjWeRFHiUfGl7V2Kq25r8vU3_6K3FjUUKl_Roe-0_YIqAA-lp4',
      status: 'online',
      lastMessage: 'The prototype looks amazing!',
      time: '12:45 PM',
      unread: 3
    },
    {
      id: 2,
      type: 'group',
      name: 'Design System Squad',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw_s8EVHsdZihBCUKsZB08Po1wxVVXV64iei8sUFjnozG3ABoWrWu-olhzlNC-s7Nr3KaguDJ46Hpv_y34r8MZIdfQtvrIPPPd1OlAvjWFQTfK_inseU4JIENQTju1KCZ4MNLBHi1Zn-5V08nM_u8lJ3r9nYqAQBtig9aqLfJ9MmrzXjJ9Y5x5rCnvTCSwidKfsuAwS5L8zELV3T8mssHqVNSXheypcWTF5MLnOAX-Tgkvsiotp_2OKrznuR_nqtx_wc6dtPkZnA4',
      status: 'group',
      lastMessage: 'Julian: Let\'s use the deep teal...',
      time: 'Yesterday',
      unread: 0
    },
    {
      id: 3,
      type: 'private',
      name: 'Marcus Thorne',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO6d4rIzyOBu8aAfpsx3c7Ra95cb_k4Q7616HmukO_BHXaWO1oyBW2c-vKwqrsB9ILxLQVfVbFNoO3LcJQ65wes2dLTRe12oujmrdbJZpmfhDwFzXCzNI_SJZprlqwHAkKCAOaZPCd0_s-sWmIhfzONyN1nhaFW7rRC-PxVMdl5nr61s8-z1xaF6a1vZBMPNxmcT_fPkPei4-wlEkemyrm7XJCHr1WzJo4LDs38M13vHmfZtLk3RJbvB3Zn1K6u69_2LhhnRk4ubk',
      status: 'offline',
      lastMessage: 'Can we sync at 4pm?',
      time: 'Mon',
      unread: 0
    }
  ]);

  const [messages] = useState([
    { id: 1, type: 'received', text: 'Hey! I just finished reviewing the editorial layout for the new dashboard. It feels much lighter than the previous version.', time: '12:30 PM' },
    { id: 2, type: 'sent', text: 'That\'s great news! I was worried about the weight of the sidebar. Did you manage to implement the "No-Line" philosophy for the chat bubbles?', time: '12:32 PM' },
    { id: 3, type: 'received', text: 'Here is the temporary access key for the staging server. Please note this message is set to self-destruct.', time: '12:35 PM', ephemeral: true }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // Send message logic here
      setNewMessage('');
    }
  };

  const selectedRoom = rooms.find(r => r.id === activeRoom) || rooms[0];

  return (
    <div className="h-screen w-full bg-surface dark:bg-[#0b1120] flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="h-[60px] bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl text-on-surface dark:text-white font-headline font-semibold text-lg tracking-tight border-b border-slate-200 dark:border-slate-800 flex justify-between items-center w-full px-6 py-3 z-40">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold text-primary tracking-tighter">Atelier Chat</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-6 text-sm">
            <a className="text-primary font-bold cursor-pointer">Messages</a>
            <a className="text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white transition-colors cursor-pointer">Groups</a>
            <a className="text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white transition-colors cursor-pointer">Contacts</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm dark:text-slate-600">search</span>
            <input
              className="bg-surface-container-high dark:bg-surface-900 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 dark:focus:ring-primary/30 outline-none w-64 text-on-surface dark:text-white placeholder:text-outline/50 dark:placeholder:text-slate-600"
              placeholder="Search Workspace..."
              type="text"
            />
          </div>
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors text-on-surface-variant dark:text-slate-400"
          >
            <span className="material-symbols-outlined">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className="h-8 w-8 rounded-full overflow-hidden border-2 border-primary cursor-pointer"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn4x3WCniBGt18V9q2xHaDKl1uv9w0NUY4h_THZJTwbrnc9tcW6cttmNhjPo3fPDbhVMvMHikOX9lti5yFd2sNaQU5pWKxoS3i6FL4ueFIqSopuGexLtP6ic1tshR0TUaOuanCw_ib4bZKvnez4qmZaJt8D21eklKx16fhSA9iwz0ENPJJm4Wczl9YoUadlDwBvgfIn0xVjzAF6BVAUjjtoC7_Hudka0vBsH_rr6r7WV68s2_tsKcBKH3tVQOvsFje1aQeUynkj0M"
              alt="User Profile"
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-60px)] overflow-hidden">
        {/* Side Navigation Bar */}
        <aside className="w-80 hidden md:flex flex-col bg-slate-100 dark:bg-[#0b1120] border-r border-slate-200 dark:border-slate-800 pt-4">
          <div className="flex flex-col h-full p-4 gap-2">
            <div className="px-2 py-4">
              <h2 className="text-lg font-bold text-on-surface dark:text-white mb-1">Workspace</h2>
              <p className="text-xs text-on-surface-variant dark:text-slate-500">Active Now</p>
            </div>

            <div className="flex gap-2 mb-4 p-1 bg-surface-container-low dark:bg-surface-800/50 rounded-xl">
              <button className="flex-1 py-1.5 text-xs font-bold rounded-lg bg-surface dark:bg-surface-900 text-primary shadow-sm cursor-pointer">All</button>
              <button className="flex-1 py-1.5 text-xs font-medium text-on-surface-variant dark:text-slate-500 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">Groups</button>
              <button className="flex-1 py-1.5 text-xs font-medium text-on-surface-variant dark:text-slate-500 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">Private</button>
            </div>

            <nav className="space-y-1 overflow-y-auto no-scrollbar flex-1">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  className={`p-3 flex items-center gap-3 cursor-pointer rounded-xl transition-all ${
                    activeRoom === room.id
                      ? 'bg-surface dark:bg-surface-900 shadow-lg shadow-black/20'
                      : 'hover:bg-slate-200/50 dark:hover:bg-white/5'
                  } ${room.status === 'offline' ? 'opacity-80' : ''}`}
                >
                  <div className="relative">
                    <img
                      src={room.avatar}
                      alt={room.name}
                      className={`w-12 h-12 rounded-full object-cover ${room.type === 'group' ? 'rounded-xl' : ''}`}
                    />
                    {room.status === 'online' && (
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-[#0b1120]"></span>
                    )}
                    {room.status === 'offline' && (
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-slate-400 rounded-full border-2 border-white dark:border-[#0b1120]"></span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold truncate text-on-surface dark:text-white">{room.name}</h4>
                      <span className="text-[10px] text-on-surface-variant dark:text-slate-500">{room.time}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant dark:text-slate-500 truncate">{room.lastMessage}</p>
                  </div>
                  {room.unread > 0 && (
                    <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{room.unread}</span>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
              <button className="w-full bg-primary dark:bg-primary-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 dark:hover:bg-primary/500 transition-all">
                <span className="material-symbols-outlined text-sm">edit</span>
                New Message
              </button>
              <div className="flex flex-col mt-4 gap-1">
                <button
                  onClick={onLogout}
                  className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-slate-500 hover:text-on-surface dark:hover:text-white rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all"
                >
                  <span className="material-symbols-outlined">logout</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Chat Window */}
        <main className="flex-1 bg-surface dark:bg-surface flex flex-col relative">
          {/* Chat Header */}
          <header className="h-20 bg-surface/80 dark:bg-surface/80 backdrop-blur-md flex items-center justify-between px-8 z-30 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={selectedRoom.avatar}
                  alt={selectedRoom.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                {selectedRoom.status === 'online' && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-surface dark:border-surface"></span>
                )}
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg text-on-surface dark:text-white leading-tight">{selectedRoom.name}</h3>
                <p className="text-xs text-primary font-medium">
                  {selectedRoom.status === 'online' ? 'Online' : selectedRoom.status === 'group' ? 'Group' : 'Offline'} • Active in Atelier
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('video')}
                className="p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-white/5 text-on-surface-variant dark:text-slate-400 transition-colors"
              >
                <span className="material-symbols-outlined">call</span>
              </button>
              <button
                onClick={() => onNavigate('video')}
                className="p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-white/5 text-on-surface-variant dark:text-slate-400 transition-colors"
              >
                <span className="material-symbols-outlined">videocam</span>
              </button>
              <button className="p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-white/5 text-on-surface-variant dark:text-slate-400 transition-colors">
                <span className="material-symbols-outlined">info</span>
              </button>
            </div>
          </header>

          {/* Message Canvas */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar pb-32">
            {/* Date Separator */}
            <div className="flex justify-center">
              <span className="px-4 py-1 rounded-full bg-surface-container-low dark:bg-surface-800 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant dark:text-slate-500">
                Today
              </span>
            </div>

            {/* Messages */}
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${message.type === 'sent' ? 'flex flex-col items-end gap-1 ml-auto max-w-[80%]' : 'flex items-end gap-3 max-w-[80%]'}`}
              >
                {message.type === 'received' && (
                  <img
                    src={selectedRoom.avatar}
                    alt={selectedRoom.name}
                    className="w-8 h-8 rounded-full object-cover mb-1"
                  />
                )}
                <div className={`${message.type === 'sent' ? 'space-y-1' : 'space-y-1'}`}>
                  <div
                    className={`${
                      message.type === 'sent'
                        ? 'bg-gradient-to-br from-primary to-primary-600 text-white'
                        : 'bg-surface-container-high dark:bg-surface-900 text-on-surface dark:text-white'
                    } p-4 rounded-xl ${message.type === 'sent' ? 'rounded-br-sm' : 'rounded-bl-sm'} shadow-md leading-relaxed relative overflow-hidden border border-white/10 dark:border-white/5`}
                  >
                    {message.ephemeral && (
                      <div className="absolute top-0 left-0 h-1 bg-tertiary w-2/3 opacity-80"></div>
                    )}
                    {message.text}
                    {message.ephemeral && (
                      <div className="flex items-center gap-2 mt-3 p-2 bg-white/50 dark:bg-black/20 rounded-lg text-xs font-semibold text-tertiary">
                        <span className="material-symbols-outlined text-sm">timer</span>
                        Deleting in 5s
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-on-surface-variant dark:text-slate-500 px-1 flex items-center gap-1.5">
                    {message.time}
                    {message.type === 'sent' && (
                      <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: 'FILL 1' }}>
                        done_all
                      </span>
                    )}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-on-surface-variant dark:text-slate-500 font-medium animate-pulse">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                </div>
                {selectedRoom.name} is typing...
              </div>
            )}
          </div>

          {/* Message Input Area */}
          <footer className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-surface dark:from-surface via-surface/90 to-transparent pointer-events-none">
            <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex items-center gap-3 bg-surface-container-low dark:bg-surface-900 rounded-full px-4 py-2 shadow-2xl border border-white/20 dark:border-white/10 pointer-events-auto">
              <button type="button" className="p-2 text-on-surface-variant dark:text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">add</span>
              </button>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => {
                  setNewMessage(e.target.value);
                  setIsTyping(e.target.value.length > 0);
                }}
                placeholder="Type a message..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 text-on-surface dark:text-white placeholder:text-outline/50 dark:placeholder:text-slate-600"
              />
              <div className="flex items-center gap-1">
                <button type="button" className="p-2 text-on-surface-variant dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">mood</span>
                </button>
                <button type="button" className="p-2 text-on-surface-variant dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">mic</span>
                </button>
              </div>
              <button
                type="submit"
                className="bg-primary dark:bg-primary-600 text-white p-2.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: 'FILL 1' }}>
                  send
                </span>
              </button>
            </form>
          </footer>
        </main>
      </div>

      {/* Bottom Navigation Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-surface/95 dark:bg-surface/95 backdrop-blur-lg md:hidden z-50 rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.4)] border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col items-center justify-center bg-primary-container/20 text-primary rounded-2xl px-5 py-2 active:scale-90 duration-150">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: 'FILL 1' }}>
            forum
          </span>
          <span className="text-[10px] font-headline font-bold uppercase tracking-widest mt-1">Chats</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant dark:text-slate-500 px-5 py-2 hover:text-primary transition-all active:scale-90 duration-150">
          <span className="material-symbols-outlined">hub</span>
          <span className="text-[10px] font-headline font-bold uppercase tracking-widest mt-1">Groups</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant dark:text-slate-500 px-5 py-2 hover:text-primary transition-all active:scale-90 duration-150">
          <span className="material-symbols-outlined">contacts</span>
          <span className="text-[10px] font-headline font-bold uppercase tracking-widest mt-1">People</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant dark:text-slate-500 px-5 py-2 hover:text-primary transition-all active:scale-90 duration-150">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-headline font-bold uppercase tracking-widest mt-1">Settings</span>
        </div>
      </nav>
    </div>
  );
};

export default ChatDashboard;