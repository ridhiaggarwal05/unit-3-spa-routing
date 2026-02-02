import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

/* ---------- Experiment Pages ---------- */
function Exp1() {
  return (
    <>
      <h3>Experiment 1: Basic Client-Side Routing</h3>

      <nav style={{ marginBottom: "15px" }}>
        <Link to="/exp1/home" style={{ marginRight: "15px" }}>
          Home
        </Link>
        <Link to="/exp1/about">About</Link>
      </nav>

      <Routes>
        <Route path="home" element={<h4>Home Page</h4>} />
        <Route path="about" element={<h4>About Page</h4>} />
      </Routes>
    </>
  );
}


function Exp2() {
  return (
    <>
      <h3>Experiment 2: Navigation Using Link</h3>
      <p>Navigation using Link component without page reload.</p>

      <nav style={{ marginBottom: "15px" }}>
        <Link to="/exp2/page1" style={{ marginRight: "15px" }}>
          Page 1
        </Link>
        <Link to="/exp2/page2">
          Page 2
        </Link>
      </nav>

      <Routes>
        <Route path="page1" element={<h4>Page 1 Content</h4>} />
        <Route path="page2" element={<h4>Page 2 Content</h4>} />
      </Routes>
    </>
  );
}


function Exp3() {
  return (
    <>
      <h3>Experiment 3: Multi-Page SPA Using Routing</h3>
      <p>Routing between Dashboard and Profile pages.</p>

      <nav style={{ marginBottom: "15px" }}>
        <Link to="/exp3/dashboard" style={{ marginRight: "15px" }}>
          Dashboard
        </Link>
        <Link to="/exp3/profile">
          Profile
        </Link>
      </nav>

      <Routes>
        <Route path="dashboard" element={<h4>Dashboard Page</h4>} />
        <Route path="profile" element={<h4>Profile Page</h4>} />
      </Routes>
    </>
  );
}


function Exp4() {
  return (
    <>
      <h3>Experiment 4: Default & Fallback Route</h3>
      <p>
        This experiment demonstrates handling of invalid URLs using a
        wildcard (*) route.
      </p>
      <p>
        If the user enters an undefined path, a <b>404 Page Not Found</b> message
        is displayed.
      </p>
    </>
  );
}



function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", backgroundColor: "#0f0f0f" }}>

        {/* ===== HEADER ===== */}
        <h1
          style={{
            textAlign: "center",
            color: "white",
            padding: "30px 0",
            margin: 0
          }}
        >
          Unit–3: Implementing Routing in Single Page Applications (SPA)
        </h1>

        {/* ===== BUTTON BAR ===== */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            paddingBottom: "30px"
          }}
        >
          <Link to="/exp1"><button style={btnStyle}>Experiment 1</button></Link>
          <Link to="/exp2"><button style={btnStyle}>Experiment 2</button></Link>
          <Link to="/exp3"><button style={btnStyle}>Experiment 3</button></Link>
          <Link to="/exp4"><button style={btnStyle}>Experiment 4</button></Link>
        </div>

        {/* ===== CONTENT BOX ===== */}
        <div
          style={{
            backgroundColor: "white",
            width: "80%",
            margin: "0 auto",
            padding: "25px",
            borderRadius: "8px",
            minHeight: "200px"
          }}
        >
          <Routes>
  <Route path="/" element={<Exp1 />} />
  <Route path="/exp1/*" element={<Exp1 />} />
  <Route path="/exp2/*" element={<Exp2 />} />
  <Route path="/exp3/*" element={<Exp3 />} />
  <Route path="/exp4" element={<Exp4 />} />

  {/* GLOBAL FALLBACK */}
  <Route path="*" element={<h3>404 - Page Not Found</h3>} />
</Routes>

        </div>

      </div>
    </BrowserRouter>
  );
}

/* ---------- Button Style ---------- */
const btnStyle = {
  padding: "12px 40px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  backgroundColor: "white",
  fontWeight: "bold"
};

export default App;
