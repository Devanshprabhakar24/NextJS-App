"use client";
export default function UserProfile({params}:any) {
    return (
        <div className=" h-full  flex flex-col items-center justify-center min-h-screen py-2"> 
            <h1 className=" flex flex-wrap text-3xl 
            text-center  justify-center items-center 
              bg-zinc-900 text-white  ">Profile Page</h1>
            <hr/>
            <p className="text-2xl ">Profile Page <span className="p-2 text-white rounded  text-black bg-orange-500">{params.id}</span></p>
        </div>
    )
}