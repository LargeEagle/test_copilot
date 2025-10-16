import React, { useEffect, useState } from 'react'
import { Box, VStack, HStack, Image, Heading, Text, Button, NumberInput, NumberInputField, NumberInputStepper, NumberIncrementStepper, NumberDecrementStepper, Alert, AlertIcon, Divider } from '@chakra-ui/react'
import { DeleteIcon } from '@chakra-ui/icons'
import products from '../seed/products'

const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-size="24">Image unavailable</text></svg>`
)

function onImgError(e){
  if(!e?.currentTarget) return
  e.currentTarget.onerror = null
  e.currentTarget.src = svgFallback
}

export default function Cart(){
  const [items, setItems] = useState([])

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const detailed = cart.map(ci => {
      const p = products.find(x => x.id === ci.id)
      return { ...p, qty: ci.qty }
    })
    setItems(detailed)
  }, [])

  function updateQty(id, qty){
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const item = cart.find(i => i.id === id)
    if(!item) return
    item.qty = qty
    localStorage.setItem('cart', JSON.stringify(cart))
    setItems(items.map(it => it.id === id ? { ...it, qty } : it))
  }

  function remove(id){
    const cart = JSON.parse(localStorage.getItem('cart') || '[]').filter(i => i.id !== id)
    localStorage.setItem('cart', JSON.stringify(cart))
    setItems(items.filter(i => i.id !== id))
  }

  const total = items.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <Box>
      <Heading mb={8}>Your Cart</Heading>
      {items.length === 0 ? (
        <Alert status="info">
          <AlertIcon />
          Cart is empty
        </Alert>
      ) : (
        <VStack spacing={4} align="stretch">
          {items.map(it => (
            <Box key={it.id} p={4} borderWidth="1px" borderRadius="lg">
              <HStack spacing={4} align="start">
                <Image 
                  src={it.image} 
                  alt={it.name} 
                  onError={onImgError}
                  boxSize="100px"
                  objectFit="cover"
                  borderRadius="md"
                />
                <VStack flex="1" align="start" spacing={2}>
                  <Heading size="md">{it.name}</Heading>
                  <Text fontSize="lg" fontWeight="bold" color="blue.500">
                    ${it.price.toFixed(2)}
                  </Text>
                  <HStack>
                    <NumberInput 
                      value={it.qty} 
                      min={1} 
                      onChange={val => updateQty(it.id, Number(val))}
                      maxW={32}
                      size="sm"
                    >
                      <NumberInputField />
                      <NumberInputStepper>
                        <NumberIncrementStepper />
                        <NumberDecrementStepper />
                      </NumberInputStepper>
                    </NumberInput>
                    <Button
                      leftIcon={<DeleteIcon />}
                      colorScheme="red"
                      variant="ghost"
                      size="sm"
                      onClick={() => remove(it.id)}
                    >
                      Remove
                    </Button>
                  </HStack>
                </VStack>
              </HStack>
            </Box>
          ))}
          <Divider my={4} />
          <Box textAlign="right">
            <Heading size="lg">
              Total: ${total.toFixed(2)}
            </Heading>
          </Box>
        </VStack>
      )}
    </Box>
  )
}
