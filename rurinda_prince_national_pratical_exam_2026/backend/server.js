const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const session = require("express-session");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: "hrms_secret",
    resave: false,
    saveUninitialized: false,
  })
);

// DATABASE
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "HRMS",
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("Database Connected");
});


// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { UserName, Password } = req.body;

  db.query(
    "SELECT * FROM Users WHERE UserName=? AND Password=?",
    [UserName, Password],
    (err, result) => {
      if (err) return res.json(err);

      if (result.length > 0) {
        req.session.user = result[0];
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    }
  );
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});


// ================= DEPARTMENTS =================
app.get("/departments", (req, res) => {
  db.query("SELECT * FROM Department", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.post("/departments", (req, res) => {
  const { DepartName } = req.body;
  db.query(
    "INSERT INTO Department(DepartName) VALUES(?)",
    [DepartName],
    (err, result) => {
      if (err) return res.json(err);
      res.json(result);
    }
  );
});

app.delete("/departments/:id", (req, res) => {
  db.query(
    "DELETE FROM Department WHERE DepartID=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json(result);
    }
  );
});


// ================= POSITIONS =================
app.get("/positions", (req, res) => {
  db.query("SELECT * FROM Positions", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.post("/positions", (req, res) => {
  const { PosName, RequiredQualification } = req.body;

  db.query(
    "INSERT INTO Positions(PosName, RequiredQualification) VALUES(?,?)",
    [PosName, RequiredQualification],
    (err, result) => {
      if (err) return res.json(err);
      res.json(result);
    }
  );
});


// ================= EMPLOYEES =================
app.get("/employees", (req, res) => {
  const sql = `
    SELECT e.*, d.DepartName, p.PosName
    FROM Employee e
    JOIN Department d ON e.DepartID=d.DepartID
    JOIN Positions p ON e.PosID=p.PosID
  `;

  db.query(sql, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.post("/employees", (req, res) => {
  const {
    EmpFirstName,
    EmpLastName,
    EmpGender,
    EmpDateOfBirth,
    EmpEmail,
    EmpTelephone,
    EmpAddress,
    EmpHireDate,
    EmpStatus,
    DepartID,
    PosID
  } = req.body;

  const sql = `
    INSERT INTO Employee(
      EmpFirstName, EmpLastName, EmpGender,
      EmpDateOfBirth, EmpEmail, EmpTelephone,
      EmpAddress, EmpHireDate, EmpStatus,
      DepartID, PosID
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?)
  `;

  db.query(sql,
    [
      EmpFirstName,
      EmpLastName,
      EmpGender,
      EmpDateOfBirth,
      EmpEmail,
      EmpTelephone,
      EmpAddress,
      EmpHireDate,
      EmpStatus,
      DepartID,
      PosID
    ],
    (err, result) => {
      if (err) return res.json(err);
      res.json(result);
    }
  );
});

app.put("/employees/:id", (req, res) => {
  const sql = `
    UPDATE Employee SET
    EmpFirstName=?,
    EmpLastName=?,
    EmpGender=?,
    EmpDateOfBirth=?,
    EmpEmail=?,
    EmpTelephone=?,
    EmpAddress=?,
    EmpHireDate=?,
    EmpStatus=?,
    DepartID=?,
    PosID=?
    WHERE EmpID=?
  `;

  const values = [
    req.body.EmpFirstName,
    req.body.EmpLastName,
    req.body.EmpGender,
    req.body.EmpDateOfBirth,
    req.body.EmpEmail,
    req.body.EmpTelephone,
    req.body.EmpAddress,
    req.body.EmpHireDate,
    req.body.EmpStatus,
    req.body.DepartID,
    req.body.PosID,
    req.params.id
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.delete("/employees/:id", (req, res) => {
  db.query(
    "DELETE FROM Employee WHERE EmpID=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json(result);
    }
  );
});


// ================= REPORT =================
app.get("/report/onleave", (req, res) => {
  const sql = `
    SELECT d.DepartName, e.EmpID, e.EmpFirstName, e.EmpLastName, e.EmpStatus
    FROM Employee e
    JOIN Department d ON e.DepartID=d.DepartID
    WHERE e.EmpStatus='On Leave'
    ORDER BY d.DepartName
  `;

  db.query(sql, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.get("/report/onleave/total", (req, res) => {
  db.query(
    "SELECT COUNT(*) AS total FROM Employee WHERE EmpStatus='On Leave'",
    (err, result) => {
      if (err) return res.json(err);
      res.json(result[0]);
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});