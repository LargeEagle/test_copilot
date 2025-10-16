import React, { useState, useEffect, useCallback, useRef } from 'react';
import styled from 'styled-components';
import { Image } from './ui';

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
}

const Container = styled.div<{ height?: number }>`
  position: relative;
  width: 100%;
  height: ${props => props.height || 400}px;
  overflow: hidden;
`;

const SlideContainer = styled.div`
  display: flex;
  transition: transform 0.3s ease-in-out;
  height: 100%;
`;

const Slide = styled.div`
  min-width: 100%;
  height: 100%;
`;

const CarouselImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ControlsContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  padding: ${props => props.theme.spacing.md};
  background-color: rgba(0, 0, 0, 0.3);
`;

const IndicatorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const Indicator = styled.button<{ $active: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  border: none;
  background-color: ${props => 
    props.$active ? props.theme.colors.primary : 'rgba(255, 255, 255, 0.5)'};
  cursor: pointer;
  padding: 0;
  margin: 0;
`;

const ArrowButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 20px;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.7);
  }
`;

const LeftArrow = styled(ArrowButton)`
  left: ${props => props.theme.spacing.md};
`;

const RightArrow = styled(ArrowButton)`
  right: ${props => props.theme.spacing.md};
`;

const Carousel: React.FC<CarouselProps> = ({
  items,
  height = 400,
  autoPlay = true,
  interval = 5000,
  showIndicators = true,
  showArrows = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  }, [items.length]);

  const previousSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? items.length - 1 : prevIndex - 1
    );
  }, [items.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  useEffect(() => {
    if (autoPlay) {
      const timer = setInterval(nextSlide, interval);
      return () => clearInterval(timer);
    }
  }, [autoPlay, interval, nextSlide]);

  return (
    <Container height={height}>
      <SlideContainer
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item, index) => (
          <Slide key={index}>
            <CarouselImage
              src={item.url}
              alt={item.alt || ''}
            />
          </Slide>
        ))}
      </SlideContainer>

      {showIndicators && (
        <ControlsContainer>
          <IndicatorContainer>
            {items.map((_, index) => (
              <Indicator
                key={index}
                $active={currentIndex === index}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </IndicatorContainer>
        </ControlsContainer>
      )}

      {showArrows && (
        <>
          <LeftArrow
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            ‹
          </LeftArrow>
          <RightArrow
            onClick={nextSlide}
            aria-label="Next slide"
          >
            ›
          </RightArrow>
        </>
      )}
    </Container>
  );
};

        

export default Carousel