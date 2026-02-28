
export enum TCategory {
    FULLTIME = 'FULLTIME',
    PARTTIME = 'PARTTIME',
    CONTRACTUAL = 'CONTRACTUAL'
};

export interface IJob {
    id: number;
    title: string;
    company: string;
    location: string;
    category: TCategory;
    description: string;
}