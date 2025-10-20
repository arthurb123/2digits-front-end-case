export type Blog = {
  id: string;
  title: string;
  content: Array<{
    html: string;
    body: string;
    text: string;
    format: string;
  }>;
  categories: Array<{
    id: string;
    body: string;
    slug: string;
  }>;
  banner_image: {
    caption: string;
    url: string;
  };
  related_blogs: Array<{
    id: string;
    title: string;
  }>;
};
