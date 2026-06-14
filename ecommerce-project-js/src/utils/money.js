export function formatMoney(amountCents) {
    const dollars = (Math.abs(amountCents) / 100).toFixed(2)

    if (amountCents < 0) {
        return `-$${dollars}`
    }
    return `$${dollars}`
}