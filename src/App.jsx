import './App.css'
import Lista from './componentes/Lista'

export default function App() {

  const meusItens = ['Deoxys (Forma Defensiva)', 'Carbink', 'Scrafty', 'Jellicent', 'Corviknight', 'Zygarde','Kyogre Primitivo', 'Eternatus', 'Groudon Primitivo','Giratina']

  return (
    <div>
     
      <Lista itens = {meusItens}/>
      <Lista itens={[]}/>
    </div>
  )
}

