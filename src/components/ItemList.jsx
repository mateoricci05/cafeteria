import Item from './Item'

function ItemList({ products }) {
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem'}}>
      {products.map(p => <Item key={p.id} product={p} />)}
    </div>
  )
}

export default ItemList
