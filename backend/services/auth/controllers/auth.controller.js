
import { app } from "../config/firebase.js"
import User from "../models/user.model"
import {getAuth} from 'firebase-admin/auth'

export const login = async(req,res)=>{

    try {

        const {token} = req.body
       const decoded = await getAuth(app).verifyIdToken(token)
       
       const user = await User.findOne({
        firebaseUid:decoded.uid

       })

       if(!user){

        await User.create({
            firebaseUid:decoded.uid,
            name:decoded.name,
            email:decoded.email,
            avtar: decoded.picture
        })

       }

       const sessionid  = crypto.randomUUID()
       res.cookie("session",sessionid, {
        httpOnly:true,
        secure:false,
        sameSite : "strict",
        maxAge:7*24*60*60*1000
       })

       res.status(200).json(user)
      


        
    } catch (error) {
        res.status(500).json({message:`login error:${error}`})
    }

}