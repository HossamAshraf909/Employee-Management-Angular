export interface IReadProperty {
  statusCode: number;
  message: string;
  data: Array<{
    propName: string;
    isRequired: boolean;
    propValues: Array<string | number | Date | null>;
    type: string; 
  }>;
}
