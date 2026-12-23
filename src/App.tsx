import heroImage from './assets/hero.png'

export default function App() {
  return (
    <>
      <img src={heroImage} alt="Hero" style={{ width: '200px', height: '200px' }} />
      <h1>Hello World</h1>
      <button style={{ backgroundColor: 'red', color: 'white', padding: '10px 20px', borderRadius: '5px' }}>
        按鈕
      </button>
    </>
  )
}
