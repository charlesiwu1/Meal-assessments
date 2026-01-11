import { useState } from "react";
import { FaSignInAlt } from "react-icons/fa";

export default function formA() {
  const [email, setEmail] = useState();
  const [emailValid, setEmailValid] = useState();
  const [password, setPassword] = useState();
  const [passwordValid, setpasswordValid] = useState();

  const validateEmail = (value) => {
    const isValid = /^[^\s]+@[^\s@]+\.[^\s@]+$/.test(value);
    setEmailValid(isValid);
    return isValid;
  };

  const validatePassword = (value) => {
    const isValid = /^(?=.*[A-za-z])(?=.*\d)[A-za-z\d]{8.}$/.test(value);
    setpasswordValid(isValid);
    return isValid;
  };

  //  for loginForm
  function handleSubmit(event) {
    event.preventDefault();

    const isEmailOk = validateEmail(email);
    const isPasswordOk = validatePassword(password);
  }

  return (
    <div>
      <form className='loginForm' onSubmit={handleSubmit}>
        <div className='formHeader'>
          <h1 className='login-heading'>Login</h1>
          <p>Welcome to Denton Future</p>
        </div>

        <div className='inputWrapper'>
          <label htmlFor='email'>Email</label>
          <input
            type='email'
            id='email'
            placeholder='e.g. john@gmail.com'
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              validateEmail(e.target.value);
            }}
          />
          {emailValid === false && email.trim() !== "" && (
            <span className='error'>The email format is not valid</span>
          )}
        </div>

        <div className='inputWrapper'>
          <label htmlFor='password'>Password</label>
          <input
            type='password'
            id='password'
            placeholder='Enter your password here....'
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              validatePassword(e.target.value);
            }}
          />
          {passwordValid === false &&
            password.trim() !== "" &&
            password.length <= 8 && (
              <span className='error'>
                Your password must be at least 8 characters long and include
                both letters and numbers.
              </span>
            )}
        </div>

        <button>
          Login
          <FaSignInAlt style={{ verticalAlign: "middle", marginLeft: "8px" }} />
        </button>
      </form>
    </div>
  );
}
