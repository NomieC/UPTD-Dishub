import React, { useEffect } from "react";
import axios from "axios";

export const TrackView = ({ slug }) => {
    const url = `/api/berita/${slug}/track-view`;

    useEffect(() => {
        if (!slug) {
            return;
        }
        console.log(url);

        axios
            .post(url)
            .then((response) => {
                if (response.status === 200) {
                    console.log(response.data.message); // "View tracked successfully"
                } else {
                    console.warn("Unexpected response:", response);
                }
            })
            .catch((error) => {
                if (error.response) {
                    // Server responded with a status outside 2xx
                    console.error(
                        "Failed to track view:",
                        error.response.data.message
                    );
                } else if (error.request) {
                    // Request was made but no response
                    console.error("No response from server.");
                } else {
                    // Something else happened
                    console.error("Error:", error.message);
                }
            });
    }, [slug]);

    return null;
};
