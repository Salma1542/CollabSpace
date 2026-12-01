import api from "./api"

export const login=(credentails)=>{
  return  api.post("/auth/login",credentails)
}

export const register=(userData)=>{
    return api.post("/auth/register",userData)
}