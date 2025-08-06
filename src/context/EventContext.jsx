import { createContext, useContext, useState } from "react";

const TrailContext = createContext();

export const TrailProvider = ({ children }) => {
  const [data, setData] = useState({
    eventName: "",
    organizerName: "",
  });

  return (
    <TrailContext.Provider value={{ data, setData }}>
      {children}
    </TrailContext.Provider>
  );
};

export const useTrailContext = () => useContext(TrailContext);
