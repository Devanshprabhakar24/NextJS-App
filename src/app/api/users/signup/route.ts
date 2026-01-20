import {connect} from '@/dbconfig/dbConfig';
import User from '@/models/userModel';
import { NextRequest,NextResponse } from 'next/server';

import bcryptjs from 'bcryptjs';


connect();


export async function POST(request:NextRequest){
    try {
        const reqBody=await request.json();
        const {username,email,password}=reqBody;
        const existingUser=await User.findOne({
            email:email
        }); 
        if(existingUser){
            return NextResponse.json({message:"User already exists"}, {status: 400});
        }   
        const salt=await bcryptjs.genSalt(10);
        const hashedPassword=await bcryptjs.hash(password, salt);
        const newUser=new User({
            username,
            email,
            password:hashedPassword
        });
        await newUser.save();
        return NextResponse.json({message:"User created successfully"}, {status: 201});
    }
    catch (error) {
        console.log("Error in signup route:", error);
        return NextResponse.json({message:"Internal Server Error"}, {status: 500});
    }
}