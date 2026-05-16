import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const getAuthToken = async () => {

    try {

        const response = await axios.post(
            "http://20.244.56.144/evaluation-service/auth",
            {
                email: process.env.EMAIL,
                name: process.env.NAME,
                rollNo: process.env.ROLL_NO,
                accessCode: process.env.ACCESS_CODE,
                clientID: process.env.CLIENT_ID,
                clientSecret: process.env.CLIENT_SECRET
            }
        );

        return response.data.access_token;

    } catch (error) {

        console.error(
            "Auth Error:",
            error.message
        );

        throw error;
    }
};

export default getAuthToken;