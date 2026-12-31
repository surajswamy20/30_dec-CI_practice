import {test, expect, request } from "@playwright/test";

test("helthcheck", async({request})=>{
    const responce = await request.get("https://restful-booker.herokuapp.com/ping")
    expect(responce.status()).toBeGreaterThanOrEqual(201)
})


test("verify get request", async({request})=>{
    const responce = await request.get("https://restful-booker.herokuapp.com/booking");

    expect(responce.status()).toBe(200)
    expect(responce).toBeOK()
    const body = await responce.json()
    console.log(body);
})

test("verify getbooking",async({request})=>{    
    const responce = await request.get("https://restful-booker.herokuapp.com/booking/5")
    expect(responce.status()).toBe(200)
    const body = await responce.json()
    console.log(body);
} )


let token :string 
let bookingid :number
test.describe.serial("booking ops",()=>{
test("verify auth post request ",async({request})=>{
    const responce = await request.post("https://restful-booker.herokuapp.com/auth",{data:{username :"admin", password :"password123"}})
    expect(responce.status()).toBe(200)
    const body = await responce.json()
    console.log(body);
    token  = body.token;
})

test("verify post request", async({request})=>{
    const responce = await request.post("https://restful-booker.herokuapp.com/booking",
        {
            
            data:{
                 "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
       
    }})
    expect(responce.status()).toBe(200)
    const body = await responce.json()
    console.log(body)
    bookingid = body.bookingid
})


test ("verify put request", async({request})=>{
    const response = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`,{
        headers:{"Accept":"application/json","Content-type":"application/json","Cookie":`token=${token}`},
        data:{
             "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
        }
    })
     expect(response.status()).toBe(200)
    const body = await response.json()
    console.log(body)
})

test("verify patch request", async({request})=>{
    const responce = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingid}`
        , {headers:{"Cookie":`token=${token}`},data:{  "firstname" : "James",
    "lastname" : "Brown"

        }}
    )

     expect(responce.status()).toBe(200)
    const body = await responce.json()
    console.log(body)
     expect(body.firstname).toBe("James")
})

test("verify delete request", async({request})=>{
    const responce = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingid}`,{headers:{"Cookie":`token=${token}`}})
    expect(responce.status()).toBe(201)   
    
})
})

