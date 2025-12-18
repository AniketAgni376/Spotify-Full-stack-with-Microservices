import userModel from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import config from '../config/config.js';



export async function register(req, res) {

        const { email,password, fullname: { firstName, 
                lastName } } = req.body;

        const isUserAlreadyExists = await userModel.findOne({ email })
        if (isUserAlreadyExists) {
                return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
                email,
                password: hashedPassword,
                fullname: { 
                        firstName, 
                        lastName }
        });

        const token = jwt.sign({ 
                Id: user._id,
                role: user.role,
        }, config.JWT_SECRET, { expiresIn: '2d' });

        res.cookie("token, token")

        res.status(201).json({ 
                message: 'User created successfully',
                user: {
                     id: user._id,
                     email:user.email,
                     fullname: user.fullname,
                     role: user.role
                }, 
}) 

} 

