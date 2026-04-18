import Image from "next/image";

export default function Hero() {
    return (
        <div className="w-full flex flex-col items-center pt-10 gap-y-5">
            <Image
            src="https://images.unsplash.com/photo-1775118045678-bbea27b8011e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="hero"
            width={200}
            height={200}
            className="w-32 h-32 rounded-full"
            />
            <h1 className="font-bold">Najwa Handaria Suparna</h1>
            <p className="w-full max-w-xl text-center">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, repudiandae delectus. Sint dolorem ea, aspernatur saepe dolore ab odit optio excepturi voluptates quam laudantium deserunt cum deleniti magni unde! Repudiandae.
            </p>
        </div>
    )
}