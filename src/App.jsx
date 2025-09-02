import { Routes, Route, Link } from 'react-router-dom'
import ItemListContainer from './containers/ItemListContainer'
import ItemDetailContainer from './containers/ItemDetailContainer'

function App() {
  return (
    <div>
      <nav style={{display: 'flex', gap: '1rem', marginBottom: '1rem'}}>
        <Link to="/">Inicio</Link>
        <Link to="/category/cafe">Café</Link>
        <Link to="/category/bebidas">Bebidas</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ItemListContainer greeting="Catálogo completo" />} />
        <Route path="/category/:categoryId" element={<ItemListContainer greeting="Filtrado por categoría" />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
      </Routes>
    </div>
  )
}

export default App
