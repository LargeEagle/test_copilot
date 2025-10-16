import React, { useState, useEffect, useCallback, useRef } from 'react';
import styled from 'styled-components';
import { Platform, Dimensions, TouchEvent } from '../utils/platform';
import { Image, Text } from './ui';
import { theme } from './ui';

interface CarouselItem {
  url: string;
  alt?: string;
}

interface CarouselProps {
  items: CarouselItem[];
  height?: number;
  autoPlay?: boolean;
  interval?: number;
  showIndicators?: boolean;
  showArrows?: boolean;
  onSlideChange?: (index: number) => void;
}

// Base Container
const Container = styled.div<{ height: number }>`
  width: 100%;
  height: ${props => props.height}px;
  position: relative;
  overflow: hidden;
`;

// Scroll Container for horizontal scrolling
const ScrollContainer = styled.div.attrs({
  role: 'region',
  'aria-label': 'carousel'
})`
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

// Individual Slide
const Slide = styled.div<{ width: number }>`
  width: ${props => props.width}px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  scroll-snap-align: start;
`;

// Carousel Image
const CarouselImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

// Indicator Container
const IndicatorContainer = styled.div`
  position: absolute;
  bottom: ${props => props.theme.spacing.sm};
  left: 0;
  right: 0;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
`;

// Indicator Dot
const Indicator = styled.button.attrs({ type: 'button' })<{ active: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  border: none;
  padding: 0;
  margin: 0 4px;
  cursor: pointer;
  background-color: ${props => 
    props.active ? props.theme.colors.primary : 'rgba(255, 255, 255, 0.6)'};
`;

// Base Arrow Button
const ArrowButton = styled.button.attrs({ type: 'button' })`
  position: absolute;
  top: 50%;
  width: 40px;
  height: 40px;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 20px;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateY(-20px);
  color: white;
  font-size: 24px;
  font-weight: bold;
  z-index: 1;
`;

// Left Arrow
const LeftArrow = styled(ArrowButton)`
  left: 16px;
`;

// Right Arrow
const RightArrow = styled(ArrowButton)`
  right: 16px;
`;

export const Carousel: React.FC<CarouselProps> = ({
  items,
  height = 300,
  autoPlay = true,
  interval = 3000,
  showIndicators = true,
  showArrows = true,
  onSlideChange,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const autoPlayTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const touchStartX = useRef(0);
  const containerHeight = height;
  const containerWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
  
  // Update containerWidth when window resizes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleResize = () => {
      setCurrentIndex(0);
      if (scrollRef.current) {
        scrollRef.current.scrollLeft = 0;
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle scroll event
  const handleScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const index = Math.round(scrollLeft / containerWidth);

    if (index !== currentIndex && index >= 0 && index < items.length) {
      setCurrentIndex(index);
      onSlideChange?.(index);
    }
  }, [containerWidth, currentIndex, onSlideChange, items.length]);

  // Scroll to a specific index
  const scrollToIndex = useCallback((index: number) => {
    if (index < 0) {
      index = items.length - 1;
    } else if (index >= items.length) {
      index = 0;
    }

    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: containerWidth * index,
        behavior: 'smooth'
      });
    }
  }, [containerWidth, items.length]);

  // Auto play functionality
  useEffect(() => {
    if (autoPlay && items.length > 1) {
      const timer = setInterval(() => {
        const nextIndex = (currentIndex + 1) % items.length;
        scrollToIndex(nextIndex);
      }, interval);
      
      autoPlayTimerRef.current = timer;
      return () => clearInterval(timer);
    }
  }, [autoPlay, currentIndex, interval, items.length, scrollToIndex]);

  // Touch event handlers for pausing/resuming autoplay
  const handleTouchStart = () => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }
  };

  const handleTouchEnd = () => {
    if (autoPlay && items.length > 1) {
      const timer = setInterval(() => {
        const nextIndex = (currentIndex + 1) % items.length;
        scrollToIndex(nextIndex);
      }, interval);
      
      autoPlayTimerRef.current = timer;
    }
  };

  return (
    <Container height={containerHeight}>
      <ScrollContainer
        ref={scrollRef}
        onScroll={handleScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {items.map((item, index) => (
          <Slide key={index} width={containerWidth}>
            <CarouselImage
              src={item.url}
              alt={item.alt}
            />
          </Slide>
        ))}
      </ScrollContainer>

      {showIndicators && (
        <IndicatorContainer>
          {items.map((_, index) => (
            <Indicator
              key={index}
              active={index === currentIndex}
              onClick={() => scrollToIndex(index)}
            />
          ))}
        </IndicatorContainer>
      )}

      {showArrows && (
        <>
          <LeftArrow
            onClick={() => {
              scrollToIndex(currentIndex - 1);
            }}
          >
            ‹
          </LeftArrow>
          <RightArrow
            onClick={() => {
              scrollToIndex(currentIndex + 1);
            }}
          >
            ›
          </RightArrow>
        </>
      )}
    </Container>
  );
};