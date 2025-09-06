const express = require("express")
const https = require('https')
const bodyParser = require('body-parser')
const app = express()

app.use(bodyParser.urlencoded({ extended: true }))

app.use(express.static('public'))

app.get('/', function (req, res) {
    res.sendFile(__dirname + "/signup.html")
})

app.post('/', function (req, res) {
    const fname = req.body.firstname
    const lname = req.body.lastname
    const mail = req.body.email

    const data = {
        members: [
            {
                email_address: mail,
                status: "subscribed",
                merge_fields: {
                    FNAME: fname,
                    LNAME: lname
                }
            }
        ]
    }
    const jsonData = JSON.stringify(data)

    const url = "https://us12.api.mailchimp.com/3.0/lists/1ccdacd1e3"

    const option = {
        method: "POST",
        auth: "anystring:45f576229ad9e81697c8fa5699c5dc56-us12"
    }


    const response = https.request(url, option, function (response) {

        if(response.statusCode == 200){
            res.sendFile(__dirname + "/success.html")
        }
        else{
             res.sendFile(__dirname + "/failure.html")
        }
        response.on("data", function (data) {
            console.log(JSON.parse(data))
        })
    })
    response.write(jsonData)
    response.end()
})

app.listen(3000, function () {
    console.log("Server is up and running at 3000")
})
//45f576229ad9e81697c8fa5699c5dc56-us12
//1ccdacd1e3
//https://us12.api.mailchimp.com/3.0/lists/1ccdacd1e3'