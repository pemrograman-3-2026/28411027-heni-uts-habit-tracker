import bcrypt from 'bcrypt'
import { prisma } from '../lib/prisma.js'

export const register = async (req, res) => {
    const body = req.body
    const password = body.password

    const isUsernameExist = await prisma.user.findUnique({
        where: { 
            username: body.username }
    })

    if (isUsernameExist) {
        return res.status(400).json({ 
            message: 'Username already exist' 
        })
    }

    const hashPassword = bcrypt.hashSync(password, 12)

        console.log(password, hashPassword)

    await prisma.user.create({
        data: {
            username: body.username,
            password: hashPassword,
            no_telepon: body.no_telepon
        }
    })

    return res.json({ 
        message: 'Register Succesfully!'
     })
}

export const login = async (req, res) => {
    const body = req.body
    const username = body.username
    const password = body.password

      const isUsernameExist = await prisma.user.findUnique({
        where: {
            username: username
        }
    })

    if(!isUsernameExist){
        return res.status(404).json({
            message: 'Username not found'
        })
    }

    const hasPassword = isUsernameExist.password

    if (!bcrypt.compareSync(password, hasPassword)){
        return res.status(401).json({
            message: 'Incorrect password'
        })
    }

            const dataSession = JSON.stringify({
        username, 
        no_telepon: isUsernameExist.no_telepon,
        role:  isUsernameExist.role

           })

        res.cookie('user', dataSession, {
        httponly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7
        })
     

    return res.json({
        message: 'Login Succesfully',
        data:{
            username: isUsernameExist.username,
            role: isUsernameExist.role,
            no_telepon: isUsernameExist.no_telepon
        }
    })
}