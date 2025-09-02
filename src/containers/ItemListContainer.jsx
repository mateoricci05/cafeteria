import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import ItemList from '../components/ItemList'

function getProducts() {
  return new Promise(resolve => {
    setTimeout(() => resolve(products), 500)
  })
}

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])
  const { categoryId } = useParams()

  useEffect(() => {
    getProducts().then(res => {
      if (categoryId) {
        setItems(res.filter(p => p.category === categoryId))
      } else {
        setItems(res)
      }
    })
  }, [categoryId])

  return (
    <div>
      <h2>{greeting}</h2>
      <ItemList products={items} />
    </div>
  )
}

export default ItemListContainer
