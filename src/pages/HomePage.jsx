
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Post from "../component/Post";

export default function HomePage() {
  const [user, setUser] = useState();
  let navigate = useNavigate();
  let [posts]=useState([
    {content:'This is post 1' , likes:100 , loves:500},
    {content:'This is post 2' , likes:100 , loves:500},
    {content:'This is post 3' , likes:100 , loves:500},
    {content:'This is post 4' , likes:100 , loves:500},
  ]);
  useEffect(() => {
    let userIsLogin = localStorage.getItem("activUser");
    if (userIsLogin) {
      setUser(userIsLogin);
    } else {
      navigate("/");
    }
  }, []);
  let logout = () => {
    localStorage.removeItem("activUser");
    navigate("/");
  };
  return (
    <div className="w-full h-full p-6 flex flex-col gap-3">
      <div>
        <h1 className="text-white mb-5">Welcome {user}</h1>
        <button onClick={logout} className="btn btn-error btn-soft">
          logout
        </button>
      </div>
      <div className="container ">
        {posts.map((el , index)=>{
            return <Post key={index} content={el.content} likes={el.likes} loves={el.loves} />
        })}
      </div>
    </div>
  );
}
