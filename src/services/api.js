const API_BASE = import.meta.env.VITE_API_URL;

export const api = {
    login: async (data) => {
        console.log("Request api: ", `${API_BASE}/login`);

        const response = await fetch(`${API_BASE}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) throw new Error("Login failed");
        return response.json();
    },

    submitResults: async (formData) => {
        const response = await fetch(`${API_BASE}/results`, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) throw new Error("Failed to submit results");
        return response.json();
    },

    generateResults: async () => {
        const res = await fetch(`${API_BASE}/results`, {
            method: "GET",
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch results: ${res.status}`);
        }

        return res.json();
    },

    clearResults: async () => {
        const res = await fetch(`${API_BASE}/results`, {
            method: "DELETE",
        });

        if (!res.ok) {
            throw new Error(`Failed to clear results: ${res.status}`);
        }

        return res.json();
    },
};