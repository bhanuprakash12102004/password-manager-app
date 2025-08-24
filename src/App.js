import './App.css'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      PassWordsList: [],
      websiteInputValue: '',
      passwordInputValue: '',
      usernameInputValue: '',
      showPassword: false,
      searchInputValue: '',
    }
  }
  deleteItem = id => {
    const filteredList = this.state.PassWordsList.filter(each => {
      return each.id !== id
    })
    this.setState({
      PassWordsList: filteredList,
    })
  }
  searchInput = event => {
    this.setState({
      searchInputValue: event.target.value,
    })
  }
  websiteUpdate = event => {
    this.setState({
      websiteInputValue: event.target.value,
    })
  }
  usernameUpdate = event => {
    this.setState({
      usernameInputValue: event.target.value,
    })
  }
  passwordUpdate = event => {
    this.setState({
      passwordInputValue: event.target.value,
    })
  }
  addPassword = event => {
    event.preventDefault()
    const {websiteInputValue, usernameInputValue, passwordInputValue} =
      this.state
    const newList = {
      id: uuidv4(),
      websiteInputValue,
      usernameInputValue,
      passwordInputValue,
    }
    this.setState(prev => ({
      PassWordsList: [...prev.PassWordsList, newList],
      websiteInputValue: '',
      usernameInputValue: '',
      passwordInputValue: '',
    }))
  }
  colorsList = [
    '#9ba9eb',
    '#c3caea',
    '#5763a5',
    '#f8fafc',
    '#454f84',
    '#0b69ff',
    '#94a3b8',
    '#b6c3ca',
    '#7683cb',
    '#f59e0b',
    '#10b981',
    '#f97316',
    '#14b8a6',
    '#b91c1c',
    '#ffffff',
    '#0ea5e9',
    '#64748b',
  ]

  render() {
    const {
      PassWordsList,
      websiteInputValue,
      passwordInputValue,
      usernameInputValue,
      searchInputValue,
      showPassword,
    } = this.state

    const filterdList = PassWordsList.filter(each => {
      return each.websiteInputValue
        .toLowerCase()
        .includes(searchInputValue.toLocaleLowerCase())
    })
    return (
      <div className="main-background">
        <img
          className="password-manager-image"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
        />
        <div className="add-password-section">
          <div className="add-password">
            <h1 className="heading-add-pass">Add New Password</h1>
            <form onSubmit={this.addPassword}>
              <div className="row">
                <div className="logo-container">
                  <img
                    className="logo"
                    alt="website"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  />
                </div>
                <div>
                  <input
                    onChange={this.websiteUpdate}
                    value={websiteInputValue}
                    className="input"
                    placeholder="Enter Website"
                    type="text"
                  />
                </div>
              </div>
              <div className="row">
                <div className="logo-container">
                  <img
                    className="logo"
                    alt="username"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  />
                </div>
                <div>
                  <input
                    onChange={this.usernameUpdate}
                    value={usernameInputValue}
                    className="input"
                    placeholder="Enter Username"
                    type="text"
                  />
                </div>
              </div>
              <div className="row">
                <div className="logo-container">
                  <img
                    className="logo"
                    alt="password"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  />
                </div>
                <div>
                  <input
                    onChange={this.passwordUpdate}
                    value={passwordInputValue}
                    className="input"
                    placeholder="Enter Password"
                    type="password"
                  />
                </div>
              </div>

              <div className="form-footer">
                <button type="submit" className="add-button">
                  Add
                </button>
              </div>
            </form>
          </div>
          <img
            className="mar"
            alt="password manager"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
          />
        </div>
        <div className="your-password-section">
          <div className="roww">
            <div className="balance">
              <h1 className="heading-add-pass">Your Passwords</h1>
              <p className="passwordCount">{PassWordsList.length}</p>
            </div>
            <div className="search-container">
              <div className="containerr">
                <img
                  className="search-image"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                />
              </div>

              <input
                type="search"
                placeholder="Search"
                value={searchInputValue}
                onChange={this.searchInput}
                className="inputEl"
              />
            </div>
          </div>
          <hr className="hr" />
          <div className="show-pass">
            <input
              type="checkbox"
              id="showPass"
              onChange={event =>
                this.setState({showPassword: event.target.checked})
              }
            />
            <label htmlFor="showPass">Show Passwords</label>
          </div>
          {PassWordsList.length !== 0 && (
            <ul className="password-list-container">
              {filterdList.map(each => {
                const randomColor =
                  this.colorsList[
                    Math.floor(Math.random() * this.colorsList.length)
                  ]

                const {
                  usernameInputValue,
                  websiteInputValue,
                  passwordInputValue,
                  id,
                } = each
                return (
                  <li key={each.id} className="each-pass-cont">
                    <div
                      style={{backgroundColor: randomColor}}
                      className="website-first"
                    >
                      {websiteInputValue[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="website">{websiteInputValue}</p>
                      <p className="username">{usernameInputValue}</p>
                      {showPassword ? (
                        <p className="password">{passwordInputValue}</p>
                      ) : (
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                          alt="stars"
                          className="stars"
                        />
                      )}
                    </div>
                    <button
                      onClick={() => this.deleteItem(id)}
                      className="deleteButton"
                      type="button"
                      data-testid="delete"
                    >
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                        alt="delete"
                        className="delete-icon"
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
          {filterdList.length === 0 && (
            <div className="no-password-cont">
              <img
                alt="no passwords"
                className="passwordImage"
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              />
              <p className="heading-add-pass">No Passwords</p>
            </div>
          )}
        </div>
      </div>
    )
  }
}
export default App
