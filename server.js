const express = require("express")
const app = express();
const mongoose = require('mongoose')
const fs = require("fs")
const users = require("./MOCK_DATA (3).json")
const port = 5000;

mongoose.connect("mongodb://127.0.0.1:27017/AviXcoder")
    .then(() => {
        console.log("MongoDB connected")
    }).catch(() => {
        console.log(err)
    })
//Schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },

    lastName: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    gender: {
        type: String,
        required: true,
    },

    jobTitle: {
        type: String,
    },

    ip_address: {
        type: String,
    },
});
const User = mongoose.model("user", userSchema)
//middleware 

app.use(express.json());
app.use(express.urlencoded());


app.use((req, res, next) => {
    console.log("Hello from middleware one")

    next();
    // return res.json({ msg: " Hello from one" })
})


app.use((req, res, next) => {
    console.log("Hello from middleware two")
    next();
    // return res.json({ msg: " Hello from one" })
})


app.get("/api/users", (req, res) => {
    res.setHeader("X-myName", "Avijeet Kumar")// custome header
    // always apend a X to cusome header
    console.log(req.headers)
    return res.json(users)
})
app.get("/users", (req, res) => {
    const html = `<ul>
    ${users.map((user) =>
        `<li>${user.first_name}</li>`
    ).join("")}
    </ul> `
    res.send(html)
})

app.route("/api/users/:id").get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id)
    if (!user) {
        return res.status(404).json({ erro: "user not found" })
    }
    return res.json(user)
})

    .patch((req, res) => {
        const id = Number(req.params.id);
        const body = req.body;
        const index = users.findIndex((user) => user.id === id)
        users[index] = { ...users[index], ...body }
        fs.writeFile("./MOCK_DATA (3).json", JSON.stringify(users), (err, data) => {
            if (err) throw err;


        })
        return res.json({ status: "Success" })
    })


    .delete((req, res) => {
        const id = Number(req.params.id);

        const index = users.findIndex((user) => user.id === id);

        if (index === -1) {
            return res.status(404).json({
                status: "User not found",
            });
        }

        const deletedUser = users.splice(index, 1);

        fs.writeFile(
            "./MOCK_DATA (3).json",
            JSON.stringify(users, null, 2),
            (err) => {
                if (err) {
                    return res.status(500).json({
                        status: "Error writing file",
                    });
                }

                return res.json({
                    status: "Success",
                    deletedUser: deletedUser[0],
                });
            }
        );
    });

app.post("/api/users", async (req, res) => {
    const body = req.body;

    if (
        !body ||
        !body.first_name ||
        !body.last_name ||
        !body.email ||
        !body.gender ||
        !body.ip_address
    ) {
        return res.status(400).json({
            status: "All fields are required",
        });
    }

    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        ip_address: body.ip_address,
    });
    console.log("result", result)

    return res.status(201).json({
        status: "Success",
        data: result,
    });

});





// console.log("Body", body)
// const newUsers = {
//     id: users.length,
//     ...body,
// };
// users.push(newUsers)
// fs.writeFile("./MOCK_DATA (3).json", JSON.stringify(users, null, 2), (err, data) => {
//     if (err) {
//         console.log(err)
//         return res.json({ msg: "error" })
//     }
// })
// return res.status(200).json({ status: "success" })
// })

app.listen(port, () => {
    console.log(`server is running on port${port}`)
})