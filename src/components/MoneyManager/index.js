import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

class MoneyManager extends Component {
  transactionTypeOptions = [
    {
      optionId: 'INCOME',
      displayText: 'Income',
    },
    {
      optionId: 'EXPENSES',
      displayText: 'Expenses',
    },
  ]

  state = {
    transactionsList: [],
    title: '',
    amount: '',
    type: 'INCOME',
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onSelect = event => {
    this.setState({type: event.target.value})
  }

  onClickAdd = event => {
    event.preventDefault()

    const {title, amount, type} = this.state

    if (title === '' || amount === '') {
      return
    }

    const newTransaction = {
      id: uuidv4(),
      title,
      amount: parseInt(amount),
      type,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      title: '',
      amount: '',
      type: 'INCOME',
    }))
  }

  onDeleteTransaction = id => {
    this.setState(prevState => ({
      transactionsList: prevState.transactionsList.filter(
        each => each.id !== id,
      ),
    }))
  }

  render() {
    const {transactionsList, title, amount, type} = this.state

    const income = transactionsList
      .filter(each => each.type === 'INCOME')
      .reduce((acc, curr) => acc + curr.amount, 0)

    const expenses = transactionsList
      .filter(each => each.type === 'EXPENSES')
      .reduce((acc, curr) => acc + curr.amount, 0)

    const balance = income - expenses

    return (
      <div className="bg-container">
        <div className="user-name-container">
          <h3>Hi, Richard</h3>
          <p>
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>

        <div className="card-container">
          <MoneyDetails balance={balance} income={income} expenses={expenses} />
        </div>

        <div className="form-history-container">
          <div className="form-container">
            <form onSubmit={this.onClickAdd}>
              <h1 className="form-heading">Add Transaction</h1>

              <label htmlFor="title">TITLE</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={this.onChangeTitle}
              />

              <label htmlFor="amount">AMOUNT</label>
              <input
                type="text"
                id="amount"
                value={amount}
                onChange={this.onChangeAmount}
              />

              <label htmlFor="type">TYPE</label>
              <select value={type} onChange={this.onSelect}>
                {this.transactionTypeOptions.map(each => (
                  <option key={each.optionId} value={each.optionId}>
                    {each.displayText}
                  </option>
                ))}
              </select>

              <button type="submit" className="add-button">
                Add
              </button>
            </form>
          </div>

          <div className="history-container">
            <h1 className="form-heading">History</h1>

            <div className="history-header">
              <p>Title</p>
              <p>Amount</p>
              <p>Type</p>
            </div>

            <ul className="transaction-list">
              {transactionsList.map(each => (
                <TransactionItem
                  key={each.id}
                  transactionDetails={each}
                  onDeleteTransaction={this.onDeleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
