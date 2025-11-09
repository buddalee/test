import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// 元件狀態值
function App() {

  // react 的 hook 語法 更新狀態 設定初始值
  // 這裡宣告了一個狀態 discount，初始值為 999，並提供 setDiscount 這個函式來更新它（使用 React 的 useState Hook，利用解構賦值取得狀態值與更新函式）
  const [discount, setDiscount] = useState(999)
  const todo = ['完成設計方案', '整理資料', '申請加入讀書會', '玩手機']

  const renderTodo = () => {
    return todo.map((item, index) => (
      <li key={index}>{item} <button onClick={() => removeTodo(index)}>刪除</button></li>
    ))
  }

  const onChangeDiscount = e => {
    console.log('折扣數: ', e.target.value)
    setDiscount(e.target.value)
    console.log('輸入完後的 discount: ', e.target.value)
  }

  console.log('有沒有 re-render: ', discount)


  return (
    <> 
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React!！～～～～@@@</h1>
      <div className="card">

        <input value={discount} onChange={onChangeDiscount} />
        <p>
          {discount}
        </p>
        <ul>
          {renderTodo()}
        </ul>
      </div>
    </>
  )
}

export default App
