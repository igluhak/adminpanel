import "./topBox.scss";
import { topDealUsers } from "../../data";

interface User {
  id: number;
  name: string;
  email: string;
  img: string;
  amount: string;
}

const TopBox = () => {
  return (
    <div className="topBox">
      <h1>Top Deals</h1>
      <div className="list">
        {(topDealUsers as unknown as User[]).map((user) => (
          <div className="listItem" key={user.id}>
            <img src={user.img} alt={user.name} />
            <div className="userInfo">
              <span className="name">{user.name}</span>
              <span className="email">{user.email}</span>
            </div>
            <span className="amount">{user.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopBox;
