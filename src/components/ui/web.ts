import styled from 'styled-components';

// Web-specific components that mimic React Native components
export const View = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TouchableOpacity = styled.button.attrs({ type: 'button' })`
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const ScrollView = styled.div`
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  flex: 1;
`;

// Update Image component to handle both web and React Native props
interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  source?: { uri: string };
  accessibilityLabel?: string;
  resizeMode?: string;
}

export const Image = styled.img.attrs<ImageProps>(props => ({
  src: props.source?.uri || props.src,
  alt: props.accessibilityLabel || props.alt,
  style: {
    ...props.style,
    objectFit: props.resizeMode || 'cover',
  },
}))<ImageProps>`
  max-width: 100%;
  height: auto;
`;