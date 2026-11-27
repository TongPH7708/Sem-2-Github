import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LocalStorageExample from './examples/LocalStorageExamples.jsx'
import StorageExample from './examples/StorageExamples.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LocalStorageExample />
  </StrictMode>,
)
