import axios from "axios";

/**
 * Fetch recent articles, optionally excluding one by ID or slug
 * @param {{ exceptId?: string, exceptSlug?: string }} options
 */
export const fetchRecentBerita = async (options = {}) => {
    const params = {};

    if (options.exceptId) params.except_id = options.exceptId;
    if (options.exceptSlug) params.except_slug = options.exceptSlug;

    const response = await axios.get("/api/berita/recent", { params });
    return response.data;
};

/**
 * Fetch featured articles, optionally excluding one by ID or slug
 * @param {{ exceptId?: string, exceptSlug?: string }} options
 */
export const fetchFeaturedBerita = async (options = {}) => {
    const params = {};

    if (options.exceptId) params.except_id = options.exceptId;
    if (options.exceptSlug) params.except_slug = options.exceptSlug;

    const response = await axios.get("/api/berita/featured", { params });
    return response.data;
};

/**
 * Fetch related articles by article ID
 */
export const fetchRelatedBerita = async ({ articleId }) => {
    const response = await axios.get(`/api/berita/${articleId}/related`);

    console.log("article ID:", articleId);
    console.log("Related Berita Response:", response.data);
    return response.data;
};
