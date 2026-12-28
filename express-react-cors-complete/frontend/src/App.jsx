import { useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function getUsers() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:3200/");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched user:", data);
      setUser(data);
    } catch (err) {
      console.error("Error in getting user:", err);
      setError("Failed to fetch data. check port 3200.");
    } finally {
      setLoading(false);
    }
  }

  // function handleReset() {
  //   setUser(null);
  //   setError(null);
  // }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>User Data</h1>
        {/* <p style={styles.subtitle}>Click the button below to fetch data from the Node API.</p> */}

        <div style={styles.buttonGroup}>
          <button
            onClick={getUsers}
            // disabled={loading}
            style={{
              ...styles.primaryBtn,
              ...(loading ? styles.disabledBtn : {})
            }}
          >
            {loading ? "Loading..." : "Get User Data"}
          </button>

          {/* {(user || error) && (
            <button onClick={handleReset} style={styles.secondaryBtn}>
              Reset
            </button>
          )} */}
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {user && (
          <div style={styles.dataBox}>
            <p style={styles.row}><strong>Name:</strong> {user.name}</p>
            <p style={styles.row}><strong>Age:</strong> {user.age}</p>
            <p style={styles.row}><strong>City:</strong> {user.city}</p>
            <p style={styles.row}><strong>State:</strong> {user.state}</p>
            <p style={styles.row}><strong>Country:</strong> {user.country}</p>
            <p style={{ ...styles.row, marginBottom: 0 }}><strong>Email:</strong> {user.email}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "system-ui, -apple-system, sans-serif",
    padding: "20px",
    margin: 0
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "28px 32px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
    width: "100%",
    maxWidth: "400px"
  },
  title: {
    margin: "0 0 6px 0",
    fontSize: "24px",
    color: "#111827"
  },
  subtitle: {
    margin: "0 0 20px 0",
    fontSize: "14px",
    color: "#6b7280"
  },
  buttonGroup: {
    display: "flex",
    gap: "10px"
  },
  primaryBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer"
  },
  disabledBtn: {
    backgroundColor: "#93c5fd",
    cursor: "not-allowed"
  },
  secondaryBtn: {
    backgroundColor: "#e5e7eb",
    color: "#374151",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer"
  },
  error: {
    marginTop: "16px",
    marginBottom: 0,
    color: "#dc2626",
    fontSize: "14px"
  },
  dataBox: {
    marginTop: "20px",
    padding: "16px",
    backgroundColor: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "6px"
  },
  row: {
    margin: "0 0 8px 0",
    fontSize: "15px",
    color: "#1f2937"
  }
};

export default App;
