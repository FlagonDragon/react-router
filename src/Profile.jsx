import { useParams } from "react-router";
import DefaultProfile from "./DefaultProfile";
import Spinach from "./Spinach";
import Popeye from "./Popeye";
import Coffee from "./Coffee";
import Doughnuts from "./Doughnuts";

const Profile = () => {
  const { name } = useParams();

  return (
    <div>
      <h1>Hello from profile page!</h1>
      <p>So, how are you?</p>
      <hr />
      <h2>The profile visited is here:</h2>
      {name === "popeye" ? (
        <Popeye />
      ) : name === "spinach" ? (
        <Spinach />
      ) : name === "doughnuts" ? (
        <Doughnuts />
      ) : name === "coffee" ? (
        <Coffee />
      ) : (
        <DefaultProfile />
      )}
    </div>
  );
};

export default Profile;
