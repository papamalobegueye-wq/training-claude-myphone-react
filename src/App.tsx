import './App.css'
import Counter from './components/Counter';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <section id='center'>
      <h1>Mon premier projet React🚀</h1>
      <Counter label="Clics simple" initialValue={0} />
      <Counter label="Clics en partant de 10" initialValue={10} />
      
    </section>
  )
}
export default App
