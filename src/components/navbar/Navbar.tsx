import "./navbar.scss";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/logo.svg" alt="Logo" />
        <span>Ivanapp</span>
      </div>

      <div className="icons">
        <img src="/search.svg" alt="Search" className="icon" />
        <img src="/app.svg" alt="App" className="icon" />
        <img src="/expand.svg" alt="Expand" className="icon" />
        
        <div className="notifications">
          <img src="/notifications.svg" alt="Notifications" />
          <span>1</span>
        </div>
        
        <div className="user">
          <img src="/user.svg" alt="User" />
          <span>Ivan</span>
        </div>
        
        <img src="/settings.svg" alt="Settings" className="icon" />
      </div>
    </nav>
  );
};

export default Navbar;
