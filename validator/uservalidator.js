import * as z from "zod"
export const signupschema=z.object({
    name:
    z.string()
    .trim()
    .min(3,"Minimu length shuld be 3 ")
    .max(30,"Maximum length should be 30"),
    age:
    z.number()
     .min(10,"Minimum age should be 10")
     .max(100,"Maximum age should be 100")
     .optional(),
    email:
    z.preprocess(
        (value)=>typeof value== "string" ? value.trim().toLowerCase():"",
    
    z.email("Email must be valid"),//check onlny valid email
    ),   
    password:
      z.string()
       .min(8)
       .max(30)
       .regex(/[A-Z]/,"Your Password should have  atlest one capital letter")
       .regex(/[a-z]/,"Your Password should have atlest one small letter")
       .regex(/[0-9]/,"Your Password Should have atlest on number")
       .regex(/[!@#$%^&*()_+=\[\]{};`:"\\/,.<>\/?]/,"Your Password should atlest one special Character")

});



export const loginschema=z.object({
    email:
    z.preprocess(
        (value)=> typeof value=="string" ? value.trim().toLowerCase():"",
        z.email("Email must be valid"),
    ),
    password:
    z.string()
    .min(8)
    .max(30)
    .regex(/[A-z]/,"Your password should have atlest one upper case")
    .regex(/[a-z]/,"Your Password should have atlest on lower case")
    .regex(/[0-9]/,"You pasword should have atlest one number")
         .regex(/[!@#$%^&*()_+=\[\]{};`:"\\/,.<>\/?]/,"Your Password should atlest one special Character")
         
})