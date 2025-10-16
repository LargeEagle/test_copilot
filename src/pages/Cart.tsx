import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { Container, Text, Button, Image } from '../components/ui'
import products from '../seed/products'
import { Product, CartItemWithDetails } from '../types'

const CartContainer = styled(Container)`
  max-width: 800px;
  margin: 0 auto;
`;

const CartItem = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.md};
  border-bottom: 1px solid ${props => props.theme.colors.gray};
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ItemImage = styled(Image)`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: ${props => props.theme.borderRadius.md};
`;

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const ItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
`;

const QuantityInput = styled.input.attrs({ type: 'number' })`
  width: 80px;
  padding: ${props => props.theme.spacing.sm};
  border: 1px solid ${props => props.theme.colors.gray};
  border-radius: ${props => props.theme.borderRadius.md};
`;

const DeleteButton = styled(Button)`
  background-color: ${props => props.theme.colors.danger};
  color: white;
`;

const TotalSection = styled.div`
  margin-top: ${props => props.theme.spacing.xl};
  text-align: right;
  padding: ${props => props.theme.spacing.md};
  border-top: 1px solid ${props => props.theme.colors.gray};
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing.xl};
  color: ${props => props.theme.colors.gray};
`;

const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-size="24">Image unavailable</text></svg>`
)

const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>): void => {
  if(!e?.currentTarget) return
  e.currentTarget.onerror = null
  e.currentTarget.src = svgFallback
}

const Cart: React.FC = () => {
  const [items, setItems] = useState<CartItemWithDetails[]>([])

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const detailed = cart.map((ci: { id: number; qty: number }) => {
      const p = products.find(x => x.id === ci.id) as Product
      return { ...p, qty: ci.qty }
    })
    setItems(detailed)
  }, [])

  const updateQty = (id: number, qty: number): void => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const item = cart.find((i: { id: number }) => i.id === id)
    if(!item) return
    item.qty = qty
    localStorage.setItem('cart', JSON.stringify(cart))
    setItems(items.map(it => it.id === id ? { ...it, qty } : it))
  }

  const remove = (id: number): void => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]').filter((i: { id: number }) => i.id !== id)
    localStorage.setItem('cart', JSON.stringify(cart))
    setItems(items.filter(i => i.id !== id))
  }

  const total = items.reduce((s, it) => s + it.price * it.qty, 0)

  if (items.length === 0) {
    return (
      <CartContainer>
        <EmptyCart>
          <Text style={{ fontSize: '1.5rem' }}>Your cart is empty</Text>
        </EmptyCart>
      </CartContainer>
    )
  }

  return (
    <CartContainer>
      {items.map(item => (
        <CartItem key={item.id}>
          <ItemImage 
            src={item.image} 
            alt={item.name} 
            onError={onImgError}
          />
          <ItemDetails>
            <Text style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
              {item.name}
            </Text>
            <Text style={{ color: '#3182CE', fontWeight: 'bold' }}>
              ${item.price.toFixed(2)}
            </Text>
            <ItemActions>
              <QuantityInput
                value={item.qty}
                min={1}
                onChange={(e) => updateQty(item.id, Number(e.target.value))}
              />
              <DeleteButton onClick={() => remove(item.id)}>
                Delete
              </DeleteButton>
            </ItemActions>
          </ItemDetails>
        </CartItem>
      ))}
      <TotalSection>
        <Text style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Total: ${total.toFixed(2)}
        </Text>
      </TotalSection>
    </CartContainer>
  )
}

export default Cart