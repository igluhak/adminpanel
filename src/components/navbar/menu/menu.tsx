import "./menu.scss";
import { Link } from "react-router-dom";

const Menu = () => {
    return (
        <div className="menu">
            {/* Main */}
            <div className="item">
                <span className="title">Main</span>
                <Link to="/">
                    <img src="/home.svg" alt="Homepage" />
                    <span className="listItemTitle">Homepage</span>
                </Link>
                <Link to="/users">
                    <img src="/profile.svg" alt="Profile" />
                    <span className="listItemTitle">Profile</span>
                </Link>
            </div>

            {/* Lists */}
            <div className="item">
                <span className="title">Lists</span>
                <Link to="/users">
                    <img src="/user.svg" alt="Users" />
                    <span className="listItemTitle">Users</span>
                </Link>
                <Link to="/products">
                    <img src="/product.svg" alt="Products" />
                    <span className="listItemTitle">Products</span>
                </Link>
                <Link to="/">
                    <img src="/order.svg" alt="Orders" />
                    <span className="listItemTitle">Orders</span>
                </Link>
                <Link to="/">
                    <img src="/post.svg" alt="Posts" />
                    <span className="listItemTitle">Posts</span>
                </Link>
            </div>

            {/* General */}
            <div className="item">
                <span className="title">General</span>
                <Link to="/">
                    <img src="/element.svg" alt="Elements" />
                    <span className="listItemTitle">Elements</span>
                </Link>
                <Link to="/">
                    <img src="/note.svg" alt="Notes" />
                    <span className="listItemTitle">Notes</span>
                </Link>
                <Link to="/">
                    <img src="/form.svg" alt="Forms" />
                    <span className="listItemTitle">Forms</span>
                </Link>
                <Link to="/">
                    <img src="/calendar.svg" alt="Calendar" />
                    <span className="listItemTitle">Calendar</span>
                </Link>
            </div>

            {/* Maintenance */}
            <div className="item">
                <span className="title">Maintenance</span>
                <Link to="/">
                    <img src="/setting.svg" alt="Settings" />
                    <span className="listItemTitle">Settings</span>
                </Link>
                <Link to="/">
                    <img src="/backup.svg" alt="Backups" />
                    <span className="listItemTitle">Backups</span>
                </Link>
            </div>

            {/* Analytics */}
            <div className="item">
                <span className="title">Analytics</span>
                <Link to="/">
                    <img src="/chart.svg" alt="Charts" />
                    <span className="listItemTitle">Charts</span>
                </Link>
                <Link to="/">
                    <img src="/log.svg" alt="Logs" />
                    <span className="listItemTitle">Logs</span>
                </Link>
            </div>
        </div>
    );
};

export default Menu;