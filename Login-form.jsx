import React, { Component } from "react";

class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: "login",
      loginEmail: "",
      loginPassword: "",
      signupName: "",
      signupEmail: "",
      signupPassword: "",
      message: "",
      messageType: "",
    };
    this.handleLoginSubmit = this.handleLoginSubmit.bind(this);
    this.handleSignupSubmit = this.handleSignupSubmit.bind(this);
    this.switchTab = this.switchTab.bind(this);
  }

  switchTab(tab) {
    this.setState({ activeTab: tab, message: "", messageType: "" });
  }

  handleLoginSubmit(e) {
    e.preventDefault();
    var email = this.state.loginEmail.trim();
    var pass = this.state.loginPassword;
    if (email && pass.length >= 6) {
      this.setState({ message: "Logged in successfully! Redirecting...", messageType: "success" });
    } else {
      this.setState({ message: "Please enter a valid email and password (min 6 chars).", messageType: "error" });
    }
  }

  handleSignupSubmit(e) {
    e.preventDefault();
    var name = this.state.signupName.trim();
    var email = this.state.signupEmail.trim();
    var pass = this.state.signupPassword;
    if (name && email && pass.length >= 6) {
      this.setState({ message: "Account created! Welcome to MIMIC.", messageType: "success" });
    } else {
      this.setState({ message: "Fill all fields. Password must be at least 6 characters.", messageType: "error" });
    }
  }

  render() {
    var s = this.state;

    return (
      <div style={styles.page}>
        <div style={styles.box}>
          <div style={styles.logoWrap}>
            <span style={styles.logo}>MIMI<span style={{ color: "#e8603c" }}>C</span></span>
          </div>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.sub}>Login or create your MIMIC account</p>

          <div style={styles.tabRow}>
            <button
              style={s.activeTab === "login" ? { ...styles.tabBtn, ...styles.tabActive } : styles.tabBtn}
              onClick={function () { this.switchTab("login"); }.bind(this)}
            >
              Login
            </button>
            <button
              style={s.activeTab === "signup" ? { ...styles.tabBtn, ...styles.tabActive } : styles.tabBtn}
              onClick={function () { this.switchTab("signup"); }.bind(this)}
            >
              Sign Up
            </button>
          </div>

          {s.activeTab === "login" && (
            <form onSubmit={this.handleLoginSubmit}>
              <div style={styles.fGroup}>
                <label style={styles.label}>Email</label>
                <input
                  style={styles.input}
                  type="email"
                  placeholder="you@email.com"
                  value={s.loginEmail}
                  onChange={function (e) { this.setState({ loginEmail: e.target.value }); }.bind(this)}
                />
              </div>
              <div style={styles.fGroup}>
                <label style={styles.label}>Password</label>
                <input
                  style={styles.input}
                  type="password"
                  placeholder="Enter password"
                  value={s.loginPassword}
                  onChange={function (e) { this.setState({ loginPassword: e.target.value }); }.bind(this)}
                />
              </div>
              <button type="submit" style={styles.submitBtn}>Login</button>
            </form>
          )}

          {s.activeTab === "signup" && (
            <form onSubmit={this.handleSignupSubmit}>
              <div style={styles.fGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Your name"
                  value={s.signupName}
                  onChange={function (e) { this.setState({ signupName: e.target.value }); }.bind(this)}
                />
              </div>
              <div style={styles.fGroup}>
                <label style={styles.label}>Email</label>
                <input
                  style={styles.input}
                  type="email"
                  placeholder="you@email.com"
                  value={s.signupEmail}
                  onChange={function (e) { this.setState({ signupEmail: e.target.value }); }.bind(this)}
                />
              </div>
              <div style={styles.fGroup}>
                <label style={styles.label}>Password</label>
                <input
                  style={styles.input}
                  type="password"
                  placeholder="Min 6 characters"
                  value={s.signupPassword}
                  onChange={function (e) { this.setState({ signupPassword: e.target.value }); }.bind(this)}
                />
              </div>
              <button type="submit" style={styles.submitBtn}>Create Account</button>
            </form>
          )}

          {s.message !== "" && (
            <p style={s.messageType === "success" ? styles.msgSuccess : styles.msgError}>
              {s.message}
            </p>
          )}
        </div>
      </div>
    );
  }
}

const styles = {
  page: { minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "#f7f5f2" },
  box: { background: "#fff", border: "1px solid #e0ddd8", borderRadius: "8px", padding: "2.5rem", width: "100%", maxWidth: "420px" },
  logoWrap: { textAlign: "center", marginBottom: "6px" },
  logo: { fontFamily: "Syne, sans-serif", fontSize: "1.6rem", fontWeight: "700" },
  title: { fontFamily: "Syne, sans-serif", fontSize: "1.3rem", fontWeight: "700", textAlign: "center", marginBottom: "4px" },
  sub: { fontSize: "0.82rem", color: "#888", textAlign: "center", marginBottom: "1.5rem" },
  tabRow: { display: "flex", border: "1px solid #e0ddd8", borderRadius: "4px", overflow: "hidden", marginBottom: "1.5rem" },
  tabBtn: { flex: "1", padding: "8px", background: "none", border: "none", fontSize: "0.82rem", cursor: "pointer", color: "#888" },
  tabActive: { background: "#1c1c1c", color: "#fff" },
  fGroup: { marginBottom: "1rem" },
  label: { display: "block", fontSize: "0.72rem", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" },
  input: { width: "100%", border: "1px solid #e0ddd8", borderRadius: "4px", padding: "8px 10px", fontSize: "0.86rem", background: "#f7f5f2", outline: "none" },
  submitBtn: { width: "100%", background: "#1c1c1c", color: "#fff", border: "none", padding: "10px", borderRadius: "4px", fontSize: "0.88rem", fontWeight: "500", cursor: "pointer", marginTop: "6px" },
  msgSuccess: { fontSize: "0.78rem", textAlign: "center", marginTop: "1rem", padding: "8px", borderRadius: "4px", background: "#e8f5e9", color: "#2e7d32" },
  msgError: { fontSize: "0.78rem", textAlign: "center", marginTop: "1rem", padding: "8px", borderRadius: "4px", background: "#fdecea", color: "#c62828" },
};

export default LoginForm;