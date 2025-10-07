import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from './ui/button';
import { trackEvent } from '../lib/mixpanel';
import { usePlayAuth } from '../contexts/PlayAuthContext';

interface GamePage {
  pageNumber: number;
  text: string;
  imageUrl?: string;
  textPosition?: 'top' | 'bottom' | 'center';
}

interface Game {
  id: string;
  title: string;
  pages: GamePage[];
}

interface GameReaderProps {
  game: Game;
  onClose: () => void;
}

export function GameReader({ game, onClose }: GameReaderProps) {
  const { currentTrainer } = usePlayAuth();
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  if (!game.pages || game.pages.length === 0) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="text-center text-slate-900 p-8">
          <h2 className="text-2xl font-bold mb-4">Game Not Available</h2>
          <p className="text-slate-600 mb-6">This game has no pages to display.</p>
          <Button onClick={onClose} className="bg-purple-600 hover:bg-purple-500">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const currentPage = game.pages[currentPageIndex];
  const isFirstPage = currentPageIndex === 0;
  const isLastPage = currentPageIndex === game.pages.length - 1;

  const handleNextPage = () => {
    if (!isLastPage) {
      setDirection(1);
      setCurrentPageIndex(currentPageIndex + 1);
      
      trackEvent('Game Page Changed', {
        gameId: game.id,
        gameTitle: game.title,
        fromPage: currentPageIndex + 1,
        toPage: currentPageIndex + 2,
        direction: 'forward',
        trainerId: currentTrainer?.uid,
        trainerName: currentTrainer ? `${currentTrainer.firstName} ${currentTrainer.lastName}` : null,
        eventTime: Date.now()
      });
    }
  };

  const handlePreviousPage = () => {
    if (!isFirstPage) {
      setDirection(-1);
      setCurrentPageIndex(currentPageIndex - 1);
      
      trackEvent('Game Page Changed', {
        gameId: game.id,
        gameTitle: game.title,
        fromPage: currentPageIndex + 1,
        toPage: currentPageIndex,
        direction: 'backward',
        trainerId: currentTrainer?.uid,
        trainerName: currentTrainer ? `${currentTrainer.firstName} ${currentTrainer.lastName}` : null,
        eventTime: Date.now()
      });
    }
  };

  const handleClose = () => {
    trackEvent('Game Reader Closed', {
      gameId: game.id,
      gameTitle: game.title,
      lastPageViewed: currentPageIndex + 1,
      totalPages: game.pages.length,
      completionPercentage: Math.round(((currentPageIndex + 1) / game.pages.length) * 100),
      trainerId: currentTrainer?.uid,
      trainerName: currentTrainer ? `${currentTrainer.firstName} ${currentTrainer.lastName}` : null,
      eventTime: Date.now()
    });
    
    onClose();
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const textVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8
    },
    visible: { 
      opacity: 1,
      scale: 1
    }
  };

  const getFlexAlignment = (position?: string) => {
    switch (position) {
      case 'top':
        return 'items-start';
      case 'bottom':
        return 'items-end';
      case 'center':
      default:
        return 'items-center';
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-100 border-b border-slate-300 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-slate-900">{game.title}</h2>
          <span className="text-slate-600 text-sm">
            Page {currentPageIndex + 1} of {game.pages.length}
          </span>
        </div>
        <Button
          onClick={handleClose}
          variant="ghost"
          size="icon"
          className="text-slate-600 hover:text-slate-900 hover:bg-slate-200"
        >
          <X className="h-6 w-6" />
        </Button>
      </div>

      {/* Main Reading Area */}
      <div className="flex-1 relative flex items-center justify-center bg-white overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentPageIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className={`absolute inset-0 flex ${getFlexAlignment(currentPage.textPosition)} justify-center p-8`}
          >
            <div className="relative max-w-6xl w-full h-full flex flex-col">
              {/* Image (if present) */}
              {currentPage.imageUrl && (
                <div className="flex-1 flex items-center justify-center mb-8">
                  <img
                    src={currentPage.imageUrl}
                    alt={`Page ${currentPageIndex + 1}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
              
              {/* Text with flash-in effect */}
              <motion.div
                variants={textVariants}
                initial="hidden"
                animate="visible"
                transition={{
                  duration: 0.8,
                  ease: "easeOut"
                }}
                className={`bg-white p-8 rounded-lg ${!currentPage.imageUrl ? 'flex-1 flex items-center justify-center' : ''}`}
              >
                <p className="text-2xl md:text-3xl lg:text-4xl text-slate-900 text-center leading-relaxed whitespace-pre-line">
                  {currentPage.text}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-4 pointer-events-none">
          <Button
            onClick={handlePreviousPage}
            disabled={isFirstPage}
            className={`pointer-events-auto bg-slate-200 hover:bg-slate-300 text-slate-900 border border-slate-400 rounded-full w-14 h-14 p-0 shadow-xl transition-all ${
              isFirstPage ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110'
            }`}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            onClick={handleNextPage}
            disabled={isLastPage}
            className={`pointer-events-auto bg-slate-200 hover:bg-slate-300 text-slate-900 border border-slate-400 rounded-full w-14 h-14 p-0 shadow-xl transition-all ${
              isLastPage ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110'
            }`}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>
      </div>

      {/* Footer Progress Bar */}
      <div className="bg-slate-100 border-t border-slate-300 p-3">
        <div className="max-w-6xl mx-auto">
          <div className="h-2 bg-slate-300 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentPageIndex + 1) / game.pages.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
