import React, { Component } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import './index.css'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('React Error:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <pre style={{
          background: '#160000',
          color: '#ff7777',
          padding: '20px',
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
          fontSize: '14px'
        }}>
          REACT ERROR:{'\n\n'}
          {this.state.error.stack || this.state.error.message}
        </pre>
      )
    }

    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </ErrorBoundary>
)
