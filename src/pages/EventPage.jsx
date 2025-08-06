import { useRef } from "react";
import { useTrailContext } from "../context/EventContext";
import { Link } from "react-router-dom";
import Input from "../components/InputBar";

function EventPage() {
  // const [eventt, seteventt] = useState("");
  const eventt = useRef(null);
  //const [manager, setmanager] = useState("");
  const manager = useRef(null);

  const { setData, data } = useTrailContext();

  const handleSave = () => {
    let eve = eventt.current.value;
    let man = manager.current.value;

    if (eve.trim() && man.trim()) {
      setData({
        eventName: eve.trim(),
        organizerName: man.trim(),
      });

      eventt.current.value = "";
      manager.current.value = "";
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center">
      <div className="card mt-5 p-5" style={{ width: "600px" }}>
        <div className="mb-3">
          <label>Event Name:</label>
          <Input placeholder="Event Name" ref={eventt} />
        </div>
        <div className="mb-3">
          <label>Organizer Name:</label>
          <Input placeholder="Organizer Name" ref={manager} />
        </div>

        <div className="mt-2 d-flex justify-content-end">
          <button
            className="btn btn-dark"
            style={{ width: "200px" }}
            onClick={handleSave}
          >
            Save Event info
          </button>
        </div>

        {data.eventName && (
          <div className="mt-2">
            <ul>
              <li>
                <span> Event Name:</span> {data.eventName}
              </li>
            </ul>
          </div>
        )}

        {data.organizerName && (
          <p>
            <span> Organizer Name:</span> {data.organizerName}
          </p>
        )}

        <div className="mt-3 text-end">
          <Link to="/" className="btn btn-link">
            Back to Check in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventPage;
