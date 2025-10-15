import React, { useState } from "react";

function CreateAccountView(props) {
  const icons = {
    email:
      "https://static.vecteezy.com/system/resources/thumbnails/006/697/974/small_2x/mail-email-icon-template-black-color-editable-mail-email-icon-symbol-flat-illustration-for-graphic-and-web-design-free-vector.jpg",
    password:
      "https://icons.veryicon.com/png/o/miscellaneous/remitting-country-linear-icon/password-148.png"
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleCreateAccountACB() {
    if (!email || !password) {
      alert("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
    }

    props.onCreateAccount(email, password);
  }

  return (
    <div className="container">
      <div className="header">
        <div className="text">Sign Up</div>
        <div className="boundary"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={icons.email} alt="Email Icon" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="input">
          <img src={icons.password} alt="Password Icon" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>
      <div className="submit_container">
        <div className="submit" onClick={handleCreateAccountACB}>
          Create Account
        </div>
        <div className="submit" onClick={props.backToWelcome}>
          Back
        </div>
      </div>
    </div>
  );
}

export { CreateAccountView };
