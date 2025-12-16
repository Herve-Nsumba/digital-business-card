export default function Header() {
  return (
    <header>
      <div className="image"></div>
      <h1>Tommy Shelby</h1>
      <p>FrontEnd Developer</p>
      <p>tommyshelby.website</p>
      <div className="buttons">
        <button className="email">
          <span className="email-icon">
            <img src="./src/assets/icons/email.png" alt="" />
          </span>
          Email
        </button>
        <button className="linkedin">
          <span className="link-icon">
            <img src="./src/assets/icons/linkedin.png" alt="" />
          </span>
          LinkedIn
        </button>
      </div>
    </header>
  );
}
