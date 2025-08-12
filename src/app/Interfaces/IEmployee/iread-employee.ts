export interface IReadEmployee {
 statusCode: number;
  message: string;
  data: Array<{
    id: number;
    name: string;
    empPropertiesValues: Array<{
      propName: string;
      isRequired: boolean;
      propValues: Array<string | number | Date | null>;
    }>;
  }>;
}
