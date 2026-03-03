import { render, screen } from '@testing-library/react'
import App from './App'

describe('App component', () => {

  test('renders main heading', () => {
    render(<App />)

    const heading = screen.getByRole('heading')
    expect(heading).toBeInTheDocument()
  })

  test('renders login button if exists', () => {
    render(<App />)

    const button = screen.queryByRole('button')
    if (button) {
      expect(button).toBeInTheDocument()
    }
  })

})