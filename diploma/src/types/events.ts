export type EventItem = {
  id: string;
  header: string;
  address: string;
  data: {
    date: string;
    month: string;
    year: string;
    time: string;
  };
  about?: {
    par1?: string;
    par2?: string;
    par3?: string;
    par4?: string;
    par5?: string;
    par6?: string;
  };
  img?: string;
};
