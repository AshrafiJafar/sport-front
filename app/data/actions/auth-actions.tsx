"use server";

export async function signinAction(prevState: any, formData: FormData) {
    console.log("Form Data:", formData);
    const username = formData.get("identifier")?.toString();
    const password = formData.get("password")?.toString();   
    const fields = { username, password };
    return{
        ...prevState,
        data: fields
    }
}