const pkrFormatter = new Intl.NumberFormat('en-PK', {
  maximumFractionDigits: 0,
})

const formatCurrency = (amount) => `PKR ${pkrFormatter.format(amount)}`

export default formatCurrency
