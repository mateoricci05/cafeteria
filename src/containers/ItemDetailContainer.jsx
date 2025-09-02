import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import ItemCount from '../components/ItemCount'

function getProduct(id) {
  return new Promise(resolve => {
    setTimeout(() => resolve(products.find(p => p.id === parseInt(id))), 500)
  })
}

function ItemDetailContainer() {
  const [item, setItem] = useState(null)
  const { itemId } = useParams()

  useEffect(() => {
    getProduct(itemId).then(res => setItem(res))
  }, [itemId])

  const handleAdd = (quantity) => {
    alert(`Agregaste ${quantity} unidad(es) de ${item.name} al carrito`)
  }

  if (!item) return <p>Cargando...</p>

  return (
    <div style={{border: '1px solid black', padding: '1rem'}}>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <p><strong>${item.price}</strong></p>
      <ItemCount stock={10} initial={1} onAdd={handleAdd} />
    </div>
  )
}

export default ItemDetailContainer
