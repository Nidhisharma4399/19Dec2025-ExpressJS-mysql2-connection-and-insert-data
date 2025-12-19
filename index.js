const express = require('express');
const app = express();
const port = 3000;

const mysql = require('mysql2');
app.use(express.json());

// MySQL connection
const connection = mysql.createConnection(
  'mysql://root:@localhost:3306/justdial_db'
);

connection.addListener('error', (err) => {
  console.error('MySQL error:', err);
});


// Home route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/api/auth/local/register', (req, res) => {
  let username = req.body.username;
  let password = req.body.password;
  let email = req.body.email;
  let sql = `INSERT INTO user_tbl (username,password,email) values ('${username}','${password}','${email}')`;
  console.log(sql); 
  connection.query(
    sql,
    function (err, results) {
      res.status(201).send({
        data: {
          username: username,
          password: password,
          email: email
        },
      });
      console.log(`{
        data :{
            username: ${username},
            password: ${password},
            email: ${email}
        }
      }`)
    }
  );
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
