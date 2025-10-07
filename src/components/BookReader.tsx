import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from './ui/button';
import { trackEvent } from '../lib/mixpanel';
import { usePlayAuth } from '../contexts/PlayAuthContext';

interface PageButton {
  x: number;
  y: number;
  width: number;
  height: number;
  action: string;
  label?: string;
}

interface BookPage {
  pageNumber: number;
  imageUrl: string;
  buttons?: PageButton[];
}

interface Book {
  id: string;
  title: string;
  pages: BookPage[];
}

interface BookReaderProps {
  book: Book;
  onClose: () => void;
}

export function BookReader({ book, onClose }: BookReaderProps) {
  const { currentTrainer } = usePlayAuth();
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  if (!book.pages || book.pages.length === 0) {
    return (
      <div className="fixed inset-0 bg-slate-900 z-50 flex items-center justify-center">
        <div className="text-center text-white p-8">
          <h2 className="text-2xl font-bold mb-4">Book Not Available</h2>
          <p className="text-slate-400 mb-6">This book has no pages to display.</p>
          <Button onClick={onClose} className="bg-purple-600 hover:bg-purple-500">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const currentPage = book.pages[currentPageIndex];
  const isFirstPage = currentPageIndex === 0;
  const isLastPage = currentPageIndex === book.pages.length - 1;

  const handleNextPage = () => {
    if (!isLastPage) {
      setDirection(1);
      setCurrentPageIndex(currentPageIndex + 1);
      
      trackEvent('Book Page Changed', {
        bookId: book.id,
        bookTitle: book.title,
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
      
      trackEvent('Book Page Changed', {
        bookId: book.id,
        bookTitle: book.title,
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
    trackEvent('Book Reader Closed', {
      bookId: book.id,
      bookTitle: book.title,
      lastPageViewed: currentPageIndex + 1,
      totalPages: book.pages.length,
      completionPercentage: Math.round(((currentPageIndex + 1) / book.pages.length) * 100),
      trainerId: currentTrainer?.uid,
      trainerName: currentTrainer ? `${currentTrainer.firstName} ${currentTrainer.lastName}` : null,
      eventTime: Date.now()
    });
    
    onClose();
  };

  const handleButtonClick = (button: PageButton) => {
    trackEvent('Book Button Clicked', {
      bookId: book.id,
      bookTitle: book.title,
      pageNumber: currentPageIndex + 1,
      buttonAction: button.action,
      buttonLabel: button.label || button.action,
      trainerId: currentTrainer?.uid,
      trainerName: currentTrainer ? `${currentTrainer.firstName} ${currentTrainer.lastName}` : null,
      eventTime: Date.now()
    });
    
    console.log('Button clicked:', button.action);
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

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800/90 backdrop-blur-sm border-b border-slate-700 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-white">{book.title}</h2>
          <span className="text-slate-400 text-sm">
            Page {currentPageIndex + 1} of {book.pages.length}
          </span>
        </div>
        <Button
          onClick={handleClose}
          variant="ghost"
          size="icon"
          className="text-slate-400 hover:text-white hover:bg-slate-700"
        >
          <X className="h-6 w-6" />
        </Button>
      </div>

      {/* Main Reading Area */}
      <div className="flex-1 relative flex items-center justify-center bg-slate-950 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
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
            className="absolute inset-0 flex items-center justify-center"
          >
            {/* Page Image Container */}
            <div className="relative max-w-6xl max-h-full w-full h-full flex items-center justify-center p-4">
              <img
                src={currentPage.imageUrl}
                alt={`Page ${currentPageIndex + 1}`}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
              
              {/* Overlay Buttons */}
              {currentPage.buttons?.map((button, index) => (
                <button
                  key={index}
                  onClick={() => handleButtonClick(button)}
                  className="absolute bg-transparent hover:bg-white/10 border-2 border-transparent hover:border-blue-400 transition-all rounded-lg cursor-pointer"
                  style={{
                    left: `${button.x}%`,
                    top: `${button.y}%`,
                    width: `${button.width}%`,
                    height: `${button.height}%`
                  }}
                  aria-label={button.label || button.action}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-4 pointer-events-none">
          <Button
            onClick={handlePreviousPage}
            disabled={isFirstPage}
            className={`pointer-events-auto bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-600 rounded-full w-14 h-14 p-0 shadow-xl transition-all ${
              isFirstPage ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110'
            }`}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            onClick={handleNextPage}
            disabled={isLastPage}
            className={`pointer-events-auto bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-600 rounded-full w-14 h-14 p-0 shadow-xl transition-all ${
              isLastPage ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110'
            }`}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>
      </div>

      {/* Footer Progress Bar */}
      <div className="bg-slate-800/90 backdrop-blur-sm border-t border-slate-700 p-3">
        <div className="max-w-6xl mx-auto">
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentPageIndex + 1) / book.pages.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
