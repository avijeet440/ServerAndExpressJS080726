const numbers = [10, 30, 50, 60, 66, 69]
const index = numbers.findIndex((num) => {
    return num > 50;
})
console.log(index)

const usersf = [
    { id: 1, name: "Rahim" },
    { id: 2, name: "Karim" },
    { id: 3, name: "Avijeet" }
];

const index2 = usersf.findIndex((user) => user.id === 2)
console.log(index2)



const fruits = ["Apple", "Banana", "Orange"];
const index3 = fruits.findIndex((fruit) => fruit === "Mango");
console.log(index3);




const users1 = [
    { id: 1, name: "Rahim" },
    { id: 2, name: "Karim" },
    { id: 3, name: "Avijeet" }
];

const id = 2;
const index4 = users1.findIndex((user) => user.id === id);
console.log(index4);



const express = require("express")
const app = express();
const fs = require("fs")
const users = require("./MOCK_DATA (3).json")
const port = 5000;
//middleware 

app.use(express.json());
app.use(express.urlencoded());

app.use((req, res, next) => {
    console.log("middleware one")
    fs.appendFile("log.txt", ` \n ${Date.now()}: ${req.method}:${req.ip}: ${req.path} \n`, (err, data) => {
        next()
    })

})


// app.use((req, res, next) => {
//     console.log("Hello from middleware two", req.myUserName)
//     next();
//     // return res.json({ msg: " Hello from one" })
// })


app.get("/api/users", (req, res) => {
    console.log("get routed")
    res.json(users)
})

app.route("/api/users/:id").get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id)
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

app.post("/api/users", (req, res) => {
    const id = Number(req.params.id);
    const body = req.body;
    console.log("Body", body)
    const newUsers = {
        id: users.length,
        ...body,
    };
    users.push(newUsers)
    fs.writeFile("./MOCK_DATA (3).json", JSON.stringify(users, null, 2), (err, data) => {
        if (err) {
            console.log(err)
            return res.json({ status: "error" })
        }
    })
    return res.json({ status: "success" })
})

app.listen(port, () => {
    console.log(`server is running on port${port}`)
})

