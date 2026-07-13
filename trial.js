const express = require("express")
const app = express()
const mongoose = require("mongoose")
const fs = require("fs")
const users = require("./MOCK_DATA (3).json")
const port = 5000;
mongoose.connect("mongodb://127.0.0.1:27017/AviXcoder")
    .then(() => {
        console.log("MongoDB connected")
    })
    .catch((err) => {
        console.log(err)
    })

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
        require: true,
        unique: true,
    },
    gender: {
        type: String,
        required: true,

    },
    jobTitle: {
        type: String,

    },

    ipAddress: {
        type: String,
    },

}, { timestamps: true, })

const User = mongoose.model("user", userSchema)

app.use(express.json())
app.use(express.urlencoded());

app.use((req, res, next) => {
    console.log("Hello from middleware one")
    next();
})

app.use((req, res, next) => {
    console.log("Hello from middleware two")
    next();
    // return res.json({ msg: " Hello from one" })
})
app.get("/api/users", async (req, res) => {
    // res.setHeadeer("X-myName", "Avijeet Kumar Das")
    const allDbUsers = await User.find({})
    console.log(req.headers)
    return res.json(allDbUsers)
})

app.get("/users", async (req, res) => {
    const allDbUsers = await User.find({})
    console.log(allDbUsers)
    const html = `<ul>
    ${allDbUsers.map((user) =>
        `<li>${user.firstName}-${user.email}</li>`
    ).join("")}
    </ul> `
    res.send(html)
})
app.route("/api/users/:id").get(async (req, res) => {
    // const id = Number(req.params.id);

    // const user = users.find((user) => user.id === id)

    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ erro: "user not found" })
        }
        console.log(user)
        return res.json(user)
    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }



})

    .patch(async (req, res) => {

        const patchOp = await User.findByIdAndUpdate(req.params.id, { lastName: "Kumari" })
        // const id = Number(req.params.id);
        // const body = req.body;
        // const index = users.findIndex((user) => user.id === id)
        // users[index] = { ...users[index], ...body }
        // fs.writeFile("./MOCK_DATA (3).json", JSON.stringify(users), (err, data) => {
        //     if (err) throw err;


        // })
        return res.json({ status: "Success" })
    })

    .delete(async (req, res) => {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                status: "User not found"
            });
        }

        return res.json({
            status: "Success",
            deletedUser
        });
    });
// const id = Number(req.params.id);
// const index = users.findIndex((user) => user.id === id);
// if (index === -1) {
//     return res.status(404).json({
//         status: "User not found",
//     });
// }
// const deletedUser = users.splice(index, 1);
// fs.writeFile(
//     "./MOCK_DATA (3).json",
//     JSON.stringify(users, null, 2),
//     (err) => {
//         if (err) {
//             return res.status(500).json({
//                 status: "Error writing file",
//             });
//         }

//     return res.json({
//         status: "Success"
//         // deletedUser: deletedUser[0],
//     });
//     // }
//     // );
// });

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

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})