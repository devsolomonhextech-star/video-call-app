import { useEffect, useState } from "react";

import { formatDate, formatTime } from "../utils";

export default function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="text-right hidden sm:block">
      <p className="text-sm font-semibold text-gray-700">{formatTime(now)}</p>
      <p className="text-xs text-gray-400">{formatDate(now)}</p>
    </div>
  );
}

