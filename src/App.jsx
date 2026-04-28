import { useState } from 'react'
import './index.css'

function App() {
  const [value, setValue] = useState('')
  const [list, setList] = useState([])
  const [error, setError] = useState('')

  const onInputButtonClick = () => {
    const promptValue = prompt()
    if (promptValue && promptValue.length < 3) {
      setError('Введенное значение должно содержать минимум 3 символа')
    } else if (promptValue) {
      setValue(promptValue)
      setError('')
    }
  }

  const onAddButtonClick = () => {
    const newItem = {
      id: Date.now(),
      value,
      createdAt: new Date().toLocaleString('ru-RU')
    }
    setList([...list, newItem])
    setValue('')
    setError('')
  }

  const isValueValid = value.length >= 3

  return (
    <div className="app">
      <h1 className="page-heading">Ввод значения</h1>
      <p className="no-margin-text">
        Текущее значение <code>value</code>: "<output className="current-value">{value}</output>"
      </p>
      {error !== '' && <div className="error">{error}</div>}
      <div className="buttons-container">
        <button className="button" onClick={onInputButtonClick}>Ввести новое</button>
        <button className="button" onClick={onAddButtonClick} disabled={!isValueValid}>
          Добавить в список
        </button>
      </div>
      <div className="list-container">
        <h2 className="list-heading">Список:</h2>
        {list.length === 0 ? (
          <p className="no-margin-text">Нет добавленных элементов</p>
        ) : (
          <ul className="list">
            {list.map((item) => (
              <li key={item.id} className="list-item">
                {item.value} ({item.createdAt})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App