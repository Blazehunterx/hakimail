import axios from 'axios';

const NOTION_API_BASE = '/notion-api';
const NOTION_VERSION = '2022-06-28';

// The token will be injected via environment variables in a real scenario,
// but for this implementation we'll pull it from the .env if available 
// or use a placeholder for the UI logic to handle.
const NOTION_TOKEN = import.meta.env.VITE_NOTION_TOKEN || '';

export const notionService = {
    async searchDatabases() {
        if (!NOTION_TOKEN) throw new Error("Notion token missing. Please add VITE_NOTION_TOKEN to .env");

        const response = await axios.post(`${NOTION_API_BASE}/search`,
            { filter: { property: "object", value: "database" } },
            {
                headers: {
                    'Authorization': `Bearer ${NOTION_TOKEN}`,
                    'Content-Type': 'application/json',
                    'Notion-Version': NOTION_VERSION
                }
            }
        );
        return response.data.results;
    },

    async createPage(databaseId: string, properties: any) {
        if (!NOTION_TOKEN) throw new Error("Notion token missing.");

        const response = await axios.post(`${NOTION_API_BASE}/pages`,
            {
                parent: { database_id: databaseId },
                properties: properties
            },
            {
                headers: {
                    'Authorization': `Bearer ${NOTION_TOKEN}`,
                    'Content-Type': 'application/json',
                    'Notion-Version': NOTION_VERSION
                }
            }
        );
        return response.data;
    },

    async addToPage(pageId: string, content: string) {
        if (!NOTION_TOKEN) throw new Error("Notion token missing.");

        const response = await axios.patch(`${NOTION_API_BASE}/blocks/${pageId}/children`,
            {
                children: [
                    {
                        object: "block",
                        type: "paragraph",
                        paragraph: {
                            rich_text: [{ type: "text", text: { content } }]
                        }
                    }
                ]
            },
            {
                headers: {
                    'Authorization': `Bearer ${NOTION_TOKEN}`,
                    'Content-Type': 'application/json',
                    'Notion-Version': NOTION_VERSION
                }
            }
        );
        return response.data;
    }
};
