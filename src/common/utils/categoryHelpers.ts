
const categoryMap = {
    'Popular movies': 'popular',
    'Top Rates': 'top_rated',
    'Upcoming Movies': 'upcoming',
    'Now Playing Movies': 'now_playing'
} as const;

export const getSlugByTitle = (title: string) =>{
    if (title in categoryMap) {
        return categoryMap[title as keyof typeof categoryMap];
    }
    return undefined;
}
    // keyof typeof categoryMap



export const getTitleBySlug = (slug: string | undefined ) =>{
    if(slug){
    return Object.keys(categoryMap).find(
            (key) => categoryMap[key as keyof typeof categoryMap] === slug
        );
    }

}





