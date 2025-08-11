const { z } = require("zod");

const signupSchema = z.object({
    name: z.string().min(1, "name is required"),
    email: z.string().email("invalid email"),
    password: z.string().min(8, "password must be atleast 8 characters")
})

const signinSchema = z.object({
    email: z.string().email("invalid email"),
    password: z.string().min(8, "password must be atleast 8 characters")
})

module.exports = {
    signupSchema,
    signinSchema
}