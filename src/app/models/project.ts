export interface Project {
    title: string;
    description: string;
    mediaUrl: string;
    mediaType: "image" | "video";
    githubUrl: string;
    siteUrl?: string;
}
