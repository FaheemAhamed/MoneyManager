import './index.css'

const MoneyDetails = props => {
  const {balance, income, expenses} = props

  return (
    <div className="cards-container">
      <div className="balance card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
          alt="balance"
          className="card-image"
        />
        <div className="card-data">
          <p className="card-title">Your Balance</p>
          <p className="card-value" data-testid="balanceAmount">
            {balance}
          </p>
        </div>
      </div>

      <div className="income card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
          alt="income"
          className="card-image"
        />
        <div className="card-data">
          <p className="card-title">Your Income</p>
          <p className="card-value" data-testid="incomeAmount">
            {income}
          </p>
        </div>
      </div>

      <div className="expenses card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
          alt="expenses"
          className="card-image"
        />
        <div className="card-data">
          <p className="card-title">Your Expenses</p>
          <p className="card-value" data-testid="expensesAmount">
            {expenses}
          </p>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails
