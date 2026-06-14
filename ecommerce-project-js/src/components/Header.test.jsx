import { it, expect, describe } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import userEvent from '@testing-library/user-event'
import { Header } from './Header'
//test displaying the cart quantity
//test that the link points to the right pages
//test that search navigates to.../?search=...
describe('Header component', () => {
  //access url data
  function Location() {
    const location = useLocation()
    //verify router/search works
    return (<div data-testid="url-path">{location.pathname + location.search}</div>
    )
  }

 it('displays the cart quantity', () => {
    const cart = [
      { productId: '1', quantity: 2 },
      { productId: '2', quantity: 3 }
    ]

    render(
      <MemoryRouter>
        <Header cart={cart} />
      </MemoryRouter>
    )

    expect(screen.getByText('5')).toBeInTheDocument()
  })
it('searches when clicking the search button', async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <Header cart={[]} />
      <Location />
    </MemoryRouter>
  )

  const searchInput = screen.getByPlaceholderText('Search')
  await user.type(searchInput, 'socks')
  //getByRole is a highly recommended locator/query method in testing frameworks like 
  // Playwright and Testing Library that finds elements based on their ARIA roles. 
  // It forces semantic HTML usage and makes tests resilient by 
  // interacting with the page exactly how screen readers do.
  const searchButton = screen.getByRole('button')
  await user.click(searchButton)

  expect(screen.getByTestId('url-path')).toHaveTextContent('/?search=socks')
})

it('searches when pressing Enter', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <Header cart={[]} />
      <Location />
    </MemoryRouter>
  )

  const searchInput = screen.getByPlaceholderText('Search')
    await user.type(searchInput, 'basketball{enter}')

    expect(screen.getByTestId('url-path')).toHaveTextContent('/?search=basketball')
  })
})
