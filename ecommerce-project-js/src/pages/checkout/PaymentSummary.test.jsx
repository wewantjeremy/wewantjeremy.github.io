/*import { it, expect, describe, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { PaymentSummary } from './PaymentSummary'
import { OrderSummary } from './OrderSummary'
import userEvent from '@testing-library/user-event';
import axios from 'axios'

vi.mock('axios')
const paymentSummary = {
  totalItems: 3,
  productCostCents: 4090,
  shippingCostCents: 499,
  totalCostBeforeTaxCents: 4589,
  taxCents: 459,
  totalCostCents: 5048
}
describe('PaymentSummary component', () => {
  //tell your test component what page you're on
  function Location() {
    const location = useLocation() //react router hook returns an object that has the url path
    return <div data-testid="url-path">{location.pathname}</div> //return the current path
  }
  it('places the order', async () => {
    const user = userEvent.setup()

    const loadCart = vi.fn() //fake version of the function testing how many times it was called and what it recieved as arguments
    axios.post.mockResolvedValue({}) //return a promise from a fake api call
    render(
      //memory allows it to go between pages, location finds a url
      //paymentSummary and loadCart are props (argments) you can find in PaymentSummary function PaymentSummary.jsx
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary}
          loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    )

    const placeOrderButton = screen.getByText('Place your order')
    await user.click(placeOrderButton)

    expect(axios.post).toHaveBeenCalledWith('/api/orders')
    expect(loadCart).toHaveBeenCalled()
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders')
  })
  it('displays payment summary correctly', () => {


    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} />
      </MemoryRouter>
    )
    screen.debug()
    expect(screen.getByText('Payment Summary')).toBeInTheDocument()
    expect(screen.getByText('Items (3):')).toBeInTheDocument()
    expect(screen.getByText('$40.90')).toBeInTheDocument()
    expect(screen.getByText('$4.99')).toBeInTheDocument()
    expect(screen.getByText('$45.89')).toBeInTheDocument()
    expect(screen.getByText('$4.59')).toBeInTheDocument()
    expect(screen.getByText('$50.48')).toBeInTheDocument()
  })
}) */