export type NewsItem = {
  id: number;
  data: string;
  header: string;
  underHeader: string;
  img: string;
  secondHeader?: string;
  content?: Array<Record<string, string>>;
  header2?: string;
  list?: Array<Record<string, string>>;
  header3?: string;
  content2?: Array<Record<string, string>>;
};
