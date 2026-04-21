import { useState } from "react";
import { enrollAll } from "../../services/ServicePage";

function EnrollButton({onSuccess} ) {
  const [loading, setLoading] = useState(false);

  const handleEnroll = async () => {
  try {
    setLoading(true);
    const res = await enrollAll();

    console.log("Enroll API:", res.data);

    alert("Enrolled successfully");
    onSuccess && onSuccess();
  } catch (err) {

    console.log(err.response);

    alert(err.response?.data?.message || "Error");
  } finally {
    setLoading(false);
  }
};

  return (
    <button className="button" onClick={handleEnroll} disabled={loading}>
      {loading ? "Enrolling..." : "Enroll All"}
    </button>
  );
}

export default EnrollButton;