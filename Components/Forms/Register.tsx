"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import '@/Utils/styles/form.css'
import { signUpSchema, SingUpInput } from "@/schema/LogInSchma"
import { useState } from "react"

export default function RegistrationForm() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<SingUpInput>({ resolver: zodResolver(signUpSchema) })
  const formSubmit = async (data: SingUpInput) => {
    if (!imageFile) {
    alert("Profile photo is required");
    return;
  }

  // 2️⃣ Upload to Cloudinary
  const formData = new FormData();
  formData.append("file", imageFile);
  formData.append("upload_preset", `${process.env.NEXT_PUBLIC_Cloudinary_Upload_Preset}`);
  formData.append("folder", "user_images");

  const res = await fetch( `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_Cloudinary_CloudName}/image/upload`, {
      method: "POST",
      body: formData,
    }
  );

  const uploadResult = await res.json();
  data.photo = uploadResult.secure_url;

  console.log("Final submit payload:", data);

  reset();
    // const res = await signIn("credentials", {
    //   email: data.email,
    //   password: data.password,
    //   redirect: false,
    // });

    // if (res.error) {
    //   setError("Something went wrong");
    // } else {
    //   reset();
    //   router.push("/bahok");
    // }
  };
  return (
    <form onSubmit={handleSubmit(formSubmit)} className="flex flex-col items-center justify-center gap-2 w-full">
      <div className="w-full">
        {errors.name ? <p className="text-sm text-rose-600">{errors.name.message}</p> : <label htmlFor="name">Name :</label>}
        <input type="text" {...register("name")} placeholder="Enter your name" id="name" />
      </div>
      <div className="w-full">
        {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : <label htmlFor="email">Email :</label>}
        <input type="email" {...register("email")} placeholder="Enter your email" id="email" />
      </div>
      <div className="w-full">
        {errors.phone ? <p className="text-sm text-rose-600">{errors.phone.message}</p> : <label htmlFor="phone">phone :</label>}
        <input type="tel" {...register("phone")} placeholder="Enter phone" id="phone" />
      </div>
      <div className="w-full">
        {errors.photo ? <p className="text-sm text-rose-600">{errors.photo.message}</p> : <label htmlFor="image">Profile Photo :</label> }
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setImageFile(file);
          }}
        />
      </div>

      <input type="hidden" {...register("photo")} />
      <div className="w-full">
        {errors.password ? <p className="text-sm text-rose-600">{errors.password.message}</p> : <label htmlFor="password">password :</label>}
        <input type="password" {...register("password")} placeholder="Enter password" id="password" />
      </div>
      <div className="w-full">
        {errors.address ? <p className="text-sm text-rose-600">{errors.address.message}</p> : <label htmlFor="address">Address :</label>}
        <textarea {...register("address")} placeholder="Enter your address" id="address" />
      </div>
      <button disabled={isSubmitting} className={`btn trns btn-primary`}>{isSubmitting ? "Registering..." : "Register"}</button>
    </form>
  )
}