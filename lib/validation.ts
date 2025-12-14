import * as Yup from "yup"

export const userValidationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required").min(3, "Name must be at least 3 characters"),
  username: Yup.string().required("Username is required").min(3, "Username must be at least 3 characters"),
  email: Yup.string().required("Email is required").email("Invalid email format"),
  phone: Yup.string()
    .required("Phone is required")
    .matches(/^[\d\s\-+().]+$/, "Invalid phone number"),
  website: Yup.string()
    .required("Website is required")
    .matches(/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/, "Invalid website format"),
})
