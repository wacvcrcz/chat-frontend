const VideoCall = ({ onNavigate, onLogout }) => {
  return (
    <div className="h-screen w-screen bg-black dark:bg-[#101416] overflow-hidden relative">
      {/* Main Video Feed */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYFZqEx3ldStSZChJW8AbeAzbmpg0lKD9_WuzLe_R3slqYHiJWpmYM1aROaOSTLQb7lZS5L7zszoJ36K5nehYwvPA0OlmrVsAzJ6DLMqpNKUTZ-ZDP3scxgk2FKc25qVTCf8lLuSxYkFFWvygb8wUkdHjuzrPkD-yp0x3t1LsxxgUNSiMAF0EsUmRtZNGAivECSq3KdU3jAbkjlA93PriVr7UzM8u2Q7cvzkLk01vIyTxVD4u8kUDhBRVKx2C91-ZCaVU3vKA9raE"
          alt="Main video feed"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent via-transparent to-black/80 pointer-events-none"></div>
      </div>

      {/* Top Status Bar */}
      <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-20">
        <div className="flex items-center gap-4">
          <div className="p-0.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/5">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV6AFAjpG-eEBUJfxVg8w-IGNcZTqLOm5Omn9MLTzV4CMpaA7SP5Ld911x4grlI7qupOPGZjj8x2--i5tTg-x_qwUSSN7K0XeMiiMInR9yyKljKtNz6MjOyVfXS72FEVtkx5Xc6IPmeIvQe4q6nOjwM-jj6PPbcnX6bS_ySQkRupmM-yL5uIoQnYq1T_r0OY-ZqzMSq3QbVV3Pjktan7dDGTXaj8UARULxrbf-fBkyzjC6PosSWIHgMndOOJqYhoqoXtQIhO1gkkE"
              alt="Caller"
              className="w-12 h-12 rounded-xl object-cover"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-headline font-bold text-xl text-white tracking-tight">Elena Vance</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_12px_rgba(79,70,229,0.8)]"></span>
              <span className="text-sm font-medium text-white/70">04:32</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white/90 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all border border-white/10">
            <span className="material-symbols-outlined">grid_view</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white/90 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all border border-white/10">
            <span className="material-symbols-outlined">fullscreen</span>
          </button>
        </div>
      </div>

      {/* Picture-in-Picture */}
      <div className="absolute top-8 right-8 w-48 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/15 z-20 hidden md:block">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb6OhYQnCbRDJ-iVSCdd5rmbyVDrbN1Ys97Ud_AF41nDlUtIFLT5-38cMGCZ1u-0JrZvQfgNjCKaYHAsjN3HGupdf0Blve8uEq_6DvriO2gAi1vZzxvneqMjKAhh4fGFX3igm1VJr5yqN7ts0QIdGEEvXX60FTgqTL7gnQetvxIZvL2iXmygGQU2x3MdP4-GZqMl8w68I912WJHD2QYjvlqF_6gVONu0c2jBt1H67CXBieStT1flSG0Gn1Q3VAHspVIVX1o8LWSMI"
          alt="Your camera feed"
          className="w-full h-full object-cover grayscale-[0.1]"
        />
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10">
          <span className="material-symbols-outlined text-[14px] text-white">mic</span>
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">You</span>
        </div>
      </div>

      {/* Floating Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-30">
        <div className="flex items-center gap-3 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl">
          <button className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 text-white/90 hover:bg-primary/20 hover:text-primary transition-all group border border-white/5">
            <span className="material-symbols-outlined group-active:scale-90 transition-transform">mic</span>
          </button>
          <button className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 text-white/90 hover:bg-primary/20 hover:text-primary transition-all group border border-white/5">
            <span className="material-symbols-outlined group-active:scale-90 transition-transform">videocam</span>
          </button>
          <button className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 text-white/90 hover:bg-primary/20 hover:text-primary transition-all group border border-white/5">
            <span className="material-symbols-outlined group-active:scale-90 transition-transform">present_to_all</span>
          </button>
          <button className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 text-white/90 hover:bg-primary/20 hover:text-primary transition-all group border border-white/5">
            <span className="material-symbols-outlined group-active:scale-90 transition-transform">more_vert</span>
          </button>
        </div>
        <button className="w-16 h-16 rounded-full flex items-center justify-center bg-error text-on-error shadow-xl shadow-error/30 hover:brightness-110 active:scale-95 transition-all border border-error/20">
          <span className="material-symbols-outlined !text-3xl" style={{ fontVariationSettings: 'FILL 1' }}>call_end</span>
        </button>
      </div>

      {/* Side Activity Tray */}
      <aside className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 pointer-events-none md:pointer-events-auto">
        <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-white/90 flex items-center justify-center cursor-pointer hover:bg-primary/20 hover:text-primary transition-all pointer-events-auto shadow-xl border border-white/10">
          <span className="material-symbols-outlined">chat_bubble</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-white/90 flex items-center justify-center cursor-pointer hover:bg-primary/20 hover:text-primary transition-all pointer-events-auto shadow-xl border border-white/10">
          <span className="material-symbols-outlined">group_add</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-white/90 flex items-center justify-center cursor-pointer hover:bg-primary/20 hover:text-primary transition-all pointer-events-auto shadow-xl border border-white/10">
          <span className="material-symbols-outlined">edit_document</span>
        </div>
      </aside>
    </div>
  );
};

export default VideoCall;