import axios from "axios";

import getAuthToken from "./auth.js";

const Log = async (
    stack,
    level,
    packageName,
    message
) => {

    try {

        const token =
            await getAuthToken();

        await axios.post(
            "http://20.244.56.144/evaluation-service/logs",
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    } catch (error) {

        console.error(
            "Logging Error:",
            error.message
        );
    }
};

export default Log;