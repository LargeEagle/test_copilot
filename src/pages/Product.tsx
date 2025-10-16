import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { Container, Text, Button, Image } from '../components/ui'
import products from '../seed/products'
import { Product as ProductType } from '../types'

const ErrorAlert = styled.div`
  background-color: ${props => props.theme.colors.danger};
  color: white;
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing.lg};
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const QuantityInput = styled.input.attrs({ type: 'number' })`
  width: 100px;
  padding: ${props => props.theme.spacing.sm};
  border: 1px solid ${props => props.theme.colors.gray};
  border-radius: ${props => props.theme.borderRadius.md};
  margin-right: ${props => props.theme.spacing.md};
`;

const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-size="24">Image unavailable</text></svg>`
)

const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>): void => {
  if(!e?.currentTarget) return
  e.currentTarget.onerror = null
  e.currentTarget.src = svgFallback
}

const Product: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))
  const [qty, setQty] = useState<number>(1)

  if (!product) {
    return (
      <ErrorAlert>
        Product not found
      </ErrorAlert>
    )
  }

  const addToCart = (): void => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find((i: { id: number }) => i.id === product.id)
    if (existingItem) {
      existingItem.qty = (existingItem.qty || 0) + qty
    } else {
      cart.push({ id: product.id, qty })
    }
    localStorage.setItem('cart', JSON.stringify(cart))
    navigate('/cart')
  }

  return (
    <ProductGrid>
      <div>
        <Image 
          src={product.image} 
          alt={product.name}
          onError={onImgError}
          style={{
            borderRadius: '8px',
            objectFit: 'cover',
            width: '100%'
          }}
        />
      </div>
      <ProductDetails>
        <Text style={{ 
          fontSize: '2rem',
          fontWeight: 'bold'
        }}>{product.name}</Text>
        <Text style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#3182CE'
        }}>
          ${product.price.toFixed(2)}
        </Text>
        <Text>{product.description}</Text>
        <div>
          <Text style={{ marginBottom: '0.5rem' }}>Quantity:</Text>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <QuantityInput
              value={qty}
              min={1}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <Button onClick={addToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </ProductDetails>
    </ProductGrid>
  )
}

export default Product