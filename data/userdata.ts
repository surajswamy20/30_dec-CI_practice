export interface user{
    username :string
    password :string
}

export const validuser :user={
    username : "standard_user",
    password : "secret_sauce"
}

export const invalideuser : user= {
    username : "invalid_user",
    password :"password"
}