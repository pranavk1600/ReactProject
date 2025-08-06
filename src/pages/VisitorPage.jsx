import { useRef, useState } from "react";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTrailContext } from "../context/EventContext";
import Input from "../components/InputBar";

function VisitorPage() {
  // const [name, setName] = useState("");
  const [wel, setWel] = useState([]);
  const { data } = useTrailContext();
  const name = useRef(null);

  const handleCheckIn = () => {
    console.log(name.current.value);
    let nameValue = name.current.value;

    if (nameValue.trim() !== "") {
      setWel([...wel, nameValue.trim()]);
    }

    name.current.value = "";
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-5" style={{ height: "auto", width: "600px" }}>
        <div className="mb-3 d-flex align-items-center justify-content-center">
          <FaUser className="me-2" />
          <label>Enter your name:</label>
        </div>

        <div className="input-group mb-3">
          <Input ref={name} placeholder="Your Name" />

          <button className="btn btn-outline-primary" onClick={handleCheckIn}>
            Check in
          </button>
        </div>

        {wel.length > 0 && (
          <div>
            <ul>
              {wel.map((visitor, index) => (
                <li key={index}>Welcome, {visitor}!</li>
              ))}
            </ul>
          </div>
        )}

        <ul>
          <li>Event: {data.eventName}</li>
        </ul>
        <p>Organizer: {data.organizerName}</p>

        <div className="mt-3 text-end">
          <Link to="/event" className="btn btn-link">
            Go to Event Info
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VisitorPage;
