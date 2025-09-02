import { useState } from 'react'

function ItemCount({ stock, initial, onAdd }) {
  const [count, setCount] = useState(initial)

  const increase = () => count < stock && setCount(count + 1)
  const decrease = () => count > 1 && setCount(count - 1)

  return (
    <div style={{marginTop: '1rem'}}>
      <button onClick={decrease}>-</button>
      <span style={{margin: '0 1rem'}}>{count}</span>
      <button onClick={increase}>+</button>
      <div>
        <button onClick={() => onAdd(count)} style={{marginTop: '0.5rem'}}>Agregar al carrito</button>
      </div>
    </div>
  )
}

export default ItemCount
