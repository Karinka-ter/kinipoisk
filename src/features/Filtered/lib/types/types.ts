export type QueryParams = {
    page: number;
    "vote_average.gte": number;
    "vote_average.lte": number;
    with_genres: string;
    sort_by: string;
};