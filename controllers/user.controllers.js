import bcrypt from 'bcrypt'
import {prisma} from '../lib/prisma.js'
import router from '../routes/user.route.js'

export const register = async (req, res) => {
    const body = req.body
    const password = body.password

    const isUsernameExist = await prisma.user.findUnique({
        where: { username: body.username }
    })

    if (isUsernameExist) {
        return res.status(400).json({ message: 'Username telah digunakan' })
    }

    const hashPassword = bcrypt.hashSync(password, 12)

    await prisma.user.create({
        data: {
            username: body.username,
            password: hashPassword,
            no_telepon: body.no_telepon
        }
    })

    return res.json({ message: 'Berhasil Mendaftar!!' })
}

export const login = async (req, res) => {
    const body = req.body
    const { username, password } = body

    const user = await prisma.user.findUnique({
        where: { username: username }
    })

    if (!user) {
        return res.status(400).json({ message: 'Username tidak terdaftar' })
    }

    if (!bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ message: 'Password salah!' })
    }

    return res.json({
        message: 'Login Berhasil!',
        data: {
            username: user.username,
            role: user.role,
            no_telepon: user.no_telepon
        }
    })
}