import React, { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Line } from 'react-konva';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Undo, 
  Trash2, 
  Download, 
  Check, 
  ChevronLeft, 
  Eraser, 
  Pencil,
  Palette as PaletteIcon,
  Circle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';

interface CanvasSessionProps {
  onBack: () => void;
  onComplete: (artworkData: string) => void;
  activityType: string;
}

const COLORS = [
  '#2D2D2D', // Deep charcoal
  '#C8B6FF', // Soft Lavender
  '#FFD6E8', // Pastel Pink
  '#FFC9A9', // Soft Peach
  '#B7E4C7', // Sage Green
  '#A9DEF9', // Soft Sky Blue
  '#FFF8E7', // Light Cream
  '#E2E8F0', // Slate
  '#F87171', // Red
  '#FACC15', // Yellow
];

const BRUSH_SIZES = [2, 5, 10, 20];

export default function CanvasSession({ onBack, onComplete, activityType }: CanvasSessionProps) {
  const [lines, setLines] = useState<any[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[1]);
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [showTip, setShowTip] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<any>(null);

  useEffect(() => {
    // Auto-hide the popup card after 6 seconds
    setShowTip(true);
    const timer = setTimeout(() => {
      setShowTip(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, [activityType]);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setCanvasSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const handleMouseDown = (e: any) => {
    setIsDrawing(true);
    const pos = e.target.getStage().getPointerPosition();
    setLines([...lines, { 
      tool, 
      points: [pos.x, pos.y], 
      color: tool === 'eraser' ? '#f5f5f0' : color, 
      width: brushSize 
    }]);
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing) return;
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    let lastLine = lines[lines.length - 1];
    lastLine.points = lastLine.points.concat([point.x, point.y]);
    lines.splice(lines.length - 1, 1, lastLine);
    setLines(lines.concat());
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleUndo = () => {
    setLines(lines.slice(0, -1));
  };

  const handleClear = () => {
    if (confirm('Clear entire canvas?')) setLines([]);
  };

  const handleFinish = () => {
    const dataUrl = stageRef.current.toDataURL();
    onComplete(dataUrl);
  };

  return (
    <div className="fixed inset-0 bg-brand-bg flex flex-col overflow-hidden gradient-mesh">
      {/* Header */}
      <header className="glass p-4 flex items-center justify-between z-10 m-2 rounded-2xl shadow-xl border border-white/60">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/40 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-brand-primary" />
          </button>
          <div>
             <h2 className="serif text-xl font-medium text-brand-primary tracking-tight">{activityType}</h2>
             <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Interactive Art Activity</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowTip(prev => !prev)}
            title="Helper Guide"
            className={cn(
              "p-2 md:p-3 rounded-xl border transition-all font-bold flex items-center gap-1.5 md:gap-2",
              showTip 
                ? "bg-indigo-50 border-indigo-200 text-indigo-600 shadow-inner" 
                : "bg-white/60 border-white/80 hover:bg-white text-brand-primary shadow-sm"
            )}
          >
            <HelpCircle className="w-5 h-5" />
            <span className="hidden sm:inline text-xs uppercase tracking-wider font-extrabold pb-[1px]">Guide</span>
          </button>
          
          <button 
            onClick={handleUndo}
            disabled={lines.length === 0}
            className="p-2 md:p-3 bg-white/60 border border-white/80 rounded-xl hover:bg-white shadow-sm disabled:opacity-30 transition-all font-bold"
          >
            <Undo className="w-5 h-5" />
          </button>
          <button 
            onClick={handleClear}
            className="p-2 md:p-3 bg-white/60 border border-white/80 rounded-xl hover:bg-brand-secondary/20 text-brand-secondary shadow-sm transition-all font-bold"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          <button 
            onClick={handleFinish}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-brand-primary text-white rounded-xl font-bold active:scale-95 transition-all ml-1 md:ml-2 text-sm md:text-base shadow-lg shadow-brand-primary/30 uppercase tracking-widest"
          >
            <Check className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline text-xs">Finish & Reflect</span>
            <span className="sm:hidden text-xs">Finish</span>
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <div ref={containerRef} className="flex-1 relative bg-white/40 cursor-crosshair mx-4 mb-4 rounded-[2.5rem] overflow-hidden border border-white/60 shadow-inner">
        <Stage
          width={canvasSize.width}
          height={canvasSize.height}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
          ref={stageRef}
        >
          <Layer>
            {lines.map((line, i) => (
              <Line
                key={i}
                points={line.points}
                stroke={line.color}
                strokeWidth={line.width}
                tension={0.5}
                lineCap="round"
                lineJoin="round"
                globalCompositeOperation={
                  line.tool === 'eraser' ? 'destination-out' : 'source-over'
                }
              />
            ))}
          </Layer>
        </Stage>
        
        {/* Floating Tool Palette */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex items-end gap-3 md:gap-4 p-3 md:p-4 glass rounded-[1.5rem] md:rounded-[2rem] shadow-2xl z-20 w-[95%] md:w-auto overflow-x-auto no-scrollbar">
           <div className="flex bg-white rounded-xl md:rounded-2xl p-1 shadow-sm border border-black/5 flex-shrink-0">
              <ToolButton 
                active={tool === 'pen'} 
                onClick={() => setTool('pen')} 
                icon={<Pencil className="w-5 h-5 md:w-6 md:h-6" />} 
              />
              <ToolButton 
                active={tool === 'eraser'} 
                onClick={() => setTool('eraser')} 
                icon={<Eraser className="w-5 h-5 md:w-6 md:h-6" />} 
              />
           </div>

           <div className="w-[1px] h-8 md:h-10 bg-black/10 self-center mx-1 md:mx-2 flex-shrink-0" />

           <div className="flex gap-1.5 md:gap-2 flex-shrink-0 overflow-x-auto pb-1 md:pb-0">
             {COLORS.map(c => (
               <button
                 key={c}
                 onClick={() => {
                   setColor(c);
                   setTool('pen');
                 }}
                 className={cn(
                   "w-6 h-6 md:w-7 md:h-7 rounded-full border-2 transition-transform hover:scale-125 flex-shrink-0",
                   color === c && tool === 'pen' ? "border-black/50 scale-110" : "border-transparent"
                 )}
                 style={{ backgroundColor: c }}
               />
             ))}
           </div>

           <div className="hidden md:block w-[1px] h-10 bg-black/10 self-center mx-2" />

           <div className="hidden md:flex gap-2">
             {BRUSH_SIZES.map(s => (
               <button
                 key={s}
                 onClick={() => setBrushSize(s)}
                 className={cn(
                   "flex items-center justify-center rounded-xl p-2 transition-colors",
                   brushSize === s ? "bg-brand-primary text-white" : "bg-white hover:bg-gray-100"
                 )}
               >
                 <div style={{ width: s/2 + 4, height: s/2 + 4 }} className="bg-current rounded-full" />
               </button>
             ))}
           </div>
        </div>

        {/* Activity Overlay Tip */}
        <AnimatePresence>
          {showTip && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 p-4 md:p-5 bg-slate-900/95 text-white shadow-2xl rounded-2xl max-w-sm w-[90%] z-30 border border-white/10 backdrop-blur-md"
            >
               <div className="flex items-start justify-between gap-3 mb-2">
                 <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300">Intervention Guide</span>
                 </div>
                 <button 
                   onClick={() => setShowTip(false)}
                   className="p-1 text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-white/15 transition-all cursor-pointer"
                 >
                   <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                   </svg>
                 </button>
               </div>
               <p className="text-xs md:text-sm font-medium leading-relaxed text-slate-200 text-left">
                  {TIP_MAPPINGS[activityType] || "Express your feelings freely on the canvas."}
               </p>
               <div className="mt-2 text-[9px] text-slate-400 font-bold italic text-left">Auto-dims in a few seconds • Tap Guide or X</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ToolButton({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "p-3 rounded-xl transition-all",
        active ? "bg-brand-primary text-white shadow-md" : "text-gray-400 hover:bg-gray-100"
      )}
    >
      {icon}
    </button>
  );
}

const TIP_MAPPINGS: Record<string, string> = {
  "Name Sketch": "Draw your name creatively to express your identity through art. This is your creative self-introduction.",
  "Emotion Wave": "Draw your emotional waves and express current feelings digitally. Explore how your emotions change through art.",
  "Personal Message": "Create symbolic art messages. Use different colors to show your emotions and share your feelings through drawing.",
  "Rebuild": "Recreate broken objects into new meaning. Build positive emotional reflection and encourage your personal growth."
};
