import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Card, Image, Text } from './ui';
import { Product } from '../types/shared';
import { svgFallback, onImgError } from '../utils/imageHandlers';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

const CardContainer = styled(Card)`
  overflow: hidden;
  width: 100%;
`;

const TouchableContent = styled.button.attrs({ type: 'button' })`
  width: 100%;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  text-align: left;
  display: block;
`;

const ProductImage = styled(Image)`
  width: 100%;
  height: 200px;
  border-top-left-radius: ${props => props.theme.borderRadius.md};
  border-top-right-radius: ${props => props.theme.borderRadius.md};
  object-fit: cover;
`;

const ProductInfo = styled.div`
  padding: ${props => props.theme.spacing.md};
`;

const ProductName = styled(Text)`
  font-size: ${props => props.theme.typography.h3.fontSize};
  font-weight: bold;
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const PriceText = styled(Text)`
  color: ${props => props.theme.colors.primary};
  font-size: ${props => props.theme.typography.body.fontSize};
  font-weight: bold;
`;

const StockInfo = styled(Text)`
  color: ${props => props.theme.colors.gray};
  font-size: ${props => props.theme.typography.small.fontSize};
  margin-top: ${props => props.theme.spacing.xs};
`;

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onPress 
}) => {
  const navigate = useNavigate();
  
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      navigate(`/product/${product.id}`);
    }
  };

  return (
    <CardContainer>
            <TouchableContent onClick={handlePress}>
        <ProductImage
          src={product.images[0]?.url || svgFallback}
          onError={onImgError}
        />
        <ProductInfo>
          <ProductName>{product.name}</ProductName>
          <PriceText>NT$ {product.price.toLocaleString()}</PriceText>
          {product.inventory <= 5 && (
            <StockInfo>庫存僅剩 {product.inventory} 件</StockInfo>
          )}
        </ProductInfo>
      </TouchableContent>
    </CardContainer>
  )
}